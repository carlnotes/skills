import { selectSwiftManifest } from "./swiftGraph"
import { commitsThrough } from "./swiftGit"
import { test, expect } from "bun:test"
import { changedSkillFolders, checkSkillOwner } from "./verifySkillTree"
import {
	freezeGraph,
	lockedSources,
	manifestDependencies,
	releaseCommits,
	type SwiftPin,
	type SwiftSource,
} from "./swiftGraph"
import { swiftDiagnostic } from "./compilerDiagnostics"
import { languageDockerfile } from "./languageImages"
import { offlineOptions } from "./runSkillCheck"
import { skillPackageKey, toSkillSlug } from "./packageSkills"

const source = "github.com/acme/paper"
const revision = "a".repeat(40)
const tag = "2.0.0"
const manifest = '.package(url: "https://github.com/Acme/Paper.git", from: "2.0.0")'
const dependency = manifestDependencies(manifest)[0]!
const root: SwiftSource = {
	name: "github.com/acme/app",
	revision,
	version: "1.0.0",
	dependencies: [dependency],
	tools: "5.9.0",
	tree: "b".repeat(40),
}

test("freeze the transitive closure at unambiguous commits without evaluating a manifest", () => {
	const tags = releaseCommits(
		"b".repeat(40) +
			"\trefs/tags/v2.0.0\n" +
			revision +
			"\trefs/tags/v2.0.0^{}\n" +
			revision +
			"\trefs/tags/2.0.0\n" +
			revision +
			"\trefs/tags/dev",
	)
	expect([...tags]).toEqual([[tag, revision]])
	expect(() => releaseCommits("b".repeat(40) + "\trefs/tags/v2.0.0\n" + revision + "\trefs/tags/2.0.0")).toThrow()
	const sourceReadings: string[] = []
	const read = (pin: { name: string; version: string; revision: string }) => {
		sourceReadings.push(pin.name)
		return {
			...root,
			...pin,
			dependencies:
				pin.name === source
					? [{ ...dependency, name: "github.com/acme/ink", url: "https://github.com/acme/ink.git" }]
					: [],
		}
	}
	expect(freezeGraph(root, new Map(), () => tags, read).map((item) => item.name)).toEqual([
		root.name,
		source,
		"github.com/acme/ink",
	])
	expect(sourceReadings).toEqual([source, "github.com/acme/ink"])
	expect(() => freezeGraph(root, new Map(), (name) => (name === source ? tags : new Map()), read)).toThrow()
	for (const bad of [
		'.package(path:"../local")',
		'.package(url:compute(), from:"2.0.0")',
		manifest.replace("from:", "branch:"),
		manifest.replace("github.com", "secret@github.com"),
	]) {
		expect(() => manifestDependencies(bad)).toThrow()
	}
})

test("refuse a branch, moved tag or mismatched source kind", () => {
	const lock = (state: object, kind = "remoteSourceControl") =>
		lockedSources(
			JSON.stringify({ version: 3, pins: [{ location: "https://github.com/Acme/Paper.git", kind, state }] }),
		)
	const pinned = lock({ version: tag, revision })
	expect(pinned.get(source)?.revision).toBe(revision)
	expect(() => lock({ branch: "main", revision })).toThrow()
	expect(() => lock({ version: tag, revision }, "registry")).toThrow()
	expect(() =>
		freezeGraph(
			root,
			pinned,
			() => new Map([[tag, "c".repeat(40)]]),
			() => root,
		),
	).toThrow()
})

test("recognize only a single compiler error at the measured expression", () => {
	const message = "/work/Sources/Proof/main.swift:3:15: error: module 'Paper' has no member 'old'"
	expect(swiftDiagnostic(message, "Paper.old")).toBe("diagnostic:missingMember")
	for (const other of [
		message.replace(":3:", ":1:"),
		message + "\n" + message.replace("old", "other"),
		message.replace("main.swift", "mainXswift"),
		message.replace("old", "new"),
		message + "\nerror: no such module",
	]) {
		expect(() => swiftDiagnostic(other, "Paper.old")).toThrow()
	}
})

