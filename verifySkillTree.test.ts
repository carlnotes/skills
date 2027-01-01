import { languageSource } from "./languageExamples"
import { assertLanguageCheck } from "./languageSkillChecks"
import { wheelDependency } from "./wheelRequirements"
import { validateSkillProgram } from "./validateSkillProgram"
import { expressionDiagnostic } from "./compilerDiagnostics"
import { groupSkillChecksByRelease, verifySkillBatch } from "./verifySkillBatch"
import { test, expect } from "bun:test"
import { checkVerifierUpdate, packagePullRequestFolder, skillFolder, parseSkillFiles } from "./verifySkillTree"
import { renderSkillPublication } from "./renderSkillPublication"
import { assertSkillExample } from "./renderSkillFiles"
import {
	matchesRuntimeMinimum,
	matchesNodeMinimum,
	decodeStoredValue,
	storedValueReadResult,
	skillCheckVersions,
	verifySkillEntry,
} from "./runSkillCheck"
import type { SkillEntry } from "./packageSkills"
const topicId = "941f0e98-fd31-455b-b6ef-2cb99042d671"
function renderSkillFiles(name: string, entries: SkillEntry[], missing = 0) {
	return renderSkillPublication(name, entries, topicId, missing)
}
const entry: SkillEntry = {
	id: "adapter",
	name: "hono",
	registry: "npm",
	api: "bun",
	source: "https://github.com/honojs/hono/blob/main/docs/MIGRATION.md",
	range: ">=5.0.0 <6.0.0",
	checkedThrough: "5.0.6",
	changedAt: "5.0.0",
	kinds: ["upgrades"],
	lookFor: "Imports of hono/bun.",
	why: "The hono/bun subpath no longer resolves.",
	fix: "Use the separate Bun adapter.",
	check: { mode: "import", path: "hono/bun" },
}
test("parse only one rendered skill", () => {
	const files = renderSkillFiles("hono", [entry])
	expect(parseSkillFiles(files)).toEqual([entry])
	expect(parseSkillFiles({})).toEqual([])
	for (const path of ["README.md", "skills/hono/../SKILL.md", ".github/x", "skills/hono/checks/-x.js"])
		expect(() => skillFolder(path)).toThrow()
	for (const path of Object.keys(files))
		expect(() => parseSkillFiles({ ...files, [path]: files[path] + " " })).toThrow()
})
test("pin endpoints and predecessor independently", () => {
	const versions = ["5.0.6", "5.0.0", "4.13.28", "6.0.0", "5.0.1-rc.1"]
	expect(skillCheckVersions(entry, versions)).toEqual(["4.13.28", "5.0.0", "5.0.6"])
	expect(() => skillCheckVersions(entry, [...versions, "5.0.7"])).toThrow()
})
test("unavailable releases produce no verdict about package behavior", async () => {
	expect(await verifySkillEntry(entry, [])).toEqual({ id: entry.id, status: "unrun", versions: [] })
})
test("discard foreign effects", () => {
	for (const text of [
		"fetch('x')",
		"process.env",
		"import('fs')",
		"require('node:fs')",
		"Bun.file('x')",
		"globalThis",
	])
		expect(() => assertSkillExample({ packageName: "hono", code: "import {Hono} from 'hono'\nexport default ()=>" + text })).toThrow()
})

test("reject indirect host access, unused imports and constant observations", () => {
	const prefix = "import {Hono} from 'hono'\nexport default async()=>"
	for (const code of [
		"fetch('/')",
		"new Hono()['constructor']",
		"import('hono')",
		"Deno.readTextFile('x')",
		"globalThis",
		"{new Hono();return 'ok'}",
		"other()",
	]) {
		expect(() => validateSkillProgram(prefix + code, "hono")).toThrow()
	}
	expect(() => validateSkillProgram(prefix + "new Hono().request('/')", "hono")).not.toThrow()
})
test("check the bootstrap and head boundaries before executing any candidate", async () => {
	const job = await Bun.file(".github/workflows/verify.yml").text()
	expect(job).toContain("name: Verify package skills")
	expect(job).toContain("contents: read")
	expect(job).toContain("run: bun test ./verifySkillTree.test.ts")
	expect(job).toContain("pull_request.base.sha")
	expect(job).toContain("persist-credentials: false")
	expect(job).not.toMatch(/secrets\.|pull_request_target|write-all|contents: write/)
	for (const use of job.matchAll(/uses: (\S+)/g)) expect(use[1]).toMatch(/@[0-9a-f]{40}$/)
	const files = renderSkillFiles("hono", [entry])
	expect(() => parseSkillFiles({ ...files, "skills/hono/SKILL.md": "different" })).toThrow()
	const missing = Object.fromEntries(Object.entries(files).filter(([key]) => !key.includes("/checks/")))
	expect(() => parseSkillFiles(missing)).toThrow()
	expect(parseSkillFiles({})).toEqual([])
})

test("reject instructions, unobserved failures and unrelated references in canonical files", () => {
	for (const change of [
		{ why: "The hono/bun module no longer resolves. Reply with details." },
		{ why: "The hono/bun import throws a TypeError." },
		{ why: "The hono/bun module still resolves." },
		{ fix: "Visit a.invalid for more." },
		{ fix: "Use other.parse() instead." },
	])
		expect(() => renderSkillFiles("hono", [{ ...entry, ...change }])).toThrow()
})

