// Build a C or C++ release, or observe one example with a build that arrives with the request.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { buildLibrary, builtFolder } from "./buildCpp"
import { cppDiagnostic, cppErrors, missingCppName } from "./compilerDiagnostics"
import { CppGapError, toHeaderGap } from "./cppGaps"
import { findHeaders, findPlaces } from "./cppHeaders"
import { cppStandards } from "./cppStandards"

type CppRequest = { mode: string; packagePart?: string; expression?: string; member?: string }
type CppProgram = { lines: string[]; standard?: string; isLinked?: boolean }
const environment = { PATH: Bun.env.PATH, HOME: "/work", TMPDIR: "/work", LC_ALL: "C", TZ: "UTC" }

// Compile one program. Return its errors, or nothing if it compiles.
function compile({ lines, standard, isLinked = false }: CppProgram): string {
	writeFileSync("example.cpp", lines.join("\n") + "\n")
	const { exitCode, stderr } = Bun.spawnSync(
		[
			"g++",
			"-fdiagnostics-plain-output",
			...(standard ? ["-std=gnu++" + standard, ...newerStandards] : ["-w"]),
			...toHeaderFlags(),
			...(isLinked ? ["example.cpp", "-o", "example", ...libraries] : ["-fsyntax-only", "example.cpp"]),
		],
		{ env: environment, timeout: 200000, maxBuffer: 16 * 1024 * 1024, stdout: "ignore" },
	)
	if (exitCode !== 0 && exitCode !== 1) throw new CppGapError("limit")
	return exitCode ? stderr.toString() || "failed" : ""
}
// Refuse a feature of a newer standard, which GCC accepts with a warning.
const newerStandards = cppStandards.slice(1).map((standard) => "-Werror=c++" + standard + "-extensions")
// Tell GCC where the headers of the release are, and what the library defines for its users.
const toHeaderFlags = () => [
	...packageFlags.filter((flag) => /^-[ID]/.test(flag)),
	"-I" + includeFolder,
	"-I" + installedHeaders,
]

// Return the code and the macros that a program sees of some headers. Every condition is decided, and a macro that drops
// its text has dropped it.
function preprocess(headers: string[]): string {
	writeFileSync("example.cpp", toIncludes(headers).join("\n") + "\n")
	const { exitCode, stdout } = Bun.spawnSync(["g++", "-E", "-dD", "-w", ...toHeaderFlags(), "example.cpp"], {
		env: environment,
		timeout: 200000,
		maxBuffer: 256 * 1024 * 1024,
		stderr: "ignore",
	})
	if (exitCode !== 0) throw new CppGapError("limit")
	return stdout.toString()
}

// Use the flags that the library publishes for its users.
function readPackageFlags(): string[] {
	const folders = ["lib/pkgconfig", "lib64/pkgconfig", "share/pkgconfig"]
		.map((folder) => builtFolder + "/" + folder)
		.filter((folder) => existsSync(folder))
	const names = folders.flatMap((folder) => readdirSync(folder)).filter((file) => file.endsWith(".pc"))
	const readFlags = (packages: string[]) => {
		const { exitCode, stdout } = Bun.spawnSync(
			["pkg-config", "--static", "--cflags", "--libs", ...packages.map((file) => file.slice(0, -3))],
			{ env: { ...environment, PKG_CONFIG_PATH: folders.join(":") }, stderr: "ignore" },
		)
		return exitCode === 0 ? stdout.toString().trim().split(/\s+/) : undefined
	}
	// Ask for each file alone if one of them needs a library that is missing.
	const flags = names.length ? (readFlags(names) ?? names.flatMap((name) => readFlags([name]) ?? [])) : []
	return flags.filter((flag) => /^-(?:[ID].+|pthread)$/.test(flag) || isSystemLibrary(flag))
}
// Leave out a library that the image doesn't have. A shared library of the system brings what only its static form names.
function isSystemLibrary(flag: string) {
	const [, name] = flag.match(/^-l([\w.+-]+)$/) ?? []
	const findFile = (file: string) =>
		Bun.spawnSync(["g++", "-print-file-name=" + file], { env: environment })
			.stdout.toString()
			.trim()
	return !!name && ["lib" + name + ".so", "lib" + name + ".a"].some((file) => findFile(file) !== file)
}

