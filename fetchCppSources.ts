// Put the files of a C or C++ library, its submodules and the sources that its build files name into one folder.
// Git is the only program that starts here. The build files are read as text.
import { mkdirSync, symlinkSync, utimesSync, writeFileSync } from "node:fs"
import { posix } from "node:path"
import { isBuildFile, isNamedByBuild, readBuildSources, readSubmodules, toGitHubRepository } from "./cppBuildFiles"
import { cppReleases, readTags } from "./cppReleaseTags"
import {
	type CommitFile,
	fetchCommit,
	listCommitFiles,
	maxFileBytes,
	maxProofBytes,
	type PinnedCommit,
	readCommitFiles,
	readTagLines,
} from "./gitReader"
import { toPackageRepository } from "./packageRepository"

// Give access to the files of one commit.
export type CommitReader = { files: CommitFile[]; read: (files: CommitFile[]) => Buffer[] }
// Name a source and its folder. A build file can give it a name of its own.
export type CppSource = PinnedCommit & { folder: string; declaredAs?: string }
type SourcePlan = {
	root: PinnedCommit
	openCommit: (commit: PinnedCommit) => CommitReader | undefined
	findTagCommit: (repository: string, tag: string) => string | undefined
}

const maxSources = 32
const maxSourceLevel = 3
// Follow submodules and declared sources three levels deep. Each of them is one commit.
// Leave out a source that GitHub doesn't return. The build decides whether the package works without it.
export function planCppSources({ root, openCommit, findTagCommit }: SourcePlan): CppSource[] {
	const plannedSources: (CppSource & { level: number })[] = [{ ...root, folder: "0", level: 0 }]
	const sources: CppSource[] = []
	let bytes = 0
	for (const { level, ...source } of plannedSources) {
		if (plannedSources.length > maxSources) throw Error("Too many sources")
		const commit = openCommit(source)
		if (!commit) continue
		sources.push(source)
		const { files } = commit
		for (const { size } of files) {
			bytes += size
			if (bytes > maxProofBytes || size > maxFileBytes) throw Error("Source size")
		}
		if (level === maxSourceLevel) continue
		const buildTexts = readTexts(commit, isBuildFile)
		// Take the commit of a submodule from the tree of its parent.
		const submodules = readTexts(commit, (path) => path === ".gitmodules").flatMap(readSubmodules)
		for (const { path, url } of submodules) {
			const submodule = files.find((file) => file.kind === "submodule" && file.path === path)
			if (!submodule || !isNamedByBuild(path, buildTexts)) continue
			const name = toSubmoduleRepository(url, source.name)
			const folder = source.folder + "/" + path
			if (name) plannedSources.push({ name, revision: submodule.id, folder, level: level + 1 })
		}
		// Take the first source with a name, as CMake does.
		for (const { name: declaredAs, repository, reference } of buildTexts.flatMap(readBuildSources)) {
			if (plannedSources.some((known) => known.declaredAs?.toUpperCase() === declaredAs.toUpperCase())) continue
			const revision = /^[a-f0-9]{40}$/.test(reference) ? reference : findTagCommit(repository, reference)
			const folder = String(plannedSources.length)
			if (revision) plannedSources.push({ name: repository, revision, folder, declaredAs, level: level + 1 })
		}
	}
	if (!sources.length) throw Error("Unavailable release")
	return sources
}

function readTexts({ files, read }: CommitReader, isWanted: (path: string) => boolean) {
	const texts = files.filter(({ kind, size, path }) => kind === "file" && size < 1024 * 1024 && isWanted(path))
	if (texts.reduce((total, { size }) => total + size, 0) > maxFileBytes) throw Error("Source size")
	return read(texts).map(String)
}

// Resolve an address as Git does, from the address of the parent. Refuse a path of this computer. The build decides
// whether the package works without a submodule from another host.
export function toSubmoduleRepository(url: string, parent: string): string | undefined {
	const address = /^\.\.?\//.test(url) ? new URL(url, "https://" + parent + "/").href : url
	if (!/^(?:https?:\/\/|git:\/\/|ssh:\/\/|[\w.-]+@[\w.-]+:)[^/]/i.test(address))
		throw Error("Local submodule address")
	return toGitHubRepository(address)
}