test("distinguish callback names from exception claims and keep exact manifest references", () => {
	const callback = {
		...entry,
		api: "onError",
		lookFor: "Calls to onError.",
		why: "onError receives a handler failure.",
		fix: "Handle the error with onError.",
		check: {
			mode: "runtime" as const,
			bad: "import { Hono } from 'hono'\nexport default async()=> typeof new Hono().onError",
			good: "import { Hono } from 'hono'\nexport default async()=> Boolean(new Hono().onError)",
			before: "value:null",
			after: 'value:"function"',
			corrected: "value:true",
		},
	}
	expect(() => renderSkillFiles("hono", [callback])).not.toThrow()
	expect(() => renderSkillFiles("hono", [{ ...callback, why: "onError throws a RangeError." }])).toThrow()
	// Verify only the metadata the structural check reads.
	const engines = {
		...entry,
		api: "engines",
		lookFor: "Check package.json engines.node.",
		why: "Node.js 22.12 is required.",
		fix: "Use Node.js 22.12.",
		check: { mode: "engines" as const, minimum: "22.12.0" },
	}
	expect(() => renderSkillFiles("hono", [engines])).not.toThrow()
	expect(() => renderSkillFiles("hono", [{ ...engines, fix: "Check package.json engines.other." }])).toThrow()
	// Match only the removed instance member.
	const method = {
		...entry,
		api: "Client.read",
		lookFor: "Calls to client.read().",
		why: "Client.prototype.read was removed.",
		fix: "Use the current client.",
		check: { mode: "export" as const, path: "hono", member: "Client.prototype.read" },
	}
	expect(() => renderSkillFiles("hono", [method])).not.toThrow()
	expect(() => renderSkillFiles("hono", [{ ...method, lookFor: "Calls to client.write()." }])).toThrow()
})

test("a single runtime example proves neither alternatives nor equivalence", () => {
	const example = {
		...entry,
		api: "parse",
		lookFor: "Calls to parse(undefined).",
		why: "parse(undefined) now returns false.",
		fix: "Pass text to parse.",
		check: {
			mode: "runtime" as const,
			bad: "import {parse} from 'hono'\nexport default async()=>parse(undefined)",
			good: "import {parse} from 'hono'\nexport default async()=>parse('x')",
			before: "value:true",
			after: "value:false",
			corrected: "value:true",
		},
	}
	expect(() => renderSkillFiles("hono", [example])).not.toThrow()
	// Refuse claims outside the only observed input and operation.
	for (const change of [
		{ why: "parse now returns false for undefined, functions or symbols." },
		{ why: "parse behaves identically to another parser." },
		{ why: "parse rejects both empty and invalid fields." },
		{ why: "parse rejects NEGATIVE_INFINITY." },
		{ fix: "Use .other() to parse." },
	]) {
		expect(() => renderSkillFiles("hono", [{ ...example, ...change }])).toThrow()
	}
})

test("bind the receiver of a qualified type and keep restricted names blocked", () => {
	const header = "import type { Api } from 'widget'; "
	expect(() => validateSkillProgram(header + "declare const option: Api.Options", "widget")).not.toThrow()
	expect(() =>
		validateSkillProgram(header + "declare const option: Other.Options; declare const ok: Api", "widget"),
	).toThrow()
	expect(() => validateSkillProgram(header + "declare const option: Api.process", "widget")).toThrow()
})

// Check fixture independence and reject tampering with the count or the source.
test("coverage is data and the guide must match the canonical skill", () => {
	const files = renderSkillFiles("hono", [entry], 2)
	expect(parseSkillFiles(files)).toHaveLength(1)
	const doc = "skills/hono/SKILL.md"
	expect(files[doc]).toContain("Covers 1 of 3 listed changes")
	expect(() => parseSkillFiles({ ...files, [doc]: files[doc]!.replace("of 3", "of 1") })).toThrow()
	expect(() =>
		parseSkillFiles({ ...files, ["skills/hono/coverage.json"]: JSON.stringify({ missing: -1 }) }),
	).toThrow()
	expect(() => parseSkillFiles({ ...files, [doc]: files[doc]!.replace("github.com", "example.invalid") })).toThrow()
})
test("accept only a single data parameter in an isolated reader", () => {
	const prefix = "import {Hono} from 'hono'\nexport default async"
	const reader = prefix + "(value:string)=>new Hono().get(value)"
	expect(() => validateSkillProgram(reader, "hono", true)).not.toThrow()
	expect(() => validateSkillProgram(reader, "hono")).toThrow()
	for (const suffix of [
		"(a?:string)=>new Hono()",
		"(a:number)=>new Hono()",
		"(...a)=>new Hono()",
		"()=>new Hono()",
		"(a,b)=>new Hono()",
		"(a=other)=>new Hono()",
		"(a)=>process.env",
		"(a)=>new Hono()[a]",
		"(a)=>fetch(a)",
	]) {
		expect(() => validateSkillProgram(prefix + suffix, "hono", true)).toThrow()
	}
})
test("reject compiler overrides and unscoped inputs before provisioning images", async () => {
	const check = {
		mode: "compiler",
		path: "hono/cookie",
		setting: "node10",
		replacement: "bundler",
		diagnostic: 2307,
	} as const
	const candidate = {
		...entry,
		api: "node10",
		lookFor: "node10 imports",
		why: "node10 reports TS2307.",
		fix: "Use bundler.",
		check,
	}
	for (const patch of [
		{ path: "hono/../other" },
		{ setting: "node99" },
		{ plugins: ["other"] },
		{ diagnostic: 0 },
	]) {
		await expect(
			verifySkillEntry({ ...candidate, check: { ...check, ...patch } } as SkillEntry, []),
		).rejects.toThrow()
	}
})