// Link the static libraries of the release, or its shared ones if it has no others.
function findLibraries(): string[] {
	const findFiles = (pattern: string) =>
		Array.from(new Bun.Glob(pattern).scanSync({ cwd: builtFolder, absolute: true })).sort()
	const archives = findFiles("{lib*,sources}/**/*.a")
	const files = archives.length ? archives : findFiles("lib*/**/lib*.so*")
	const searchPaths = files.map((file) => "-Wl,-rpath," + file.slice(0, file.lastIndexOf("/")))
	const packageLibraries = packageFlags.filter((flag) => /^-[lp]/.test(flag))
	return ["-Wl,--start-group", ...files, "-Wl,--end-group", ...searchPaths, ...packageLibraries, "-lm", "-pthread"]
}

// Find the folder that holds a header. It belongs to the release, never to the image.
function findIncludeFolder(header: string): string {
	const folder = [
		builtFolder + "/include",
		...packageFlags.filter((flag) => flag.startsWith("-I")).map((flag) => flag.slice(2)),
		...["/include", "/single_include", "/src", ""].map((folder) => builtFolder + "/sources" + folder),
		// A release can install its headers into a folder whose name holds the version.
		...Array.from(
			new Bun.Glob("include/*").scanSync({ cwd: builtFolder, absolute: true, onlyFiles: false }),
		).sort(),
	].find((folder) => folder.startsWith(builtFolder + "/") && existsSync(folder + "/" + header))
	if (!folder) throw new CppGapError("noHeader")
	return folder
}

const toIncludes = (headers: string[]) => [
	'#include "/tools/printCppValue.h"',
	...headers.map((header) => "#include <" + header + ">"),
]
const toExample = (headers: string[], expression: string) => [
	...toIncludes(headers),
	"int main() { try { checker::print((",
	expression,
	")); } catch (...) { checker::printError(); } }",
]

function runExample(): string {
	const { exitCode, stdout } = Bun.spawnSync(["./example"], {
		env: environment,
		stdin: "ignore",
		stderr: "ignore",
		timeout: 20000,
		maxBuffer: 1024 * 1024,
	})
	const output = stdout.toString().trim()
	if (exitCode !== 0) throw Error("The example ended early")
	if (/^error:[A-Za-z_]\w*$/.test(output)) return output
	if (!output.startsWith("value:") || output.length > 512) throw Error("No value")
	const value: unknown = JSON.parse(output.slice(6))
	if (typeof value === "number" && Math.abs(value) > Number.MAX_SAFE_INTEGER) throw Error("Unsafe number")
	return "value:" + JSON.stringify(value)
}

function observeExample(header: string, expression: string): string {
	const errors = compile({ lines: toExample([header], expression), isLinked: true })
	if (!errors) {
		// An expression that compiles without the package says nothing about it.
		if (!compile({ lines: toExample([], expression) })) throw Error("Use the package")
		return runExample()
	}
	checkHeader(header)
	if (!cppErrors(errors).length && errors.includes("undefined reference to ")) throw new CppGapError("missingCode")
	const missingName = missingCppName(errors)
	if (missingName && isDeclared(missingName, header)) return "diagnostic:movedName"
	return cppDiagnostic(errors)
}

// Compile, link and run a program that only includes the header.
function checkHeader(header: string) {
	const errors = compile({ lines: toExample([header], "0"), isLinked: true })
	if (errors || runExample() !== "value:0") throw new CppGapError(toHeaderGap(errors))
}

// Look for a name in the whole release, because it can move to another header.
function isDeclared(name: string, header: string): boolean {
	if (hasName([header], name)) return true
	const lastName = name.split("::").at(-1)!
	const placesByHeader = findHeaders(lastName)
	const headerGroups = toCompiledGroups(header, [...placesByHeader.keys()])
	if (headerGroups.some((headers) => hasName(headers, name))) return true
	// Code that no program sees here can still declare the name, such as the code below an #ifdef.
	const seenPlaces = new Set(headerGroups.flatMap((headers) => findPlaces(preprocess(headers), lastName)))
	if ([...placesByHeader.values()].flat().some((place) => !seenPlaces.has(place)))
		throw new CppGapError("hiddenName")
	return false
}

