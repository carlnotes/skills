// Read what the build files of a C or C++ library name. They are text here, and nothing of them runs.
import { toPackageRepository } from "./packageRepository"

const buildFile =
	/(?:^|\/)(?:CMakeLists\.txt|[^/]+\.cmake|[Cc]onfigure|config(?:ure\.ac)?|GNUmakefile|[Mm]akefile(?:\.(?:am|in))?|[^/]+\.mk)$/
export function isBuildFile(path: string) {
	return buildFile.test(path)
}

// Check whether a build file names a folder by the last part of its path, because a script can write the rest with a
// variable. Most submodules of a library such as OpenSSL only serve its tests, and no build file names them.
export function isNamedByBuild(path: string, buildTexts: string[]) {
	const folderName = path
		.split("/")
		.at(-1)!
		.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
	const wholeName = new RegExp("(?<![\\w.-])" + folderName + "(?![\\w-])")
	return buildTexts.some((text) => wholeName.test(text))
}

// Name a source that a call of FetchContent or CPM downloads. The reference is a tag or a commit.
export type BuildSource = { name: string; repository: string; reference: string }
// Read only sources on GitHub with a literal address and a literal tag or commit.
export function readBuildSources(text: string): BuildSource[] {
	return readCmakeCalls(text).flatMap(({ name: callName, args }) => {
		if (callName === "fetchcontent_declare") return readSource(args[0], args)
		if (!/^cpm(?:add|find|declare)package$/.test(callName)) return []
		// CPM has a short form, as in gh:fmtlib/fmt#12.1.0 and gh:fmtlib/fmt@12.1.0.
		const [, path, version, reference] = /^gh:([^@#]+)(?:@([^#]+))?(?:#(.+))?$/i.exec(args.at(-1) ?? "") ?? []
		if (path) return toSource({ address: path, reference: reference ?? (version && "v" + version) })
		return readSource(valueAfter(args, "NAME") ?? args[0], args)
	})
}

function readSource(name: string | undefined, args: string[]) {
	const version = valueAfter(args, "VERSION")
	const reference = valueAfter(args, "GIT_TAG") ?? (version && "v" + version)
	const address = valueAfter(args, "GIT_REPOSITORY") ?? valueAfter(args, "GITHUB_REPOSITORY")
	if (address) return toSource({ name, address, reference })
	// The archive of a tag or a commit holds the files of the same commit.
	const archive = valueAfter(args, "URL")?.match(
		/^https:\/\/github\.com\/([^/]+\/[^/]+)\/(?:releases\/download\/([^/]+)\/|archive\/(?:refs\/tags\/)?(.+?)\.(?:tar\.\w+|tgz|zip)$)/i,
	)
	return archive ? toSource({ name, address: archive[1]!, reference: archive[2] ?? archive[3] }) : []
}
// Leave out a source whose name, address or version a variable holds. CPM takes a missing name from the address.
function toSource({ name, address, reference = "" }: { name?: string; address: string; reference?: string }) {
	const repository = toGitHubRepository(address)
	const sourceName =
		name ??
		address
			.split("/")
			.at(-1)!
			.replace(/\.git$/, "")
	const isLiteral = /^[\w.+-]+$/.test(sourceName) && /^[\w./+-]+$/.test(reference)
	return repository && isLiteral
		? [{ name: sourceName, repository, reference: reference.replace(/^refs\/tags\//, "") }]
		: []
}
function valueAfter(args: string[], keyword: string): string | undefined {
	const index = args.indexOf(keyword)
	return index < 0 ? undefined : args[index + 1]
}

// Read the addresses of GitHub that Git accepts beside https.
export function toGitHubRepository(address: string) {
	return toPackageRepository(
		address.replace(
			/^(?:git@github\.com:|(?:ssh:\/\/git@|git:\/\/|http:\/\/)github\.com\/)/i,
			"https://github.com/",
		),
	)
}

// Read the folder and the address of each submodule.
export function readSubmodules(text: string) {
	const submodules = new Map<string, { path?: string; url?: string }>()
	let section = ""
	for (const line of text.split("\n")) {
		if (line.trimStart().startsWith("[")) section = line.trim()
		const separator = line.indexOf("=")
		const key = line.slice(0, Math.max(0, separator)).trim()
		if (!section.startsWith("[submodule ") || (key !== "path" && key !== "url")) continue
		const value = line
			.slice(separator + 1)
			.trim()
			.replace(/^"|"$/g, "")
		submodules.set(section, { ...submodules.get(section), [key]: value })
	}
	return [...submodules.values()].flatMap(({ path, url }) => (path && url ? [{ path, url }] : []))
}

type CmakeCall = { name: string; args: string[] }
// Match a space, the start of a long text or a long comment, a comment, a text, a parenthesis or a word.
const cmakeToken = /\s+|#?\[(=*)\[|#[^\n]*|"((?:[^"\\]|\\[^])*)"|[()]|[^\s()#"]+/y
// List the calls of a CMake file with their arguments. Stop at a text that never ends, as CMake does.
export function readCmakeCalls(text: string): CmakeCall[] {
	const calls: CmakeCall[] = []
	let word = ""
	let depth = 0
	cmakeToken.lastIndex = 0
	for (let match = cmakeToken.exec(text); match; match = cmakeToken.exec(text)) {
		const [token, equalSigns, quotedText] = match
		let argument = quotedText ?? token
		// A long text ends with as many equal signs as it starts with.
		if (equalSigns !== undefined) {
			const start = cmakeToken.lastIndex
			const end = text.indexOf("]" + equalSigns + "]", start)
			if (end < 0) break
			argument = text.slice(start, end)
			cmakeToken.lastIndex = end + equalSigns.length + 2
		}
		if (token.startsWith("#") || /^\s/.test(token)) continue
		if (token === "(") {
			if (depth++ === 0) calls.push({ name: word.toLowerCase(), args: [] })
		} else if (token === ")") depth = Math.max(0, depth - 1)
		else if (depth) calls.at(-1)!.args.push(argument)
		else word = token
	}
	return calls
}
