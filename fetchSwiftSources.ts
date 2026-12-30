import { mkdirSync, renameSync } from "node:fs"
import { posix } from "node:path"
import { readGit, dependencyReleasesThrough, swiftTagCommits } from "./swiftGit"
import {
	freezeGraph,
	lockedSources,
	manifestDependencies,
	selectSwiftManifest,
	supportsSwiftTools,
	type SwiftPin,
	type SwiftSource,
} from "./swiftGraph"
import { swiftRepository, swiftVersion } from "./swiftPackage"

const tagsByPackage = new Map<string, Map<string, string>>()
const sourcesByRelease = new Map<string, { folder: string; source: SwiftSource; lock?: string }>()
let bytes = 0

function releases(name: string) {
	if (!tagsByPackage.has(name)) {
		const commits = swiftTagCommits(name, true)
		const allowedReleases = locks.has(name)
			? commits
			: dependencyReleasesThrough(name, commits, rootCommitTime, "/dates/" + tagsByPackage.size)
		tagsByPackage.set(name, allowedReleases)
	}
	return tagsByPackage.get(name)!
}

// Keep only Git objects. No working tree or package executable exists during acquisition.
function fetchRelease(pin: SwiftPin) {
	const { name, version, revision } = pin
	const releaseKey = name + "@" + version
	const cached = sourcesByRelease.get(releaseKey)
	if (cached) return cached.source
	const folder = "/inputs/" + sourcesByRelease.size
	readGit(["init", "--bare", "--template=", folder])
	readGit(
		["fetch", "--depth=1", "--no-tags", "--no-recurse-submodules", "https://" + name + ".git", revision],
		folder,
	)
	// Check the commit, immutable tree digest, object sizes and paths before exporting any object.
	if (readGit(["rev-parse", "--verify", revision + "^{commit}"], folder).trim() !== revision)
		throw Error("Wrong revision")
	const tree = readGit(["rev-parse", revision + "^{tree}"], folder).trim()
	const files = readGit(["ls-tree", "-rlz", revision], folder).split("\0").filter(Boolean)
	const paths = new Set<string>()
	const links = new Map<string, string>()
	for (const file of files) {
		const match = file.match(/^(?:100644|100755|120000) blob [a-f0-9]{40}\s+(\d+)\t(.+)$/)
		if (!match || /(?:^|\/)(?:\.\.?|\.git)(?:\/|$)|[\\\x00-\x1f]/i.test(match[2]!))
			throw Error("Unsafe package tree at " + name + " " + file.slice(0, 6))
		bytes += Number(match[1])
		if (bytes > 512 * 1024 * 1024 || Number(match[1]) > 64 * 1024 * 1024) throw Error("Source size")
		const path = match[2]!
		if (file.startsWith("120000")) {
			const dest = readGit(["cat-file", "blob", revision + ":" + path], folder)
			if (posix.isAbsolute(dest) || /[\\\x00-\x1f]/.test(dest)) throw Error("Absolute link")
			links.set(path, posix.join(posix.dirname(path), dest))
		} else paths.add(path)
	}
	// Accept links only to regular files or directories within the same tree.
	for (const target of links.values()) {
		if (
			target.startsWith("../") ||
			target === ".." ||
			(!paths.has(target) && ![...paths].some((path) => path.startsWith(target + "/")))
		)
			throw Error("Unverified link in " + name)
	}
	// Parse dependency syntax only after confirming this compiler supports the tools version.
	const readBlob = (path: string) => readGit(["cat-file", "blob", revision + ":" + path], folder)
	const { content, tools } = selectSwiftManifest(paths, readBlob)
	const source = {
		...pin,
		tree,
		dependencies: supportsSwiftTools(tools) ? manifestDependencies(content) : [],
		tools,
	}
	// Give SwiftPM one tag and the exact commit as the only local branch.
	readGit(["update-ref", "refs/tags/" + version, revision], folder)
	readGit(["update-ref", "HEAD", revision], folder)
	sourcesByRelease.set(releaseKey, {
		folder,
		source,
		lock: paths.has("Package.resolved") ? readBlob("Package.resolved") : undefined,
	})
	return source
}

const name = swiftRepository(Bun.env.PACKAGE ?? "")
const version = swiftVersion(Bun.env.VERSION ?? "")
const revision = name && version && swiftTagCommits(name).get(version)
if (!name || !version || !revision) throw Error("Unknown package release")
const root = fetchRelease({ name, version, revision })
if (!supportsSwiftTools(root.tools)) throw Error("Unsupported root Swift tools version")
const { folder: rootFolder, lock } = sourcesByRelease.get(name + "@" + version)!
const rootCommitTime = Number(readGit(["show", "-s", "--format=%ct", revision], rootFolder).trim())
const locks = lock ? lockedSources(lock) : new Map()
const packages = freezeGraph(root, locks, releases, fetchRelease)
// Publish only the selected mirrors and graph to the immutable stage.
mkdirSync("/proof")
for (const [index, row] of packages.entries()) {
	const { folder } = sourcesByRelease.get(row.name + "@" + row.version)!
	renameSync(folder, "/proof/" + index)
}
await Bun.write("/proof/graph.json", JSON.stringify(packages))