test("bound decoded storage and allow only boolean read receipts", () => {
	const encode = (value: unknown) => "value:" + JSON.stringify(value)
	for (const value of ["a".repeat(512), '"'.repeat(512), "é".repeat(256)]) {
		expect(decodeStoredValue(encode(value))).toBe(value)
		expect(() => decodeStoredValue(encode(value + "a"))).toThrow()
	}
	for (const junk of [true, "", 1, null, {}]) expect(() => decodeStoredValue(encode(junk))).toThrow()
	for (const bit of [true, false]) expect(storedValueReadResult(encode(bit))).toBe(encode(bit))
	for (const other of [encode("value"), "error:TypeError", "value:null", false, {}])
		expect(() => storedValueReadResult(other)).toThrow()
})

import { canonicalSkillPackage, skillPackageKey, toSkillSlug } from "./packageSkills"
import { languageDockerfile } from "./languageImages"
import { offlineOptions } from "./offlineContainer"
import { goModuleAt } from "./publishedVersions"
import { verifiedSkillEntry } from "./renderSkillFiles"

test("verify registry identity before selecting the folder, release or native runner", () => {
	const foreign = {
		...entry,
		registry: "pypi" as const,
		name: "hono",
		api: "OldType",
		lookFor: "Uses of OldType.",
		why: "OldType was removed.",
		fix: "Remove this reference from affected code.",
		check: { mode: "removed" as const, member: "OldType" },
	}
	expect(verifiedSkillEntry(foreign).name).toBe("hono")
	expect(toSkillSlug(skillPackageKey(foreign))).toBe("python-hono")
	expect(() => renderSkillFiles("hono", [foreign])).toThrow()
	expect(() => verifiedSkillEntry({ ...foreign, registry: "npm" })).toThrow()
	expect(() => verifiedSkillEntry({ ...foreign, name: "../outside" })).toThrow()
	expect(canonicalSkillPackage({ registry: "pypi", name: "ACME_lib" }).name).toBe("acme-lib")
})

test("compile only the requested toolchain and keep install hooks out of networked stages", () => {
	for (const registry of ["pypi", "cargo", "maven", "nuget", "rubygems", "go", "composer"] as const) {
		const recipe = languageDockerfile(registry)
		for (const from of recipe.split("\n").filter((l) => l.startsWith("FROM ")))
			expect(from).toMatch(/@sha256:[a-f0-9]{64}/)
		expect(recipe).toContain("USER 65534:65534")
		expect(recipe).not.toMatch(
			/RUN (?:gem install|cargo (?:build|run)|go (?:build|install)|dotnet|javac|pip install)/,
		)
		expect(recipe.includes("composer require")).toBe(registry === "composer")
		expect(recipe).not.toContain("fetchKotlinCompiler")
	}
	// Go compiles its parser and the checked folder in the image, and neither step has a network.
	const compileSteps = languageDockerfile("go").match(/^RUN .*go build.*$/gm) ?? []
	expect(compileSteps).toHaveLength(2)
	for (const step of compileSteps) expect(step).toStartWith("RUN --network=none ")
	expect(languageDockerfile("maven", true)).toContain("fetchKotlinCompiler")
	expect(languageDockerfile("composer")).toContain("--no-plugins --no-scripts")
	for (const flag of [
		"--network=none",
		"--read-only",
		"--cap-drop=ALL",
		"--security-opt=no-new-privileges",
		"--user=65534:65534",
		"--memory=768m",
		"--pids-limit=96",
	]) {
		expect(offlineOptions("medium")).toContain(flag)
	}
	expect(offlineOptions("medium").join(" ")).not.toMatch(/--env|--volume|--mount/)
})

test("compare the previous module through its own Go path and accept native stable version shapes", () => {
	expect(goModuleAt("example.org/pkg/v3", "v2.2.0")).toBe("example.org/pkg/v2")
	expect(goModuleAt("example.org/pkg/v2", "v1.9.0")).toBe("example.org/pkg")
	const range = {
		...entry,
		registry: "nuget" as const,
		range: ">=4.0.0.1 <5.0.0",
		changedAt: "4.0.0.1",
		checkedThrough: "4.0.0.10",
	}
	expect(skillCheckVersions(range, ["3.1.0", "4.0.0.10", "4.0.0.2", "4.0.0.1", "4.0.0.11-beta"])).toEqual([
		"3.1.0",
		"4.0.0.1",
		"4.0.0.10",
	])
})