test("run Swift only for a changed Swift folder on a PR or main, preserving the public package key", () => {
	const repo = { id: 42, full_name: "carlnotes/skills" }
	const pr = { base: { ref: "main" }, head: { repo }, user: { id: 3, type: "User" } }
	const changed = ["skills/swift-hummingbird/SKILL.md", "skills/swift-hummingbird/coverage.json"]
	for (const event of [pr, undefined]) {
		expect(changedSkillFolders(repo, event, changed)).toEqual(["swift-hummingbird"])
		expect(changedSkillFolders(repo, event, ["skills/go-test/SKILL.md"])).toEqual(["go-test"])
	}
	expect(changedSkillFolders(repo, undefined, ["README.md"])).toEqual([])
	expect(changedSkillFolders(repo, pr, ["swiftGraph.ts"], true)).toEqual([])
	expect(() => changedSkillFolders(repo, pr, [...changed, "verifySkillTree.ts"])).toThrow()
	const first = { registry: "swift" as const, name: "github.com/acme/paper-kit" }
	const next = { ...first, name: "github.com/acme-paper/kit" }
	expect(toSkillSlug(skillPackageKey(first))).toBe(toSkillSlug(skillPackageKey(next)))
	expect(() => checkSkillOwner(first, next)).toThrow()
	expect(() => checkSkillOwner(first, first)).not.toThrow()
})

test("keep Swift and package execution out of the fetch stage, and ensure the verifier always cleans up", async () => {
	const recipe = languageDockerfile("swift")
	const [online, offline] = recipe.split("\nFROM swift:")
	expect(online).not.toMatch(/RUN .*swift\s+(?:build|package|run)|checkout|submodule/)
	expect(offline).toMatch(/@sha256:[a-f0-9]{64}/)
	expect(offline).not.toContain("RUN ")
	const limits = offlineOptions(true, true)
	for (const flag of [
		"--network=none",
		"--read-only",
		"--user=65534:65534",
		"--rm",
		"--cap-drop=ALL",
		"--memory=4g",
		"--cpus=2",
		"--pids-limit=384",
	])
		expect(limits).toContain(flag)
	const workflow = await Bun.file(".github/workflows/verify.yml").text()
	expect(workflow).toContain("name: Verify package skills")
	expect(workflow).toContain("branches: [main]")
	expect(workflow).toContain("docker buildx rm package-skills")
})

test("prefer exact release-time commits and keep prereleases out of package selection", () => {
	const later = "c".repeat(40)
	const lines = revision + "\trefs/tags/1.0.0-alpha.11\n" + later + "\trefs/tags/1.0.0"
	expect([...releaseCommits(lines)]).toEqual([["1.0.0", later]])
	const commits = releaseCommits(lines, true)
	const historical = commitsThrough(commits, "99 " + revision + "\n101 " + later, 100)
	expect([...historical]).toEqual([["1.0.0-alpha.11", revision]])
	const old = manifestDependencies(manifest.replace(tag, "1.0.0-alpha.9"))
	const load = (pin: SwiftPin) => ({ ...root, ...pin, dependencies: [] })
	const plan = freezeGraph({ ...root, dependencies: old }, new Map(), () => historical, load)
	expect(plan[1]?.version).toBe("1.0.0-alpha.11")
	expect(() =>
		freezeGraph(
			{ ...root, dependencies: manifestDependencies(manifest.replace(tag, "1.0.0")) },
			new Map(),
			() => historical,
			load,
		),
	).toThrow()
	expect(
		manifestDependencies('if Context.environment["ENABLE_BENCHMARK"] != nil { ' + manifest + " }\n" + manifest),
	).toEqual([dependency])
})

test("keep repository names separate even for dependencies with an identical commit", () => {
	const fork = { ...dependency, name: "github.com/other/paper", url: "https://github.com/other/paper" }
	const project = { ...root, dependencies: [dependency, fork] }
	const load = (pin: SwiftPin) => ({ ...root, ...pin, dependencies: [] })
	expect(freezeGraph(project, new Map(), () => new Map([[tag, revision]]), load).map((p) => p.name)).toEqual([
		root.name,
		source,
		fork.name,
	])
	expect(() =>
		freezeGraph(project, new Map(), (name) => new Map([[tag, name === source ? revision : "f".repeat(40)]]), load),
	).toThrow()
})

