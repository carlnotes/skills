import { toPackageRepository } from "./packageRepository"
import { swiftVersion } from "./swiftPackage"

export type SwiftPin = { name: string; version: string; revision: string }
export type SwiftDependency = { name: string; url: string; range: string }
export type SwiftSource = SwiftPin & { dependencies: SwiftDependency[]; tools: string; tree: string }

// Permit prereleases only in dependency graphs with a matching manifest requirement.
function dependencyVersion(tag: string) {
	const match = tag.match(/^(v?\d+\.\d+\.\d+)(-[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?$/)
	const stable = match && swiftVersion(match[1]!)
	if (
		!stable ||
		tag.length > 96 ||
		match?.[2]
			?.slice(1)
			.split(".")
			.some((part) => /^0\d+$/.test(part))
	)
		return
	return stable + (match?.[2] ?? "")
}

// Parse annotated and lightweight tags without accepting an ambiguous v alias.
export function releaseCommits(lines: string, dependency = false) {
	const parseVersion = dependency ? dependencyVersion : swiftVersion
	const tags = new Map<string, string>()
	for (const line of lines.trim().split("\n")) {
		const match = line.match(/^([a-f0-9]{40})\s+refs\/tags\/([\w.-]+)(\^\{\})?$/)
		if (match && parseVersion(match[2]!)) tags.set(match[2]!, match[1]!)
	}
	// Require aliases to point to exactly the same commit.
	const commits = new Map<string, string>()
	for (const [tag, revision] of tags) {
		const version = parseVersion(tag)!
		if (commits.has(version) && commits.get(version) !== revision) throw Error("Conflicting tags")
		commits.set(version, revision)
	}
	return commits
}

// Accept only literal public requirements. Keep the original URL for offline redirection.
export function manifestDependencies(manifest: string) {
	const dependencies: SwiftDependency[] = []
	// No development environment variables are passed to the offline Swift process.
	const remote = manifest.replace(
		/if\s+(?:Context|ProcessInfo\.processInfo)\.environment\["SWIFTCI_USE_LOCAL_DEPS"\]\s*==\s*nil\s*\{([^{}]*)\}\s*else\s*\{[^{}]*\}/g,
		"$1",
	)
	// Ignore opt-in feature blocks absent in the isolated build environment.
	const defaults = remote.replace(
		/if\s+(?:Context|ProcessInfo\.processInfo)\.environment\["ENABLE_\w+"\]\s*!=\s*nil\s*\{[^{}]*\}/g,
		"",
	)
	const text = defaults.replace(/^\s*\/\/.*$/gm, "")
	for (const start of text.matchAll(/\.package\s*\(/g)) {
		const call = text.slice(start.index + start[0].length, start.index + 1024)
		const match = call.match(
			/^\s*(?:name:\s*"\w+"\s*,\s*)?url:\s*"(https:\/\/github\.com\/[^"]+)"\s*,\s*(?:(from|exact)\s*:\s*"([^"]+)"|"([^"]+)"\s*\.\.<\s*"([^"]+)"|\.(upToNextMajor|upToNextMinor)\s*\(\s*from:\s*"([^"]+)"\s*\))\s*(?:,\s*traits:\s*\[[^\n]*\])?\s*,?\s*\)/,
		)
		const name = match && toPackageRepository(match[1]!)
		const lowerBound = match && dependencyVersion(match[3] ?? match[4] ?? match[7]!)
		if (!match || !name || !lowerBound || (match[5] && !dependencyVersion(match[5])))
			throw Error("Unsupported package dependency " + (call.match(/^\s*(\w+)/)?.[1] ?? "dynamic"))
		// Swift's from limit is the next major even for major zero.
		const [major, minor] = lowerBound.split(".").map(Number)
		const upperBound =
			match[5] ?? (match[6] === "upToNextMinor" ? major + "." + (minor! + 1) + ".0" : major! + 1 + ".0.0")
		dependencies.push({
			name,
			url: match[1]!,
			range: match[2] === "exact" ? lowerBound : ">=" + lowerBound + " <" + upperBound,
		})
	}
	return dependencies
}

// Bind any declared root lock to the same release and commit.
export function lockedSources(input: string) {
	const locks = new Map<string, SwiftPin>()
	const data = JSON.parse(input)
	const pins = data.version === 1 ? data.object?.pins : [2, 3].includes(data.version) ? data.pins : undefined
	if (!Array.isArray(pins) || pins.length > 64) throw Error("Invalid lock")
	for (const pin of pins) {
		if (pin.kind && pin.kind !== "remoteSourceControl") throw Error("Unverified source")
		const name = toPackageRepository(pin.location ?? pin.repositoryURL ?? "")
		const version = dependencyVersion(pin.state?.version ?? "")
		const revision = pin.state.revision
		if (!name || !version || pin.state.branch || !/^[a-f0-9]{40}$/.test(revision) || locks.has(name))
			throw Error("Unproved lock")
		locks.set(name, { name, version, revision })
	}
	return locks
}

export const swiftCompilerVersion = "6.2.3"

// Follow SwiftPM's current release, minor and major overrides before comparing tools declarations.
export function selectSwiftManifest(paths: Set<string>, read: (path: string) => string) {
	function manifest(path: string) {
		const content = read(path)
		const tools = content.match(/^\/\/\s*swift-tools-version:\s*(\d+\.\d+(?:\.\d+)?)\s*(?:;[^\n]*)?$/m)?.[1]
		if (!tools || content.length > 524288) throw Error("Unknown Swift toolchain")
		return { content, tools: tools.split(".").length === 2 ? tools + ".0" : tools }
	}
	const parts = swiftCompilerVersion.split(".")
	while (parts.length) {
		const path = "Package@swift-" + parts.join(".") + ".swift"
		if (paths.has(path)) return manifest(path)
		parts.pop()
	}
	// Compare the newest eligible suffix with the primary manifest by declared tools version.
	const regular = manifest("Package.swift")
	const candidates = [...paths].flatMap((path) => {
		const suffix = path.match(/^Package@swift-(\d+(?:\.\d+){0,2})\.swift$/)?.[1]
		if (!suffix) return []
		const version = (suffix + ".0.0").split(".").slice(0, 3).join(".")
		return Bun.semver.order(version, swiftCompilerVersion) <= 0 ? [{ path, version }] : []
	})
	const latest = candidates.sort((a, b) => Bun.semver.order(b.version, a.version))[0]
	if (!latest) return regular
	const alternate = manifest(latest.path)
	return Bun.semver.order(alternate.tools, regular.tools) > 0 || !supportsSwiftTools(regular.tools)
		? alternate
		: regular
}

export function supportsSwiftTools(version: string) {
	return Bun.semver.order(version, "4.0.0") >= 0 && Bun.semver.order(version, swiftCompilerVersion) <= 0
}

// Backtrack only over literal, compatible release graphs and cap total work.
export function freezeGraph(
	root: SwiftSource,
	locks: Map<string, SwiftPin>,
	releases: (name: string) => Map<string, string>,
	readSource: (pin: SwiftPin) => SwiftSource,
) {
	let attempts = 0
	const selectedSources = new Map([[root.name, root]])
	function selectDependencies(): boolean {
		const requirements = Array.from(selectedSources.values()).flatMap((row) => row.dependencies)
		if (selectedSources.size > 48 || requirements.length > 256 || attempts > 96) throw Error("Graph limit")
		// Stop on conflicting requirements, even when the conflict is transitive.
		for (const { name, range } of requirements) {
			const selected = selectedSources.get(name)
			if (selected && !Bun.semver.satisfies(selected.version, range)) return false
		}
		const nextDependency = requirements.find((row) => !selectedSources.has(row.name))
		if (!nextDependency) return true
		const { name } = nextDependency
		const candidates = releases(name)
		// Resolve a conflicting SwiftPM basename by trying an earlier dependency, never by merging names.
		const prior = Array.from(selectedSources.values()).find(
			(source) => source.name.split("/").at(-1) === name.split("/").at(-1),
		)
		if (prior === root) return false
		const packageRequirements = requirements.filter((row) => row.name === name)
		const locked = locks.get(name)
		for (const version of [...candidates.keys()].sort((a, b) => Bun.semver.order(b, a))) {
			if (!packageRequirements.every((row) => Bun.semver.satisfies(version, row.range))) continue
			const revision = candidates.get(version)!
			if (locked && (locked.revision !== revision || locked.version !== version)) continue
			// Reject excessive work even when a manifest is unavailable for every version.
			if (++attempts > 96) throw Error("Release limit")
			const source = readSource({ name, version, revision })
			if (!supportsSwiftTools(source.tools)) continue
			if (prior && (prior.version !== version || prior.revision !== revision || prior.tree !== source.tree))
				continue
			selectedSources.set(name, source)
			if (selectDependencies()) return true
			selectedSources.delete(name)
		}
		return false
	}
	if (!selectDependencies()) throw Error("No complete dependency graph")
	return Array.from(selectedSources.values())
}