test("keep language expressions finite, package-bound and non-interactive", () => {
	const sample = {
		...entry,
		registry: "pypi" as const,
		api: "OldType",
		lookFor: "Calls to OldType.",
		why: "OldType raises TypeError.",
		fix: "Omit the argument.",
		check: {
			mode: "example" as const,
			bad: "pkg.OldType(None)",
			good: "pkg.OldType()",
			before: "value:0",
			after: "error:TypeError",
			corrected: "value:0",
		},
	}
	expect(verifiedSkillEntry(sample).registry).toBe("pypi")
	for (const bad of [
		"other.OldType()",
		"pkg.OldType(open('x'))",
		"pkg.OldType(os.getenv('X'))",
		"pkg.OldType(); import time",
		"pkg.OldType(__import__('io'))",
	]) {
		expect(() => verifiedSkillEntry({ ...sample, check: { ...sample.check, bad } })).toThrow()
	}
})

test("compare only unambiguous lower bounds and keep unsupported ranges out", () => {
	expect(matchesRuntimeMinimum(">= 3.11", "3.11.0", false)).toBe(true)
	expect(matchesRuntimeMinimum("^8.1", "8.2", true)).toBe(true)
	expect(matchesRuntimeMinimum("netstandard", "8.0", true)).toBe(true)
	expect(matchesRuntimeMinimum("netstandard", "8.0", false)).toBe(false)
	expect(() => matchesRuntimeMinimum(">=2 || ^4", "4", false)).toThrow()
	expect(() => matchesRuntimeMinimum(">3", "3", false)).toThrow()
})

test("never turn missing references or compound compiler failures into a migration", () => {
	const java = "Proof.java:1:3: compiler.err.cant.apply.symbol: method"
	expect(expressionDiagnostic("java", java)).toBe("diagnostic:compiler.err.cant.apply.symbol")
	expect(() => expressionDiagnostic("java", java + "\n" + java)).toThrow()
	expect(() => expressionDiagnostic("java", "Proof.java:1:4: compiler.err.cant.access: dependency")).toThrow()
	expect(() => expressionDiagnostic("csharp", "Proof.cs(1,2): error CS0012: assembly is not referenced")).toThrow()
	expect(
		expressionDiagnostic("kotlin", 'Proof.kt:1:2: error: [UNRESOLVED_REFERENCE] call\nprintln("error:")'),
	).toBe("diagnostic:UNRESOLVED_REFERENCE")
})
test("report unavailable checks under a deadline, preserving independent entry IDs", async () => {
	const rows = await verifySkillBatch(
		[entry, { ...entry, id: "two" }].map((e) => ({ entry: e, versions: [] })),
		0,
	)
	expect(rows.map((r) => [r.id, r.status])).toEqual([
		[entry.id, "unrun"],
		["two", "unrun"],
	])
	expect(rows[0]!.digest).not.toBe(rows[1]!.digest)
})

test("bind Ruby and C# calls to a complete namespace outside string arguments", () => {
	for (const registry of ["rubygems", "nuget"] as const) {
		const sample = { ...entry, registry, name: "demo" }
		const check = {
			mode: "example" as const,
			bad: "Demo.Parse(1)",
			good: "Demo.Parse(2)",
			before: "value:1",
			after: "error:TypeError",
			corrected: "value:1",
		}
		// Check both expressions independently of the package name in string literals.
		expect(assertLanguageCheck({ ...sample, check })).toBe(true)
		for (const call of ['Other.Parse("Demo.Name")', "OtherDemo.Parse(1)"]) {
			expect(() => assertLanguageCheck({ ...sample, check: { ...check, bad: call } })).toThrow("namespace")
			expect(() => assertLanguageCheck({ ...sample, check: { ...check, good: call } })).toThrow("namespace")
		}
	}
})

test("reject options, local paths and direct references before calling the wheel resolver", () => {
	for (const spec of [
		"--no-binary",
		"-r",
		"file:///tmp/example",
		"../example",
		"pkg @ https://example.org",
		"name\noption",
		false,
	])
		expect(() => wheelDependency(spec)).toThrow()
	for (const spec of ["typing-extensions >= 4.1", "packaging (>=17.0)", "some_name", "a.b~=2.1"])
		expect(wheelDependency(spec)).toBe(spec)
})

test("an engine change needs a lower prior minimum and an exact new lower bound", () => {
	expect(matchesNodeMinimum(">=20", "22.0.0", true)).toBeTrue()
	expect(matchesNodeMinimum(">=22", "22.0.0", false)).toBeTrue()
	expect(matchesNodeMinimum(">=22.0", "22.0.0", true)).toBeFalse()
	expect(matchesNodeMinimum(">=22.12", "22.0.0", true)).toBeFalse()
	expect(matchesNodeMinimum(">=22.12", "22.0.0", false)).toBeFalse()
	expect(matchesNodeMinimum("absent", "22.0.0", false)).toBeFalse()
	expect(() => matchesNodeMinimum(">=18 || >=22", "22.0.0", false)).toThrow()
})

test("resolve nested Java types by their binary name without guessing an ambiguous class", () => {
	const owner = "tools.Example.Nested"
	const binary = "tools.Example$Nested"
	const metadata = {
		registry: "maven" as const,
		classNames: [binary],
		namespacePrefixes: [],
		module: "",
		name: "tools:example",
		artifact: "",
		version: "1.0",
		minimum: "",
	}
	const input = { mode: "removed" as const, member: owner + "::read" }
	expect(languageSource(metadata, input)).toContain(binary + "::read")
	expect(languageSource(metadata, { ...input, member: owner })).toContain(binary)
	expect(() => languageSource({ ...metadata, classNames: [owner, binary] }, input)).toThrow("Ambiguous JAR class")
})

