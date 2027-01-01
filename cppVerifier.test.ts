import { expect, test } from "bun:test"
import { mkdtempSync, readFileSync, readlinkSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { isNamedByBuild, readBuildSources, readCmakeCalls, readSubmodules } from "./cppBuildFiles"
import { cppReleases } from "./cppReleaseTags"
import {
	type CommitReader,
	planCppSources,
	toSafeLinks,
	toSubmoduleRepository,
	writeSources,
} from "./fetchCppSources"
import { fetchCommit, listCommitFiles, maxFileBytes, readCommitFiles, readGit } from "./gitReader"

const root = { name: "github.com/acme/kettle", revision: "a".repeat(40) }

// Give a commit its files. A link and a submodule name their target in place of a text.
type TestCommit = {
	files?: Record<string, string>
	links?: Record<string, string>
	submodules?: Record<string, string>
}
function toCommitReader({ files = {}, links = {}, submodules = {} }: TestCommit): CommitReader {
	const texts = { ...files, ...links }
	const toFiles = (kind: "file" | "link" | "submodule", entries: Record<string, string>) =>
		Object.entries(entries).map(([path, text]) => ({
			kind,
			path,
			id: kind === "submodule" ? text : path,
			size: kind === "submodule" ? 0 : text.length,
			isExecutable: false,
		}))
	return {
		files: [...toFiles("file", files), ...toFiles("link", links), ...toFiles("submodule", submodules)],
		read: (wantedFiles) => wantedFiles.map(({ path }) => Buffer.from(texts[path]!)),
	}
}

// Plan the sources of a release from commits and tags that a test writes down.
function planSources(commits: Record<string, TestCommit>, tags: Record<string, string> = {}) {
	return planCppSources({
		root,
		openCommit: ({ name, revision }) => {
			const commit = commits[name + "@" + revision[0]]
			return commit && toCommitReader(commit)
		},
		findTagCommit: (repository, tag) => tags[repository + " " + tag],
	})
}
const toModules = (modules: Record<string, string>) =>
	Object.entries(modules)
		.map(([path, url]) => '[submodule "' + path + '"]\n\tpath = ' + path + "\n\turl = " + url + "\n")
		.join("")

test("plan the submodules that a build file names, each at the commit of its parent's tree", () => {
	const sources = planSources({
		"github.com/acme/kettle@a": {
			files: {
				"CMakeLists.txt":
					"add_subdirectory(third_party/valve)\nset(PARTS third_party)\nadd_subdirectory(${PARTS}/lid)",
				".gitmodules": toModules({
					"third_party/valve": "../valve.git",
					"third_party/lid": "git@github.com:acme/lid.git",
					"third_party/corpus": "https://github.com/acme/corpus",
					"third_party/gone": "https://github.com/acme/gone",
				}),
			},
			submodules: {
				"third_party/valve": "b".repeat(40),
				"third_party/lid": "c".repeat(40),
				"third_party/corpus": "d".repeat(40),
			},
		},
		"github.com/acme/valve@b": {
			files: {
				Makefile: "include spring/rules.mk",
				".gitmodules": toModules({ spring: "git://github.com/acme/spring" }),
			},
			submodules: { spring: "e".repeat(40) },
		},
		"github.com/acme/lid@c": {},
		"github.com/acme/spring@e": {},
	})
	expect(sources.map(({ name, revision, folder }) => [name, revision[0], folder])).toEqual([
		["github.com/acme/kettle", "a", "0"],
		["github.com/acme/valve", "b", "0/third_party/valve"],
		["github.com/acme/lid", "c", "0/third_party/lid"],
		["github.com/acme/spring", "e", "0/third_party/valve/spring"],
	])
})

test("plan a declared source only with a literal repository on GitHub and a literal tag or commit", () => {
	const calls = `
# FetchContent_Declare(commented GIT_REPOSITORY https://github.com/acme/no GIT_TAG v1)
#[==[ FetchContent_Declare(long GIT_REPOSITORY https://github.com/acme/no GIT_TAG v1) ]] ]==]
FetchContent_Declare(valve # the newest one
  GIT_REPOSITORY https://github.com/acme/valve.git
  GIT_TAG v2.0.0)
fetchcontent_declare(lid URL "https://github.com/acme/lid/archive/refs/tags/1.2.zip")
FetchContent_Declare(pinned GIT_REPOSITORY https://github.com/acme/pinned GIT_TAG ${"d".repeat(40)})
CPMAddPackage("gh:acme/spring@3.1.0")
CPMAddPackage(NAME rim VERSION 4.0 GITHUB_REPOSITORY acme/rim)
FetchContent_Declare(VALVE GIT_REPOSITORY https://github.com/acme/other GIT_TAG v9)
FetchContent_Declare(computed GIT_REPOSITORY https://github.com/acme/no GIT_TAG \${TAG})
FetchContent_Declare(\${NAME} GIT_REPOSITORY https://github.com/acme/no GIT_TAG v1)
FetchContent_Declare(branch GIT_REPOSITORY https://github.com/acme/no GIT_TAG main)
FetchContent_Declare(elsewhere GIT_REPOSITORY https://gitlab.com/acme/no GIT_TAG v1)
message([=[ FetchContent_Declare(text GIT_REPOSITORY https://github.com/acme/no GIT_TAG v1) ]=])
`
	const commits = { "github.com/acme/kettle@a": { files: { "cmake/parts.cmake": calls } } }
	const others = Object.fromEntries(
		["valve@b", "lid@c", "pinned@d", "spring@e", "rim@f"].map((commit) => ["github.com/acme/" + commit, {}]),
	)
	const tags = {
		"github.com/acme/valve v2.0.0": "b".repeat(40),
		"github.com/acme/lid 1.2": "c".repeat(40),
		"github.com/acme/spring v3.1.0": "e".repeat(40),
		"github.com/acme/rim v4.0": "f".repeat(40),
	}
	const sources = planSources({ ...commits, ...others }, tags)
	expect(
		sources.slice(1).map(({ name, revision, folder, declaredAs }) => [declaredAs, name, revision[0], folder]),
	).toEqual([
		["valve", "github.com/acme/valve", "b", "1"],
		["lid", "github.com/acme/lid", "c", "2"],
		["pinned", "github.com/acme/pinned", "d", "3"],
		["spring", "github.com/acme/spring", "e", "4"],
		["rim", "github.com/acme/rim", "f", "5"],
	])
	// A source that GitHub doesn't return is left out, and the release itself is required.
	expect(planSources(commits, tags)).toHaveLength(1)
	expect(() => planSources({})).toThrow("Unavailable release")
})

test("stop at each limit of a release", () => {
	const toDeclarations = (count: number) =>
		Array.from(
			{ length: count },
			(_, index) => "CPMAddPackage(NAME part" + index + " GIT_TAG v1 GITHUB_REPOSITORY acme/part)",
		).join("\n")
	const plan = (commit: TestCommit) =>
		planSources(
			{ "github.com/acme/kettle@a": commit, "github.com/acme/part@b": {} },
			{ "github.com/acme/part v1": "b".repeat(40) },
		)
	expect(plan({ files: { "CMakeLists.txt": toDeclarations(31) } })).toHaveLength(32)
	expect(() => plan({ files: { "CMakeLists.txt": toDeclarations(32) } })).toThrow("Too many sources")
	// Three levels below the release are read for more sources, and nothing below them.
	const chain = Object.fromEntries(
		["a", "b", "c", "d"].map((letter, index) => [
			(index ? "github.com/acme/part@" : "github.com/acme/kettle@") + letter,
			{
				files: {
					"CMakeLists.txt": "CPMAddPackage(NAME p" + index + " GIT_TAG v" + index + " GITHUB_REPOSITORY acme/part)",
				},
			},
		]),
	)
	const chainTags = Object.fromEntries(
		["b", "c", "d", "e"].map((letter, index) => ["github.com/acme/part v" + index, letter.repeat(40)]),
	)
	expect(planSources(chain, chainTags).map(({ revision }) => revision[0])).toEqual(["a", "b", "c", "d"])
	// Count the bytes of every source together.
	const sizedPlan = (sizes: number[]) =>
		planCppSources({
			root,
			openCommit: () => ({
				files: sizes.map((size, index) => ({ kind: "file", path: "f" + index, id: "", size, isExecutable: false })),
				read: () => [],
			}),
			findTagCommit: () => undefined,
		})
	expect(sizedPlan(Array(8).fill(maxFileBytes))).toHaveLength(1)
	expect(() => sizedPlan([...Array(8).fill(maxFileBytes), 1])).toThrow("Source size")
	expect(() => sizedPlan([maxFileBytes + 1])).toThrow("Source size")
})

test("refuse a submodule on this computer and leave out one from another host", () => {
	const parent = "github.com/acme/kettle"
	expect(toSubmoduleRepository("../valve", parent)).toBe("github.com/acme/valve")
	expect(toSubmoduleRepository("../../other/valve.git", parent)).toBe("github.com/other/valve")
	expect(toSubmoduleRepository("https://gitlab.com/acme/valve", parent)).toBeUndefined()
	expect(toSubmoduleRepository("https://token@github.com/acme/valve", parent)).toBeUndefined()
	for (const local of ["/etc/passwd", "file:///etc/passwd", "ext::sh -c id", "--upload-pack=id", "valve"])
		expect(() => toSubmoduleRepository(local, parent)).toThrow("Local submodule address")
})

test("write a link only if it ends at a file or folder of its own commit", () => {
	const files = { "include/kettle.h": "", "src/kettle.c": "" }
	const toLinks = (links: Record<string, string>) => [...toSafeLinks(toCommitReader({ files, links })).keys()]
	expect(toLinks({ "kettle.h": "include/kettle.h", "src/include": "../include" })).toEqual([
		"kettle.h",
		"src/include",
	])
	// A link to nothing and a link through another link are left out.
	expect(toLinks({ "kettle.h": "include/lid.h", chain: "kettle.h", first: "src/", "src/up": ".." })).toEqual([
		"first",
	])
	for (const target of ["/etc/passwd", "../outside", "include/../../outside", "src\\kettle.c", "a\nb"])
		expect(() => toLinks({ link: target })).toThrow()
	// A file below a link would be written outside the folder.
	expect(() => toLinks({ include: "src" })).toThrow("Unsafe package tree")
	expect(() => toSafeLinks(toCommitReader({ files: { a: "", "a/b": "" } }))).toThrow("Unsafe package tree")
})

test("write a folder that holds nothing but links", () => {
	const folder = mkdtempSync(join(tmpdir(), "cpp-sources-"))
	const commit = toCommitReader({
		files: { "src/kettle.h": "int boil();" },
		links: { "include/kettle/kettle.h": "../../src/kettle.h" },
	})
	const part = toCommitReader({ links: { "deep/lid.h": "../lid.h" }, files: { "lid.h": "int close();" } })
	writeSources(folder, [
		{ folder: "0", commit },
		{ folder: "0/parts/lid", commit: part },
	])
	expect(readFileSync(join(folder, "0/include/kettle/kettle.h"), "utf8")).toBe("int boil();")
	expect(readFileSync(join(folder, "0/parts/lid/deep/lid.h"), "utf8")).toBe("int close();")
	expect(readlinkSync(join(folder, "0/include/kettle/kettle.h"))).toBe("../../src/kettle.h")
	// An unsafe link of a later source stops the release before its first file.
	const unsafe = { folder: "1", commit: toCommitReader({ links: { lid: "../../outside" } }) }
	const emptyFolder = mkdtempSync(join(tmpdir(), "cpp-sources-"))
	expect(() => writeSources(emptyFolder, [{ folder: "0", commit }, unsafe])).toThrow("A link leaves its folder")
	expect(Array.from(new Bun.Glob("**/*").scanSync({ cwd: emptyFolder }))).toEqual([])
})

// Write a tree object by hand, because Git itself refuses to write a hostile one.
function writeTree(folder: string, entries: { mode: string; path: string; id: string }[]) {
	const bytes = entries.flatMap(({ mode, path, id }) => [
		Buffer.from(mode + " " + path + "\0"),
		Buffer.from(id, "hex"),
	])
	return writeObject(folder, "tree", Buffer.concat(bytes))
}
function writeObject(folder: string, kind: "blob" | "tree", content: Buffer) {
	const result = Bun.spawnSync(["git", "hash-object", "-t", kind, "-w", "--stdin", "--literally"], {
		cwd: folder,
		stdin: content,
	})
	return result.stdout.toString().trim()
}

test("read the files of a commit without a filter, and refuse hostile paths", () => {
	const folder = mkdtempSync(join(tmpdir(), "git-reader-"))
	readGit(["init", "--bare", "--template=", folder])
	const content = Buffer.from("a\r\nb\0$Id$\n")
	const file = writeObject(folder, "blob", content)
	const attributes = writeObject(folder, "blob", Buffer.from("* text ident filter=evil\n"))
	const tree = writeTree(folder, [
		{ mode: "100644", path: ".gitattributes", id: attributes },
		{ mode: "100755", path: "configure", id: file },
		{ mode: "120000", path: "link", id: file },
		{ mode: "40000", path: "src", id: writeTree(folder, [{ mode: "100644", path: "naïve file.c", id: file }]) },
		{ mode: "160000", path: "valve", id: "b".repeat(40) },
	])
	const files = listCommitFiles(tree, folder)
	expect(files.map(({ kind, path, size, isExecutable }) => [kind, path, size, isExecutable])).toEqual([
		["file", ".gitattributes", 25, false],
		["file", "configure", 10, true],
		["link", "link", 10, false],
		["file", "src/naïve file.c", 10, false],
		["submodule", "valve", 0, false],
	])
	expect(files.at(-1)!.id).toBe("b".repeat(40))
	expect(readCommitFiles(files.slice(1, 4), folder)).toEqual([content, content, content])
	expect(readCommitFiles([], folder)).toEqual([])
	// An object of another size is not the listed one.
	expect(() => readCommitFiles([{ ...files[1]!, size: 9 }], folder)).toThrow("Unexpected Git object")
	for (const path of ["..", ".", ".git", ".GIT", "a\\b", "a\nb"]) {
		const hostileTree = writeTree(folder, [{ mode: "100644", path, id: file }])
		expect(() => listCommitFiles(hostileTree, folder)).toThrow("Unsafe package tree")
		const parentTree = writeTree(folder, [
			{ mode: "40000", path, id: writeTree(folder, [{ mode: "100644", path: "a", id: file }]) },
		])
		expect(() => listCommitFiles(parentTree, folder)).toThrow("Unsafe package tree")
	}
})

test("name a repository only by its canonical address", () => {
	const folder = mkdtempSync(join(tmpdir(), "git-reader-"))
	for (const name of [
		"",
		"acme/kettle",
		"github.com/acme/kettle.git",
		"github.com/Acme/kettle",
		"--upload-pack=id",
		"/tmp",
	])
		expect(() => fetchCommit({ name, revision: root.revision }, folder)).toThrow("Invalid public repository")
})

test("read the releases of a library from its tags", () => {
	const toTagLines = (tags: Record<string, string>) =>
		Object.entries(tags)
			.map(([tag, letter]) => letter.repeat(40) + "\trefs/tags/" + tag)
			.join("\n")
	const readReleases = (tags: Record<string, string>, name = "github.com/acme/kettle") =>
		Object.fromEntries(
			[...cppReleases(toTagLines(tags), name)].map(([version, { revision }]) => [version, revision[0]]),
		)
	// An annotated tag has a second line with its commit.
	expect(readReleases({ "v1.2.0": "a", "v1.2.0^{}": "b", "kettle-1_3_0": "c", "1.3.0": "c" })).toEqual({
		"1.2.0": "b",
		"1.3.0": "c",
	})
	expect(
		readReleases(
			{ "openssl-4.0.0": "a", "openssl-4.0.0-beta1": "b", "OpenSSL-fips-2_0_16": "c" },
			"github.com/openssl/openssl",
		),
	).toEqual({ "4.0.0": "a" })
	// A version with two commits, a branch name, a date and a single number are no releases.
	expect(readReleases({ "v1.0.0": "a", "1.0.0": "b", main: "c", "2024-07-02": "d", v7: "e" })).toEqual({})
	// Two libraries with texts of their own leave no plain release.
	expect(readReleases({ "c-1.0.0": "a", "cpp-1.0.0": "b" })).toEqual({})
	expect(readReleases({ "stable-c-1.0.0": "a", "stable-c-1.1.0": "b" })).toEqual({ "1.0.0": "a", "1.1.0": "b" })
	// A date ends in its year too.
	expect(readReleases({ "01-12-2020": "a", "KETTLE-12-30-2021": "b", "KETTLE-2.4.6": "c" })).toEqual({
		"2.4.6": "c",
	})
})

test("follow a library that changed the text before its versions", () => {
	const newestRelease = (tags: string[]) => {
		const tagLines = tags.map((tag) => "a".repeat(40) + "\trefs/tags/" + tag).join("\n")
		return [...cppReleases(tagLines, "github.com/acme/kettle").values()].at(-1)?.tag
	}
	// FFmpeg writes n9.1, and its oldest tags are v0.6.3.
	expect(newestRelease(["v0.5", "v0.6.3", "n0.6.3", "n8.0", "n9.1"])).toBe("n9.1")
	// The old text of libxml2 has more tags and older versions.
	expect(newestRelease(["LIBXML2.6.1", "LIBXML2.6.2", "LIBXML2.7.3", "v2.14.1", "v2.15.4"])).toBe("v2.15.4")
	// Lerc also holds a runtime with higher numbers, which has less than half of the tags.
	expect(newestRelease(["js_v4.3.2", "runtimecore_100.8.0.1", "runtimecore_100.8.0.2", "v4.2.0", "v4.3.1"])).toBe(
		"v4.3.1",
	)
})

test("read hostile build files in linear time", () => {
	const started = performance.now()
	for (const text of [
		'"' + '\\"'.repeat(500_000),
		"[[".repeat(500_000),
		"a(".repeat(500_000),
		"#[=".repeat(300_000),
		" ".repeat(1_000_000),
	]) {
		readCmakeCalls(text)
		readBuildSources(text)
		readSubmodules(text)
		isNamedByBuild("third_party/a", [text])
	}
	readSubmodules("[submodule]\npath =" + " ".repeat(1_000_000) + "\n")
	readSubmodules("[submodule]\npath = a" + " ".repeat(1_000_000) + '"b')
	expect(performance.now() - started).toBeLessThan(5_000)
})

test("start Git and no other program while the sources are fetched", async () => {
	const files = ["fetchCppSources.ts"]
	const startingLines: string[] = []
	for (const file of files) {
		const text = await Bun.file(file).text()
		for (const [, imported] of text.matchAll(/from "\.\/(\w+)"/g)) {
			if (!files.includes(imported + ".ts")) files.push(imported + ".ts")
		}
		expect(text).not.toMatch(/child_process|\bimport\(|\brequire\(|\beval\(|\bFunction\(|\bWorker\(|\bfetch\(/)
		startingLines.push(...text.split("\n").filter((line) => /spawn|(?<!\.)\bexec\w*\(|\bfork\(|\$`/.test(line)))
	}
	expect(files.sort()).toEqual([
		"cppBuildFiles.ts",
		"cppReleaseTags.ts",
		"fetchCppSources.ts",
		"gitReader.ts",
		"packageRepository.ts",
	])
	expect(startingLines).toEqual(["\tconst result = Bun.spawnSync("])
	expect(await Bun.file("gitReader.ts").text()).toContain('Bun.spawnSync(\n\t\t[\n\t\t\t"git",\n')
})
