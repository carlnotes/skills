// Build a C or C++ library once, in a container without a network. Keep what it installs for its examples.
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, renameSync, writeFileSync } from "node:fs"
import { type CppGap, toCppGap } from "./cppGaps"
import type { CppSource } from "./fetchCppSources"

export const builtFolder = "/work/built"
const sourceFolder = "/work/sources/0"
const buildFolder = "/work/build"
const logFile = "/work/build.log"
// Include the fixed-width integers, which many releases use without a header of their own. C++98 has only the C header.
const integerTypesPath = "/work/fixed-width-integers.h"
const integerTypesHeader = `#if __cplusplus >= 201103L
#include <cstdint>
#else
#include <stdint.h>
#endif
`
// Turn warnings off, because an older release can make an error of each warning that GCC has learned since. Leave out
// manuals, which need Texinfo.
const compilerFlags = "-O1 -w"
const buildEnvironment = {
	PATH: "/opt/cmake/bin:" + Bun.env.PATH,
	HOME: "/work",
	TMPDIR: "/work",
	LC_ALL: "C",
	CFLAGS: compilerFlags,
	CXXFLAGS: compilerFlags + " -include " + integerTypesPath,
	MAKEINFO: "true",
}

// Start an empty log, so that it holds no error of a step that doesn't count.
const clearLog = () => writeFileSync(logFile, "")
// Run one step of a build. Write its output to a file, because a build can print more than a pipe takes.
function runBuildStep(command: string[], folder = sourceFolder) {
	const log = openSync(logFile, "a")
	const { exitCode } = Bun.spawnSync(command, {
		cwd: folder,
		env: buildEnvironment,
		stdin: "ignore",
		stdout: log,
		stderr: log,
	})
	closeSync(log)
	return exitCode === 0
}

// Name the folders of a library whose files no user gets.
export const unusedFolders =
	/(?:^|\/)(?:tests?|unit_?tests?|examples?|samples?|demos?|sandbox|bench(?:marks?)?|docs?|fuzz(?:ing)?)\//i
// Check whether all sources of a library are in such folders.
export function isHeaderOnly(paths: string[]) {
	return !paths.some((path) => /\.(?:c|cc|cpp|cxx|c\+\+|cppm|ixx|cu|mm?)$/i.test(path) && !unusedFolders.test(path))
}

export function buildLibrary(sources: CppSource[]): CppGap | undefined {
	mkdirSync("/work/sources")
	writeFileSync(integerTypesPath, integerTypesHeader)
	if (!runBuildStep(["cp", "-a", "/proof/sources/.", "/work/sources"], "/work")) return "limit"
	const hasFile = (path: string) => existsSync(sourceFolder + "/" + path)
	// Take the first kind of build file that the library has.
	const build = [
		{ isKnown: hasFile("CMakeLists.txt"), run: () => buildWithCmake(sources) },
		{ isKnown: hasFile("Configure"), run: buildWithPerl },
		{ isKnown: hasFile("configure") || hasFile("configure.ac"), run: buildWithConfigure },
		{ isKnown: ["GNUmakefile", "makefile", "Makefile"].some(hasFile), run: buildWithMake },
	].find(({ isKnown }) => isKnown)
	// Keep the files as they are if nothing needs a build, or if the library has no build file of these kinds.
	const paths = Array.from(new Bun.Glob("**/*").scanSync({ cwd: sourceFolder, dot: true }))
	if (!build || isHeaderOnly(paths)) keepSourceFolder()
	else if (!build.run()) return toCppGap(readFileSync(logFile, "utf8"))
	return existsSync(builtFolder) ? undefined : "noInstall"
}

function keepSourceFolder() {
	mkdirSync(builtFolder, { recursive: true })
	renameSync(sourceFolder, builtFolder + "/sources")
}