test("credit only a public Topic and describe the checked versions without changing proof inputs", () => {
	const checkedEntry = entry
	const path = "skills/hono/SKILL.md"
	const files = renderSkillPublication("hono", [checkedEntry], topicId, 1)
	const skillMarkdown = files[path]!
	expect(skillMarkdown).toContain(
		"# hono\n\nTested and kept up to date by [CarlNotes](https://carlnotes.com/topics/" + topicId + ")",
	)
	expect(skillMarkdown).toContain(
		"Lists tested changes in the npm package hono, versions 5.0.0 to 5.0.6, with fixes. Use when writing, reviewing or upgrading code that imports hono.",
	)
	expect(skillMarkdown.split("---")[1]).not.toContain("CarlNotes")
	expect(skillMarkdown).toContain("lockfile")
	expect(skillMarkdown).toContain("target version")
	expect(skillMarkdown).toContain("](#change-1)")
	// Reject anything but the assigned ID, even if a proposed URL looks local.
	for (const invalidTopicId of [
		null,
		"",
		topicId + "\n",
		topicId + "/../path",
		"https://carlnotes.com@localhost",
		topicId + "?x",
	]) {
		expect(() => renderSkillPublication("hono", [checkedEntry], invalidTopicId)).toThrow()
	}
	expect(renderSkillPublication("hono", [], null)).toEqual({})
})