// Include all headers at once if they compile together. Otherwise include each of them after the checked header or alone.
function toCompiledGroups(header: string, otherHeaders: string[]): string[][] {
	const isCompiled = (headers: string[]) => !compile({ lines: toIncludes(headers) })
	const allHeaders = [header, ...otherHeaders]
	if (isCompiled(allHeaders)) return [allHeaders]
	if (otherHeaders.length > 40) throw Error("Too many headers mention the name")
	return otherHeaders.map((file) => {
		const headers = [[header, file], [file]].find(isCompiled)
		if (!headers) throw new CppGapError(toHeaderGap(compile({ lines: toIncludes([file]) })))
		return headers
	})
}

// Check whether headers declare a name: a macro, a member of a namespace or a member of a class.
function hasName(headers: string[], name: string): boolean {
	const includes = toIncludes(headers)
	if (!name.includes("::") && !compile({ lines: [...includes, "#ifndef " + name, "#error", "#endif"] })) return true
	let errors = compile({ lines: [...includes, "namespace checked { using ::" + name + "; }"] })
	if (errors.includes("using-declaration for member at non-class scope")) {
		const parent = name.slice(0, name.lastIndexOf("::"))
		errors = compile({ lines: [...includes, "struct checked : ::" + parent + " { using ::" + name + "; };"] })
	}
	if (!errors) return true
	// A namespace and a member of a final class exist, although a program can't name them like this.
	const texts = cppErrors(errors)
	const isFound = (text: string) => /may not name namespace|^cannot derive from 'final' base/.test(text)
	if (texts.length && texts.every(isFound)) return true
	// A class that is declared without its members shows none of them.
	if (texts[0]?.startsWith("invalid use of incomplete type ")) return false
	// Accept only the message that the name itself or one of its parents is missing.
	const [, missingName] = texts[0]?.match(/^'(?:::)?([\w:]+)' has not been declared/) ?? []
	if (missingName !== name.split("::").at(-1) && !name.startsWith(missingName + "::"))
		throw Error("Unconfirmed name")
	return false
}

// Find the oldest standard that the header compiles with.
function observeMinimum(header: string): string {
	const standard = cppStandards.find((standard) => !compile({ lines: ["#include <" + header + ">"], standard }))
	if (!standard) throw new CppGapError(toHeaderGap(compile({ lines: ["#include <" + header + ">"] })))
	return "value:" + JSON.stringify(standard)
}

let packageFlags: string[] = []
let libraries: string[] = []
// Name the folder of the checked header, and the folder with all headers of the release.
let includeFolder = ""
let installedHeaders = ""
function observe({ mode, packagePart: header = "", expression = "", member = "" }: CppRequest): string {
	packageFlags = readPackageFlags()
	libraries = findLibraries()
	includeFolder = findIncludeFolder(header)
	installedHeaders = includeFolder.startsWith(builtFolder + "/include/") ? builtFolder + "/include" : includeFolder
	if (mode === "minimum") return observeMinimum(header)
	if (mode === "example") return observeExample(header, expression)
	checkHeader(header)
	return "value:" + isDeclared(member, header)
}

if (import.meta.main) {
	// Read one line with the request and after it the files of the build.
	const input = await Bun.stdin.bytes()
	const lineEnd = input.indexOf(10)
	const request: CppRequest = JSON.parse(new TextDecoder().decode(input.subarray(0, lineEnd)))
	try {
		if (request.mode === "build") {
			const gap = buildLibrary(await Bun.file("/proof/sources.json").json())
			if (gap) throw new CppGapError(gap)
			await Bun.write(Bun.stdout, '{"isBuilt":true}\n')
			const { exitCode } = Bun.spawnSync(["tar", "-c", "-C", builtFolder, "."], { stdout: "inherit" })
			process.exit(exitCode)
		}
		mkdirSync(builtFolder)
		const unpacked = Bun.spawnSync(["tar", "-x", "-C", builtFolder], { stdin: input.subarray(lineEnd + 1) })
		if (unpacked.exitCode !== 0) throw Error("Unavailable build")
		mkdirSync("/work/example")
		process.chdir("/work/example")
		console.log(JSON.stringify(observe(request)))
	} catch (error) {
		// Report every failed build. Nothing else about an example counts as a reason.
		if (!(error instanceof CppGapError) && request.mode !== "build") throw error
		console.log(JSON.stringify({ gap: error instanceof CppGapError ? error.gap : "failedBuild" }))
	}
}