function buildWithCmake(sources: CppSource[]) {
	const settings: Record<string, string> = {
		CMAKE_INSTALL_PREFIX: builtFolder,
		CMAKE_INSTALL_LIBDIR: "lib",
		CMAKE_BUILD_TYPE: "Release",
		CMAKE_C_FLAGS_RELEASE: "-DNDEBUG",
		CMAKE_CXX_FLAGS_RELEASE: "-DNDEBUG",
		CMAKE_POLICY_VERSION_MINIMUM: "3.5",
		BUILD_SHARED_LIBS: "OFF",
		BUILD_TESTING: "OFF",
		FETCHCONTENT_FULLY_DISCONNECTED: "ON",
	}
	// Point each declared source at its folder, so that CMake downloads nothing.
	for (const { declaredAs, folder } of sources) {
		if (!declaredAs) continue
		settings["FETCHCONTENT_SOURCE_DIR_" + declaredAs.toUpperCase()] = "/work/sources/" + folder
		settings["CPM_" + declaredAs + "_SOURCE"] = "/work/sources/" + folder
	}
	// Ask CMake for a list of its targets.
	mkdirSync(buildFolder + "/.cmake/api/v1/query", { recursive: true })
	writeFileSync(buildFolder + "/.cmake/api/v1/query/codemodel-v2", "")
	const configure = (cacheEntries: Record<string, string>) => {
		const definitions = Object.entries(cacheEntries).map(([name, value]) => "-D" + name + "=" + value)
		clearLog()
		return runBuildStep(["cmake", "--no-warn-unused-cli", "-S", sourceFolder, "-B", buildFolder, ...definitions])
	}
	// Configure again without tests, examples and documents, which can need more than the library does.
	let isConfigured = configure(settings)
	const extraOptions = readExtraOptions()
	if (extraOptions.length) isConfigured = configure(Object.fromEntries(extraOptions.map((name) => [name, "OFF"])))
	if (!isConfigured) return false
	// Build only what the library installs. Build the rest too if an installed file needs it.
	const build = ["cmake", "--build", buildFolder, "--parallel", "2"]
	const install = ["cmake", "--install", buildFolder]
	const targets = readInstalledTargets()
	const isInstalled = (!targets.length || runBuildStep([...build, "--target", ...targets])) && runBuildStep(install)
	return isInstalled || (runBuildStep(build) && runBuildStep(install))
}

// List the options that are on and that add no part of the library. CMake keeps them even if it stops with an error. The
// first word of an option can be the name of the library, as in BENCHMARK_ENABLE_INSTALL.
const extraOption =
	/_(?:UNIT_?)?(?:TEST(?:S|ING)?|EXAMPLES?|SAMPLES?|DEMOS?|SANDBOX|BENCH(?:MARKS?)?|DOCS?|FUZZ(?:ING|ERS?)?)(?:_|$)/i
function readExtraOptions(): string[] {
	const cacheFile = buildFolder + "/CMakeCache.txt"
	const cache = existsSync(cacheFile) ? readFileSync(cacheFile, "utf8") : ""
	const enabledOptions = Array.from(cache.matchAll(/^(\w+):BOOL=(?:ON|TRUE|YES|1)$/gim), ([, option]) => option!)
	return enabledOptions.filter((option) => extraOption.test(option))
}

// List the targets that have an install rule, from the answer of CMake's file API.
function readInstalledTargets(): string[] {
	const folder = buildFolder + "/.cmake/api/v1/reply/"
	const readJson = (file: string) => JSON.parse(readFileSync(folder + file, "utf8"))
	// Take the newest answer, because each configuration can leave one.
	const index = Array.from(new Bun.Glob("index-*.json").scanSync({ cwd: folder }))
		.sort()
		.at(-1)!
	const { jsonFile } = readJson(index).reply["codemodel-v2"]
	const targets: { name: string; jsonFile: string }[] = readJson(jsonFile).configurations[0].targets
	return targets.filter((target) => readJson(target.jsonFile).install).map(({ name }) => name)
}

// Build a library whose Perl script is named Configure, such as OpenSSL.
function buildWithPerl() {
	return (
		runBuildStep([
			"perl",
			"Configure",
			"no-shared",
			"no-tests",
			"--prefix=" + builtFolder,
			"--libdir=lib",
			"CFLAGS=" + compilerFlags,
		]) &&
		runBuildStep(["make", "-j2", "build_libs"]) &&
		runBuildStep(["make", "install_dev"])
	)
}

function buildWithConfigure() {
	const script = sourceFolder + "/configure"
	// Go on if a tool of Autoconf fails after the script is written.
	if (!existsSync(script)) runBuildStep(["autoreconf", "-fi"])
	if (!existsSync(script)) return false
	clearLog()
	// A script that Autoconf didn't write can refuse a setting that it doesn't know.
	const settings = readFileSync(script, "utf8").includes("Generated by GNU Autoconf")
		? ["--disable-shared", "--enable-static"]
		: []
	return (
		runBuildStep(["bash", "./configure", "--prefix=" + builtFolder, ...settings]) &&
		runBuildStep(["make", "-j2"]) &&
		runBuildStep(["make", "install"])
	)
}

function buildWithMake() {
	const settings = ["PREFIX=" + builtFolder, "prefix=" + builtFolder]
	if (!runBuildStep(["make", "-j2", ...settings])) return false
	// A library that installs nothing is used from its own folder.
	if (!runBuildStep(["make", "install", ...settings])) keepSourceFolder()
	return true
}