test("accept only the exact unavailable alias or labeled constructor diagnostic", () => {
	const location = "/work/Sources/Proof/main.swift:3:9: error: "
	const renamed = location + "'Folder' has been renamed to 'Box'"
	expect(swiftDiagnostic(renamed, "Paper.Folder")).toBe("diagnostic:missingMember")
	expect(() => swiftDiagnostic(renamed, "Paper.Box")).toThrow()
	expect(() => swiftDiagnostic(location + "generic parameter 'T' could not be inferred", "Paper.Folder")).toThrow()
	const labels = location + "type 'Shape' has no member 'point(x:y:)'"
	expect(swiftDiagnostic(labels)).toBe("diagnostic:missingMember")
	expect(() => swiftDiagnostic(labels, "Paper.Shape.point")).toThrow()
})

test("select the manifest by filename precedence and then declared tools", () => {
	const files = new Map<string, string>()
	const select = () => selectSwiftManifest(new Set(files.keys()), (path) => files.get(path)!).content
	const main = "// swift-tools-version:6.0\n"
	const older = "// swift-tools-version:5.9\n"
	files.set("Package.swift", main)
	files.set("Package@swift-5.9.swift", older)
	expect(select()).toBe(main)
	files.set("Package.swift", "// swift-tools-version:6.3\n")
	expect(select()).toBe(older)
	files.set("Package.swift", older)
	files.set("Package@swift-6.0.swift", main)
	expect(select()).toBe(main)
	files.set("Package@swift-6.swift", older)
	expect(select()).toBe(older)
	files.set("Package@swift-6.2.swift", main)
	files.set("Package@swift-6.2.3.swift", older)
	expect(select()).toBe(older)
})

test("backtrack on a conflicting package basename and keep declared prerelease bounds", () => {
	const fork = { ...dependency, name: "github.com/other/paper", url: "https://github.com/other/paper" }
	const ink = { ...dependency, name: "github.com/acme/ink", url: "https://github.com/acme/ink" }
	const result = freezeGraph(
		{ ...root, dependencies: [ink, dependency] },
		new Map(),
		(name) =>
			new Map([
				["2.1.0", name === fork.name ? "d".repeat(40) : revision],
				[tag, name === fork.name ? "b".repeat(40) : revision],
			]),
		(pin) => ({ ...root, ...pin, dependencies: pin.name === ink.name && pin.version === "2.1.0" ? [fork] : [] }),
	)
	expect(result.find((pkg) => pkg.name === ink.name)?.version).toBe(tag)
	const range = manifestDependencies(manifest.replace('from: "2.0.0"', '"1.0.0"..<"2.0.0-beta.max"'))[0]!.range
	expect(Bun.semver.satisfies("2.0.0-beta.1", range)).toBeTrue()
	expect(Bun.semver.satisfies("2.0.0", range)).toBeFalse()
})

test("keep a readable slug and reject a different owner with the same slug", () => {
	const before = { registry: "swift" as const, name: "github.com/acme/widgets-core" }
	const after = { registry: "swift" as const, name: "github.com/acme-widgets/core" }
	expect(toSkillSlug(skillPackageKey(before))).toBe(toSkillSlug(skillPackageKey(after)))
	expect(() => checkSkillOwner(before, after)).toThrow()
})

test("match a renamed function by its exact base name including labeled overloads", () => {
	for (const suffix of ["()", "(to:from:)"]) {
		const diagnostic =
			"/work/Sources/Proof/main.swift:3:15: error: 'move" + suffix + "' has been renamed to 'send()'"
		expect(swiftDiagnostic(diagnostic, "Parcel.move")).toBe("diagnostic:missingMember")
		expect(() => swiftDiagnostic(diagnostic, "Parcel.send")).toThrow()
	}
})