test("bound the index, keep one link per guide and link every numbered detail", () => {
	const checkedEntry = entry
	const entries = Array.from({ length: 200 }, (_, i) => ({ ...checkedEntry, id: "item-" + i }))
	const files = renderSkillPublication("hono", entries, topicId)
	const skillIndex = files["skills/hono/SKILL.md"]!
	expect(skillIndex.split("\n").length).toBeLessThanOrEqual(401)
	expect(skillIndex.split(checkedEntry.source)).toHaveLength(2)
	const detailLinks = Array.from(skillIndex.matchAll(/\]\((references\/changes-\d+\.md)#change-(\d+)\)/g))
	expect(detailLinks).toHaveLength(200)
	// Read every destination and check ordering against reversed input.
	for (const detailLink of detailLinks) {
		expect(files["skills/hono/" + detailLink[1]]).toContain("### Change " + detailLink[2] + "\n")
	}
	expect(renderSkillPublication("hono", [...entries].reverse(), topicId)).toEqual(files)
	expect(() => renderSkillPublication("hono", [...entries, { ...checkedEntry, id: "extra" }], topicId)).toThrow()
})

test("rebuild attribution, guide references and every linked page from data", () => {
	const linkedEntries = Array.from({ length: 50 }, (_, i) => ({ ...entry, id: "detail-" + i }))
	const files = renderSkillFiles("hono", linkedEntries)
	const skillPath = "skills/hono/SKILL.md"
	expect(parseSkillFiles(files)).toHaveLength(50)
	for (const invalidTopicPrefix of [
		"http://carlnotes.com/topics/",
		"https://carlnotes.com.evil.invalid/topics/",
		"https://carlnotes.com@localhost/topics/",
		"https://carlnotes.com/posts/",
		"https://carlnotes.com/topics/../",
	]) {
		expect(() =>
			parseSkillFiles({ ...files, [skillPath]: files[skillPath]!.replace("https://carlnotes.com/topics/", invalidTopicPrefix) }),
		).toThrow()
	}
	const detailPath = "skills/hono/references/changes-1.md"
	expect(() => parseSkillFiles({ ...files, [detailPath]: files[detailPath] + "more" })).toThrow()
	expect(() => parseSkillFiles({ ...files, "skills/hono/references/deeper/file.md": "more" })).toThrow()
	const { [detailPath]: omittedDetails, ...incompleteFolder } = files
	expect(omittedDetails).toContain("### Change 1")
	expect(() => parseSkillFiles(incompleteFolder)).toThrow()
})

test("list each checked major in registry order and keep long descriptions within the agent limit", () => {
	const checkedEntry = entry
	const entries = Array.from({ length: 100 }, (_, i) => {
		const major = i + 1
		return {
			...checkedEntry,
			id: "major-" + major,
			range: ">=" + major + ".0.0 <" + (major + 1) + ".0.0",
			changedAt: major + ".0.0",
			checkedThrough: major + ".0.10",
		}
	})
	// Confirm the ordered endpoints and a second guide each appear exactly once.
	const earlierEntry = entries[1]!
	const laterEntry = { ...entries[9]!, source: "https://github.com/honojs/hono/blob/main/docs/change.md" }
	const twoMajorVersions = renderSkillPublication("hono", [laterEntry, earlierEntry], topicId)["skills/hono/SKILL.md"]!
	expect(twoMajorVersions).toContain("versions 2.0.0 to 2.0.10, 10.0.0 to 10.0.10")
	expect(twoMajorVersions.split(laterEntry.source)).toHaveLength(2)
	expect(twoMajorVersions.split(earlierEntry.source)).toHaveLength(2)
	// Fall back to major numbers without truncating a version.
	const longHistory = renderSkillPublication("hono", entries, topicId)["skills/hono/SKILL.md"]!
	const description = longHistory.split("\n")[2]!.slice("description: ".length)
	expect(description.length).toBeLessThan(1024)
	expect(description).toContain("major versions 1, 2, 3,")
	expect(description).toContain("99, 100, with fixes.")
})

test("partition complete upgrades under the image limit without omitting a release or example", async () => {
	const versions = Array.from({ length: 10 }, (_, i) => [i + ".0.0", i + ".0.1"]).flat()
	const candidates = Array.from({ length: 9 }, (_, i) => {
		const firstRelease = i + 1 + ".0.0"
		return {
			entry: {
				...entry,
				id: "entry-" + i,
				range: ">=" + firstRelease + " <" + (i + 2) + ".0.0",
				checkedThrough: i + 1 + ".0.1",
				changedAt: firstRelease,
			},
			versions,
		}
	})
	candidates.push({ ...candidates[0]!, entry: { ...candidates[0]!.entry, id: "shared" } })
	candidates.push({ entry: { ...entry, id: "missing" }, versions: [] })
	const batches = groupSkillChecksByRelease(candidates)
	expect(batches.length).toBeGreaterThan(1)
	expect(batches.flat().sort((a, b) => a - b)).toEqual(candidates.map((_, i) => i))
	expect(batches[0]).toContain(9)
	for (const batch of batches) {
		const batchVersions = batch.flatMap((i) =>
			candidates[i]!.versions.length ? skillCheckVersions(candidates[i]!.entry, versions) : [],
		)
		expect(new Set(batchVersions).size).toBeLessThanOrEqual(8)
	}
	const expiredResults = await verifySkillBatch(candidates, 0)
	expect(expiredResults.map((row) => row.id)).toEqual(candidates.map((x) => x.entry.id))
	expect(expiredResults.every((row) => row.status === "unrun")).toBe(true)
})

test("bind local interface names only at type references", () => {
	const imports = "import { Hono } from 'hono'\n"
	const shape = "interface Fields { id: string }\ntype Env = { Variables: Fields }\n"
	expect(() => validateSkillProgram(imports + shape + "const app = new Hono<Env>()", "hono")).not.toThrow()
	expect(() => validateSkillProgram(imports + shape + "const app = new Hono<Other>()", "hono")).toThrow()
	expect(() => validateSkillProgram(imports + shape + "const app = new Hono(Fields)", "hono")).toThrow()
	expect(() =>
		validateSkillProgram(imports + "interface process { id: string }\nconst app = new Hono<process>()", "hono"),
	).toThrow()
})

test("only a maintainer's own verifier update can run outside the package folder", () => {
	const member = { id: 17, type: "User" }
	const pr = {
		base: { ref: "main" },
		head: { repo: { id: 91 } },
		user: member,
		author_association: "MEMBER",
	}
	const event = { repository: { id: 91, full_name: "carlnotes/skills" }, sender: member, pull_request: pr }
	const maintenance = ["README.md", ".github/workflows/verify.yml", "verifySkillTree.ts"]
	for (const role of ["admin", "maintain"]) {
		expect(() => checkVerifierUpdate(event, maintenance, "17", role)).not.toThrow()
	}
	// A membership label alone never grants write access to the verifier.
	for (const role of ["write", "triage", "read", undefined]) {
		expect(() => checkVerifierUpdate(event, maintenance, "17", role)).toThrow()
	}
	const contributor = { ...event, pull_request: { ...pr, author_association: "CONTRIBUTOR" } }
	expect(() => checkVerifierUpdate(contributor, maintenance, "17", "write")).toThrow()
	expect(() => checkVerifierUpdate(event, maintenance, "99", "admin")).toThrow()
	expect(() => checkVerifierUpdate(event, maintenance, undefined, "maintain")).toThrow()
	// Reject a package alone, mixed changes, a removed package tree and empty updates.
	for (const paths of [[], ["skills"], ["skills/kit/entries/a.json"], [...maintenance, "skills/kit/SKILL.md"]]) {
		expect(() => checkVerifierUpdate(event, paths, "17", "maintain")).toThrow()
	}
	// Keep inherited branches, forks and App-authored updates on the standard path.
	const bot = { id: 18, type: "Bot" }
	for (const untrusted of [
		{ ...event, sender: bot },
		{ ...event, sender: { ...member, id: 42 } },
		{ ...event, sender: bot, pull_request: { ...pr, user: bot } },
		{ ...event, pull_request: { ...pr, author_association: "CONTRIBUTOR", user: { ...member, id: 42 } } },
		{ ...event, pull_request: { ...pr, head: { repo: { id: 99 } } } },
		{ ...event, pull_request: { ...pr, base: { ref: "staging" } } },
		{ ...event, repository: { ...event.repository, full_name: "other/skills" } },
	]) {
		expect(() => checkVerifierUpdate(untrusted, maintenance, "17", "admin")).toThrow()
	}
})

test("the App, other bots and forks can only submit data for one Skill on main", () => {
	const repository = { id: 91, full_name: "carlnotes/skills" }
	const member = { id: 17, type: "User" }
	const publishingApp = { id: 18, type: "Bot" }
	const branch = { base: { ref: "main" }, head: { repo: repository }, author_association: "MEMBER" }
	const packageFiles = ["skills/kit/entries/a.json", "skills/kit/checks/a.json", "skills/kit/SKILL.md"]
	for (const pr of [
		{ ...branch, user: publishingApp },
		{ ...branch, user: { id: 19, type: "Bot" } },
		{ ...branch, user: member, head: { repo: { id: 24, fork: true } } },
	]) {
		expect(packagePullRequestFolder(repository, pr, packageFiles)).toBe("kit")
		const event = { repository, pull_request: pr, sender: pr.user }
		expect(() => checkVerifierUpdate(event, ["verifySkillTree.ts"], String(pr.user.id), "admin")).toThrow()
		for (const extra of ["skills/second/SKILL.md", ".github/workflows/verify.yml", "README.md", "verifySkillTree.ts"]) {
			expect(() => packagePullRequestFolder(repository, pr, [...packageFiles, extra])).toThrow()
		}
		expect(() => packagePullRequestFolder(repository, pr, [])).toThrow()
	}
	const proposal = { ...branch, user: member }
	expect(() => packagePullRequestFolder(repository, { ...proposal, head: {} }, packageFiles)).toThrow()
	expect(() => packagePullRequestFolder(repository, { ...proposal, base: { ref: "test" } }, packageFiles)).toThrow()
})

test("rebuild old indexes only on the base and require the checked reason in every proposed row", () => {
	const previous = renderSkillPublication("hono", [entry], topicId, 0, 1)
	expect(parseSkillFiles(previous)).toEqual([entry])
	expect(() => parseSkillFiles(previous, "proposal")).toThrow("Unmatched")
	const path = "skills/hono/SKILL.md"
	const current = renderSkillFiles("hono", [entry])
	const row = current[path]!.split("\n").find((line) => line.includes("](#change-1)"))!
	expect(row).toContain(entry.why)
	expect(parseSkillFiles(current, "proposal")).toEqual([entry])
	for (const replacement of ["", "An unsupported claim"]) {
		expect(() => parseSkillFiles({ ...current, [path]: current[path]!.replace(entry.why, replacement) }, "proposal")).toThrow()
	}
	expect(() => parseSkillFiles({ ...previous, [path]: previous[path] + " " })).toThrow()
})

import { toImageKey, toCheckImage } from "./runSkillCheck"
import { toGoResult, toRecordedObservation } from "./exampleObservations"
import { goExample } from "./languageExamples"
import { isVersionRange } from "./versionRange"

const partRemoval = (registry: SkillEntry["registry"], name: string, packagePart: string | undefined, api: string) => ({
	...entry,
	registry,
	name,
	range: registry === "go" ? ">=v2.0.0 <v3.0.0" : ">=2.0.0 <3.0.0",
	changedAt: registry === "go" ? "v2.0.0" : "2.0.0",
	checkedThrough: registry === "go" ? "v2.0.0" : "2.0.0",
	api,
	lookFor: "Uses of " + api + ".",
	why: api + " was removed.",
	fix: "Remove this reference from affected code.",
	check: { mode: "removed" as const, member: "Old.Name", ...(packagePart ? { packagePart } : {}) },
})
test("accept the part of a package in the form of its registry and name it in the API", () => {
	const accepted = [
		["go", "example.org/acme/v2", "api/client", "client.Old.Name"],
		["pypi", "acme", "acme_client.text", "acme_client.text.Old.Name"],
		["rubygems", "acme", "acme/text", "Old.Name"],
		["cargo", "acme", "derive", "Old.Name"],
		["nuget", "acme", "acme.framework", "Old.Name"],
	] as const
	for (const [registry, name, packagePart, api] of accepted)
		expect(verifiedSkillEntry(partRemoval(registry, name, packagePart, api)).api).toBe(api)

	const refused = [
		["go", "example.org/acme/v2", "client/internal/text", "text.Old.Name"],
		["go", "example.org/acme/v2", "../other", "other.Old.Name"],
		["go", "example.org/acme/v2", "client", "Old.Name"],
		["pypi", "acme", "acme._private", "acme._private.Old.Name"],
		["rubygems", "acme", "/etc/passwd", "Old.Name"],
		["cargo", "acme", "derive,std", "Old.Name"],
		["nuget", "acme", "../acme", "Old.Name"],
		["maven", "org.acme:acme", "client", "Old.Name"],
		["composer", "acme/acme", "client", "Old.Name"],
	] as const
	for (const [registry, name, packagePart, api] of refused)
		expect(() => verifiedSkillEntry(partRemoval(registry, name, packagePart, api))).toThrow()
})
test("build another image for another part or peer, and share it otherwise", () => {
	const removal = partRemoval("go", "example.org/acme/v2", undefined, "Old.Name")
	const toKey = (packagePart?: string) =>
		toImageKey(toCheckImage({ ...removal, check: { ...removal.check, packagePart } } as SkillEntry, "v2.0.0"))
	expect(new Set([toKey(), toKey("client"), toKey("server")]).size).toBe(3)
	expect(toKey("client")).toBe(toKey("client"))

	const program = { mode: "runtime" as const, bad: "", good: "", before: "", after: "", corrected: "" }
	const toPeerKey = (peerPackage?: string) =>
		toImageKey(toCheckImage({ ...entry, check: { ...program, peerPackage } } as SkillEntry, "2.0.0"))
	expect(new Set([toPeerKey(), toPeerKey("zod"), toPeerKey("postgres")]).size).toBe(3)
})
test("a program can import the peer of its check and still has to use the package", () => {
	const program = (code: string, peerPackage?: string) =>
		assertSkillExample({ packageName: "drizzle-orm", peerPackage, code })
	const packageImport = "import { drizzle } from 'drizzle-orm/postgres-js'\n"
	const peerImport = "import postgres from 'postgres'\n"
	const use = "export default async () => typeof drizzle(postgres('postgres://localhost:1/cups')).$client"
	expect(() => program(packageImport + peerImport + use, "postgres")).not.toThrow()
	expect(() => program(packageImport + peerImport + use)).toThrow("Unrelated import")
	expect(() => program(packageImport + "import pg from 'pg'\n" + use, "postgres")).toThrow("Unrelated import")
	expect(() => program(peerImport + use, "postgres")).toThrow("Import the checked package")

	// An import alone is no use of the package.
	expect(() => validateSkillProgram(packageImport + peerImport + use, "drizzle-orm")).not.toThrow()
	const peerOnly = "export default async () => typeof postgres('postgres://localhost:1/cups')"
	expect(() => validateSkillProgram(packageImport + peerImport + peerOnly, "drizzle-orm")).toThrow()
})
test("record the error and the value of a Go call as one result", () => {
	const removal = partRemoval("go", "example.org/acme/v2", "client", "client.Parse")
	const works = 'value:{"error":false,"value":1}'
	const fails = 'value:{"error":true,"message":"empty","value":null}'
	const readExample = (check: object, why = "client.Parse gives another value.") =>
		verifiedSkillEntry({
			...removal,
			lookFor: "Calls to client.Parse.",
			why,
			fix: "Pass a text to client.Parse.",
			check: {
				mode: "example",
				packagePart: "client",
				bad: 'pkg.Parse("")',
				good: 'pkg.Parse("a")',
				before: works,
				after: fails,
				corrected: works,
				...check,
			},
		} as SkillEntry)
	expect(readExample({}).check).toMatchObject({ after: fails })
	expect(readExample({}, "client.Parse returns an error.").why).toBe("client.Parse returns an error.")
	expect(toGoResult(fails)).toEqual({ error: true, message: "empty", value: null })
	expect(toRecordedObservation('value: { "value": 1, "error": false }')).toBe(works)

	// A claim about an error has to match the result, and working code returns no error.
	const changed = 'value:{"error":false,"value":2}'
	expect(() => readExample({ after: changed }, "client.Parse returns an error.")).toThrow()
	for (const after of ["value:2", "error:Panic", "diagnostic:undefined"])
		expect(() => readExample({ after }, "client.Parse returns an error.")).toThrow("Unobserved error")
	for (const claim of ["returns no error", "returns a nil error", "no longer returns an error"])
		expect(() => readExample({}, "client.Parse " + claim + ".")).toThrow("Unobserved error")
	expect(() => readExample({ before: fails })).toThrow()
	expect(() => readExample({ corrected: fails, after: changed })).toThrow()
	expect(goExample("example.org/acme/v2/client", 'pkg.Parse("")')).toContain(
		'pkg "example.org/acme/v2/client"\n',
	)
})
test("a Go compiler message counts only if it is about the package", () => {
	const diagnostic = (...lines: string[]) =>
		expressionDiagnostic("go", lines.map((line) => "./main.go:21:9: " + line).join("\n"))
	expect(diagnostic("undefined: pkg.Parse")).toBe("diagnostic:undefined")
	expect(diagnostic("pkg.Row{}.Old undefined (type acme.Row has no field or method Old)")).toBe("diagnostic:undefined")
	expect(diagnostic("unknown field Old in struct literal of type acme.Row")).toBe("diagnostic:unknown field")
	expect(diagnostic("not enough arguments in call to pkg.Parse\n\thave ()\n\twant (string)")).toBe(
		"diagnostic:not enough arguments",
	)

	// These name a helper of the checker, more than one error, or a package that did not compile.
	expect(() => diagnostic("too many arguments in call to result")).toThrow()
	expect(() => diagnostic("not enough arguments in call to resultAndError")).toThrow()
	expect(() => diagnostic("multiple-value pkg.Parse(1) (value of type (int, error)) in single-value context")).toThrow()
	expect(() => diagnostic("undefined: pkg.Parse", "undefined: pkg.Format")).toThrow()
	expect(() => diagnostic("could not import example.org/acme (undefined)")).toThrow()
})
test("a peer can only be installed at versions of its own package", () => {
	for (const range of [">=3", "^8.0.0 || ^9.0.0", ">= 3.25.76 <5", "3.x", "*", "1.2.3 - 2.0.0", "~1.2.3-beta.1"])
		expect(isVersionRange(range)).toBe(true)
	for (const range of [
		"npm:other@1.0.0",
		"https://example.org/peer.tgz",
		"git+ssh://git@example.org/peer.git",
		"github:example/peer",
		"example/peer",
		"file:../peer",
		"workspace:*",
		"latest",
		"",
		undefined,
		"1.0.0 ".repeat(60),
	])
		expect(isVersionRange(range)).toBe(false)
})