// List the links of a commit with their targets. Refuse a target that leaves the folder. Leave out one that the commit
// doesn't hold, and one that leads through another link.
export function toSafeLinks({ files, read }: CommitReader): Map<string, string> {
	const links = files.filter(({ kind }) => kind === "link")
	const linkPaths = new Set(links.map(({ path }) => path))
	const folders = new Set<string>()
	const filePaths = new Set(files.filter(({ kind }) => kind === "file").map(({ path }) => path))
	for (const { path } of files) {
		for (let folder = posix.dirname(path); folder !== "."; folder = posix.dirname(folder)) folders.add(folder)
	}
	// A path that goes through a link could write outside the folder.
	if ([...folders].some((folder) => linkPaths.has(folder) || filePaths.has(folder)))
		throw Error("Unsafe package tree")
	const safeLinks = new Map<string, string>()
	for (const [index, target] of read(links).entries()) {
		const { path } = links[index]!
		const text = target.toString()
		if (text.length > 4096 || text.startsWith("/") || /[\\\x00-\x1f]/.test(text)) throw Error("Unsafe link")
		const steps = path.split("/").slice(0, -1)
		let isPlain = true
		for (const step of text.split("/")) {
			if (step === "..") {
				if (!steps.length) throw Error("A link leaves its folder")
				steps.pop()
			} else if (step && step !== ".") steps.push(step)
			isPlain &&= !linkPaths.has(steps.join("/"))
		}
		const targetPath = steps.join("/")
		if (isPlain && (filePaths.has(targetPath) || folders.has(targetPath))) safeLinks.set(path, text)
	}
	return safeLinks
}

// Write every source below one folder. Check every link before the first file is written, and write the links after the
// last file.
export function writeSources(folder: string, sources: { folder: string; commit: CommitReader }[]) {
	const links = sources.flatMap((source) =>
		Array.from(toSafeLinks(source.commit), ([path, target]) => ({
			target,
			path: posix.join(folder, source.folder, path),
		})),
	)
	for (const source of sources) writeFiles(posix.join(folder, source.folder), source.commit)
	for (const { path, target } of links) {
		// A folder can hold nothing but links.
		mkdirSync(posix.dirname(path), { recursive: true })
		symlinkSync(target, path)
	}
}

// Write the files of a source. Every file gets one date, so that make never rebuilds a committed file.
const fileDate = new Date("2000-01-01")
function writeFiles(folder: string, { files, read }: CommitReader) {
	const plainFiles = files.filter(({ kind }) => kind === "file")
	const maxBatchBytes = 64 * 1024 * 1024
	while (plainFiles.length) {
		const batch: CommitFile[] = []
		let batchBytes = 0
		while (plainFiles.length && (!batch.length || batchBytes + plainFiles[0]!.size < maxBatchBytes)) {
			batchBytes += plainFiles[0]!.size
			batch.push(plainFiles.shift()!)
		}
		for (const [index, content] of read(batch).entries()) {
			const { path, isExecutable } = batch[index]!
			const destination = posix.join(folder, path)
			mkdirSync(posix.dirname(destination), { recursive: true })
			writeFileSync(destination, content, { flag: "wx", mode: isExecutable ? 0o755 : 0o644 })
			utimesSync(destination, fileDate, fileDate)
		}
	}
}

function readCommit(commit: PinnedCommit, folder: string): CommitReader | undefined {
	if (!readAvailable(() => fetchCommit(commit, folder))) return
	return { files: listCommitFiles(commit.revision, folder), read: (files) => readCommitFiles(files, folder) }
}
function readAvailable<Result>(read: () => Result): Result | undefined {
	try {
		return read()
	} catch {
		return
	}
}

if (import.meta.main) {
	const name = toPackageRepository(Bun.env.PACKAGE ?? "")
	const release = name && cppReleases(readTagLines(name), name).get(Bun.env.VERSION ?? "")
	if (!name || !release) throw Error("Unknown package release")
	// Ask GitHub once for each commit and for the tags of each repository.
	const commits = new Map<string, CommitReader | undefined>()
	function openCommit(commit: PinnedCommit) {
		const key = commit.name + "@" + commit.revision
		if (!commits.has(key)) commits.set(key, readCommit(commit, "/inputs/" + commits.size))
		return commits.get(key)
	}
	const tagsByRepository = new Map<string, Map<string, string>>()
	function findTagCommit(repository: string, tag: string) {
		if (!tagsByRepository.has(repository))
			tagsByRepository.set(repository, readTags(readAvailable(() => readTagLines(repository)) ?? ""))
		return tagsByRepository.get(repository)!.get(tag)
	}
	const sources = planCppSources({ root: { name, revision: release.revision }, openCommit, findTagCommit })
	writeSources(
		"/proof/sources",
		sources.map((source) => ({ folder: source.folder, commit: openCommit(source)! })),
	)
	await Bun.write("/proof/sources.json", JSON.stringify(sources))
}
