import { expect, test } from "bun:test"
import { chmodSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { isHeaderOnly } from "./buildCpp"
import { cppDiagnostic, missingCppName } from "./compilerDiagnostics"
import { validateCppExpression } from "./cppExpression"
import { CppGapError, toCppGap } from "./cppGaps"
import { findPlaces, isPublicHeader, withoutComments } from "./cppHeaders"
import { matchesCppStandard } from "./cppStandards"
import { languageDockerfile } from "./languageImages"
import { toControlEntry } from "./languageProofControls"
import { type SkillCheck, skillPackageKey, toSkillSlug } from "./packageSkills"
import { verifiedSkillEntry } from "./renderSkillFiles"
import { renderSkillPublication } from "./renderSkillPublication"
import { toCheckImage, toImageKey } from "./runSkillCheck"
import { parseSkillFiles, toReportedResults } from "./verifySkillTree"

const name = "github.com/acme/kettle"
const source = "https://github.com/acme/kettle/releases/tag/v2.0.0"
// Claim a change of a made-up library at its release 2.0.0.
const toEntry = (check: SkillCheck, api?: string) =>
	toControlEntry({ registry: "cpp", name, version: "2.0.0", id: "one", source, check, api })
const example: SkillCheck = {
	mode: "example",
	packagePart: "kettle/kettle.h",
	bad: "kettle::boil(2)",
	good: "kettle::warm(2)",
	before: "value:4",
	after: "value:8",
	corrected: "value:4",
}

test("give each repository one identity and one folder", () => {
	const key = (name: string) => skillPackageKey({ registry: "cpp", name })
	const slug = (name: string) => toSkillSlug(key(name))
	expect(key("FmtLib/fmt")).toBe("cpp:github.com/fmtlib/fmt")
	expect(key("https://github.com/fmtlib/fmt.git")).toBe(key("fmtlib/fmt"))
	expect(slug("fmtlib/fmt")).toBe("cpp-fmt")
	expect(slug("fmtfork/fmt")).toBe("cpp-fmtfork-fmt")
	// An owner with the name of its repository is left out, except where that folder belongs to a well-known package.
	expect(slug("openssl/openssl")).toBe("cpp-openssl")
	expect(slug("fmt/fmt")).toBe("cpp-fmt-fmt")
	expect(slug("nlohmann/json")).toBe("cpp-nlohmann-json")
	expect(slug("owner/" + "z".repeat(90))).toMatch(/^cpp-owner-z+-[a-z0-9]+$/)
	expect(slug("owner/" + "z".repeat(90)).length).toBeLessThanOrEqual(64)
	// A Swift package and a C++ library can share a repository.
	const swift = skillPackageKey({ registry: "swift", name: "apple/swift-crypto" })
	expect(swift).not.toBe(key("apple/swift-crypto"))
	expect(toSkillSlug(swift)).toBe("swift-apple-swift-crypto")
})

test("accept one C++ expression, and refuse one that reaches out of its package", () => {
	for (const expression of [
		'fmt::format("{:>5}", 42)',
		'nlohmann::json::parse("{\\"a\\": [1, 2]}").at("a").size()',
		"[] { kettle::Pot pot{3}; pot.cups += 2; return pot.cups; }()",
		"static_cast<int>(kettle::Color::red) + sizeof(kettle::Pot)",
		"EVP_MD_get_size(EVP_sha256())",
		"kettle::File{}.open()",
		"kettle::file->read()",
		'fmt::sprintf("%d", 4)',
		"kettle::Queue<int>::size(1)",
		'kettle :: sprintf("%d", 4)',
		"kettle::pot->Base::open()",
		"kettle::pot->time()",
		"[]() -> kettle::Pot { return {3}; }().cups",
		"kettle::print(kettle::Pot{3}) + kettle::wofstream_count",
		"[] { using namespace kettle::literals; return kettle::fill(3_cups); }()",
		"std::chrono::seconds(3).count() == kettle::wait",
		"kettle::is_even('\\'') ? 1 : 0",
		"kettle::time_zone()",
	])
		expect(validateCppExpression(expression)).toBeString()
	for (const expression of [
		'system("id")',
		'::system("id")',
		'std::system("id")',
		'1 >system("id")',
		"kettle::run(&system)",
		"std :: getenv(kettle::name)",
		'1 > ::system("id")',
		'kettle::x >> ::system("id")',
		'1>::std::system("id")',
		'kettle::x-->system("id")',
		'kettle::limit<1>::system("id")',
		'kettle::x or::system("id")',
		'[] { return ::system("id"); }()',
		"std ::chrono ::system_clock::now().time_since_epoch().count()",
		'[] { namespace other = std; return other::system("id"); }()',
		'[] { namespace other=std; return other::system("id"); }()',
		'[]() -> std::ofstream { return {}; }().open("x")',
		'[] { using namespace std; return []() -> ofstream { return {}; }(); }().open("x")',
		'[] { typedef ::std::ofstream File; return File("x").good(); }()',
		'[] { thread_local ::std::ofstream file("x"); return file.good(); }()',
		'[] { struct File : public ::std::ofstream {}; File file; file.open("x"); return file.good(); }()',
		'std::basic_ofstream<char>("x").good()',
		'std::wofstream("x").good()',
		"(std::wcout << 1).good()",
		'dprintf(1, "x")',
		'std::print("x")',
		'fopen64("x", "w") == nullptr',
		'fputs_unlocked("x", stdout)',
		"wordexp(kettle::text, nullptr, 0)",
		"::openat(0, kettle::path, 0)",
		"symlink(kettle::path, kettle::path)",
		"ptrace(kettle::request, 1, nullptr, nullptr)",
		'std::ofstream("x").good()',
		"std::filesystem::exists(kettle::path)",
		"std::chrono::system_clock::now().time_since_epoch().count()",
		"std::this_thread::get_id() == kettle::id",
		"time(nullptr) + kettle::x",
		"[] { while (true) kettle::x(); return 1; }()",
		'[] { extern "C" int f(); return f(); }()',
		'asm("nop")',
		'kettle::parse(R"(\\)" + system("id") + "(\\)")',
		'kettle::parse(R"(a)")',
		"kettle::x /* hidden */",
		"kettle::x // hidden",
		"#include <kettle.h>",
		"%:define x",
		"kettle::x + __builtin_popcount(3)",
		"kettle::price(1'000)",
		'kettle::parse("\\x41")',
		"kettle::x\n+ 1",
		"kettle::name(“a”)",
	])
		expect(() => validateCppExpression(expression), expression).toThrow()
	// No bracket may close the parentheses that the checker writes around an expression.
	for (const bad of ["kettle::x)); kettle::y((1", "kettle::x[1)", "[] { return kettle::x; ", "kettle::x(')', '('"])
		expect(() => toEntry({ ...example, bad }, "kettle"), bad).toThrow()
})

test("name the first error that GCC reports about an example", async () => {
	const messages = (await Bun.file("gccMessages.txt").text()).split(/^==== /m).slice(1)
	const diagnostics = messages.map((message) => {
		const [expression, ...lines] = message.split("\n")
		try {
			return [expression, cppDiagnostic(lines.join("\n")), missingCppName(lines.join("\n"))]
		} catch {
			return [expression, "refused", undefined]
		}
	})
	expect(diagnostics).toEqual([
		["kettle::absent(1)", "diagnostic:missingName", "kettle::absent"],
		["kettle::Pot().absent", "diagnostic:missingName", undefined],
		["absent(1)", "diagnostic:missingName", "absent"],
		["kettle::absent::name()", "diagnostic:missingName", "kettle::absent"],
		["kettle::price(1)", "diagnostic:argumentCount", undefined],
		["kettle::price(1, 2, 3)", "diagnostic:argumentCount", undefined],
		['kettle::price("a", 2)', "diagnostic:argumentType", undefined],
		["kettle::mix(1L)", "diagnostic:ambiguousCall", undefined],
		['kettle::weigh("a")', "diagnostic:staticAssertion", undefined],
		['kettle::only("a")', "diagnostic:noMatchingFunction", undefined],
		['kettle::narrow("a")', "diagnostic:noMatchingFunction", undefined],
		["kettle::check(9)", "diagnostic:notConstant", undefined],
		["kettle::Pot().secret", "diagnostic:inaccessibleMember", undefined],
		[
			"[] { kettle::Sealed one; kettle::Sealed two = one; return two.lid; }()",
			"diagnostic:deletedFunction",
			undefined,
		],
		// Refuse a call without a value, a broken expression, a value that has no text and a missing definition.
		["kettle::stop()", "refused", undefined],
		["kettle::price(1, 2", "refused", undefined],
		["kettle::Pot()", "refused", undefined],
		["[] { kettle::Absent pot; return 1; }()", "diagnostic:missingName", "kettle::Absent"],
		["kettle::unlinked(1)", "refused", undefined],
	])
})

test("name the reason of a build that can't work here", () => {
	const reasons: [string, string][] = [
		["dd: error writing '/work/fill': No space left on device", "limit"],
		["g++: internal compiler error: Killed (program cc1plus)", "limit"],
		["fatal: unable to access 'https://github.com/acme/pot/': Could not resolve host: github.com", "network"],
		[
			"CMake Error at FetchContent.cmake:1 (message):\n  FETCHCONTENT_FULLY_DISCONNECTED is set to\n  true, which requires the source directory",
			"network",
		],
		[
			"CMake Error at CMakeCUDAFindToolkit.cmake:104 (message):\n  Failed to find nvcc.\n\n  Compiler requires the CUDA toolkit.",
			"graphicsProcessor",
		],
		["/work/w.c:1:10: fatal error: windows.h: No such file or directory", "windows"],
		["CMake Error at CMakeLists.txt:4 (message):\n  This library supports only Windows.", "windows"],
		["/bin/sh: 1: xcrun: not found\ngmake: *** [all] Error 127", "xcode"],
		[
			'CMake Error at CMakeLists.txt:3 (find_package):\n  Could not\n  find a package configuration file provided by "Kettlebell"',
			"library",
		],
		["CMake Error (message):\n  The following required packages were not found:\n\n   - kettlebell>=2", "library"],
		["/work/u.c:1:10: fatal error: uv.h: No such file or directory", "library"],
		["/usr/bin/ld: cannot find -lkettlebell: No such file or directory", "library"],
		["configure: error: kettlebell library not found", "library"],
		["CMake Error at src/CMakeLists.txt:76 (message):\n  Failed to find kettlebell-scanner", "library"],
		["CMake Error: generator failed\nModuleNotFoundError: No module named 'kettlebell'", "library"],
		["autoreconf: error: autoheader failed\nautoheader: warning: missing template: POT", "failedBuild"],
		["/work/bad.c:1:9: error: expected expression before ';' token", "failedBuild"],
	]
	for (const [log, reason] of reasons) expect<string>(toCppGap(log), log).toBe(reason)
	// A library that a build works without is no reason.
	const optional = "-- Could NOT find OpenCL (missing: OpenCL_LIBRARY)\n".repeat(300)
	expect(toCppGap(optional + "a.c:1:9: error: expected expression before ';' token\n" + ".".repeat(2000))).toBe(
		"failedBuild",
	)
	const later = ".".repeat(9000) + "\nCould NOT find OpenCL\n" + ".".repeat(2000)
	expect(toCppGap("a.c:1:9: error: expected expression before ';' token\n" + later)).toBe("failedBuild")
	// A hostile log is read in linear time.
	const started = performance.now()
	for (const log of [
		"only ".repeat(200_000),
		"library ".repeat(200_000),
		"error: ".repeat(200_000),
		" ".repeat(1e6),
	])
		toCppGap(log)
	expect(performance.now() - started).toBeLessThan(1000)
})

test("see whether a library has sources of its own", () => {
	expect(isHeaderOnly(["include/kettle.hpp", "test/kettle_test.cc", "examples/a.cpp", "docs/b.c"])).toBeTrue()
	expect(isHeaderOnly(["include/kettle.hpp", "src/kettle.cc"])).toBeFalse()
	expect(isHeaderOnly(["kettle.h", "kettle.c"])).toBeFalse()
	expect(isHeaderOnly(["modules/kettle.cppm"])).toBeFalse()
})

test("leave out the headers of tests, except in a folder that is for users", () => {
	for (const path of [
		"include/kettle/test/probe.h",
		"include/benchmark/benchmark.h",
		"lib/kettle/include/config.h",
		"sources/include/kettle/examples/one.hpp",
		"sources/single_include/kettle/json.hpp",
		"sources/kettle.h",
		"include/kettle/boil.tcc",
		"sources/Kettle/Dense",
	])
		expect(isPublicHeader(path), path).toBeTrue()
	for (const path of [
		"sources/test/probe.h",
		"sources/benchmark/include/load.h",
		"sources/src/docs/a.hpp",
		"lib/libkettle.a",
		"sources/kettle.cc",
	])
		expect(isPublicHeader(path), path).toBeFalse()
})

test("find the places where code can declare a name, and the ones that a program sees", () => {
	const header = withoutComments(
		[
			'# 1 "/kettle.h"',
			"#pragma once",
			"/* boil was removed,",
			"   and boil is gone */",
			"#ifdef KETTLE_OLD_NAMES",
			"int boil(); // boil",
			"#endif",
			"#define KETTLE_TWICE(cups) \\",
			"  boil(cups) + boil(cups)",
			'#include "boil.h"',
			"KETTLE_OLD(int boil(int cups);)",
			"int limit = 1'000; // boil",
			"int parboil(); int boiling; int cups = water. boil + pot::boil + pan->boil();",
			"using pot::boil;",
			"struct \\",
			"  boil;",
		].join("\n"),
	)
	expect(findPlaces(header, "boil")).toEqual([5, 7, 10, 13, 15].map((line) => "/kettle.h:" + line))
	// This is what the preprocessor of GCC writes. It leaves out the line behind the condition, and the macro KETTLE_OLD
	// drops its text.
	const seenText = [
		'# 0 "<command-line>"',
		"#define boil 1",
		'# 1 "/kettle.h" 1',
		"",
		"",
		"",
		"",
		"",
		"",
		"#define KETTLE_TWICE(cups) boil(cups) + boil(cups)",
		"",
		'# 1 "/boil.h" 1',
		"int boil_over();",
		'# 10 "/kettle.h" 2',
		"",
		"int limit = 1'000;",
		"int parboil(); int boiling; int cups = water. boil + pot::boil + pan->boil();",
		"using pot::boil;",
		"struct",
		"  boil;",
	].join("\n")
	expect(findPlaces(seenText, "boil")).toEqual(["<command-line>:0", "/kettle.h:7", "/kettle.h:13", "/kettle.h:15"])
})

test("remove comments and nothing else, in linear time", () => {
	expect(withoutComments('a /* b\n"c" */ d // e \\\nf\ng "/* h */" \'"\' /* i')).toBe(
		'a  \n  d  \n \ng "/* h */" \'"\'  ',
	)
	const started = performance.now()
	for (const text of [
		'"' + '\\"'.repeat(500_000),
		"/*".repeat(500_000),
		"'".repeat(1_000_000),
		"1'".repeat(500_000),
		" ".repeat(1_000_000),
		"#" + " ".repeat(1_000_000),
		"boil ".repeat(200_000),
		"\\".repeat(1_000_000),
	]) {
		withoutComments(text)
		findPlaces(text, "boil")
	}
	expect(performance.now() - started).toBeLessThan(5_000)
})

test("rank C++98 below C++11, and name the header that needs a standard", () => {
	expect(matchesCppStandard("98", "11", true)).toBeTrue()
	expect(matchesCppStandard("11", "98", true)).toBeFalse()
	expect(matchesCppStandard("17", "20", true)).toBeTrue()
	expect(matchesCppStandard("17", "17", true)).toBeFalse()
	expect(matchesCppStandard("17", "17", false)).toBeTrue()
	expect(matchesCppStandard("20", "17", false)).toBeFalse()
	const entry = toEntry({ mode: "minimum", packagePart: "kettle/kettle.h", minimum: "17" })
	expect(entry.why).toBe("The header kettle/kettle.h requires C++17.")
	expect(() => verifiedSkillEntry({ ...entry, why: "The package requires C++17." })).toThrow()
	for (const minimum of ["03", "3", "201703", "17.0"])
		expect(() => toEntry({ mode: "minimum", packagePart: "kettle/kettle.h", minimum })).toThrow()
})

test("require a header for each check and the observed facts in each text", () => {
	const removed = { mode: "removed", packagePart: "kettle/kettle.h", member: "kettle::Pot::pour" } as const
	expect(toEntry(removed).why).toBe("kettle::Pot::pour was removed.")
	for (const packagePart of [
		undefined,
		"",
		"/etc/passwd",
		"../kettle.h",
		"kettle//a.h",
		"a b.h",
		'"a.h"',
		"-a/../b",
	])
		expect(() => toEntry({ ...removed, packagePart }), String(packagePart)).toThrow()
	for (const packagePart of ["Eigen/Dense", "boost/asio.hpp", "c++/zstd.h", "stb_image.h"])
		expect(toEntry({ ...removed, packagePart }).registry).toBe("cpp")
	for (const member of ["kettle.pour", "::kettle::pour", "kettle::", "kettle::~Pot", "http::get"])
		expect(() => toEntry({ ...removed, member }), member).toThrow()
	// Only the observed exception may be named. A name of the code isn't an exception.
	const failing = { ...example, after: "error:empty_error" }
	const entry = toEntry(failing, "kettle::boil")
	const why = (text: string) => verifiedSkillEntry({ ...entry, why: text }).why
	expect(why("kettle::boil throws empty_error for 2 cups.")).toContain("empty_error")
	expect(() => why("kettle::boil throws std::out_of_range for 2 cups.")).toThrow()
	expect(() => why("kettle::boil throws lid_error for 2 cups.")).toThrow()
	// A part of a longer name is another name.
	const usesName = (name: string) => ({ ...failing, bad: "kettle::boil(kettle::" + name + "(2))" })
	const whyUses = (name: string) =>
		verifiedSkillEntry({ ...entry, check: usesName(name), why: "It takes lid_error." })
	expect(whyUses("lid_error").why).toBe("It takes lid_error.")
	expect(() => whyUses("lid_error_code")).toThrow("Unobserved exception")
	// The text can name the checked header and no other file.
	expect(why("kettle::boil of kettle/kettle.h doubles its result.")).toContain("kettle.h")
	expect(() => why("kettle::boil moved to kettle/extra.h.")).toThrow()
	// A minimum of another language takes no part.
	const other = toControlEntry({
		registry: "pypi",
		name: "kettle",
		version: "2.0.0",
		id: "one",
		source,
		check: { mode: "minimum", minimum: "3.9" },
	})
	expect(() => verifiedSkillEntry({ ...other, check: { ...other.check, packagePart: "kettle" } })).toThrow()
})

test("write one folder that rebuilds byte for byte", () => {
	const entries = [toEntry({ mode: "removed", packagePart: "kettle/kettle.h", member: "kettle::brew" })]
	const topicId = "019253f3-4444-4555-8777-123456789abc"
	const files = renderSkillPublication(skillPackageKey(entries[0]!), entries, topicId, 1)
	expect(parseSkillFiles(files, "proposal")).toEqual(entries)
	const text = files["skills/cpp-acme-kettle/SKILL.md"]!
	expect(text).toContain(
		"description: Lists tested changes in the C and C++ package github.com/acme/kettle, versions 2.0.0,",
	)
	expect(text).toContain("1. Find the installed version in the project’s build files or package manifest.")
	expect(text).not.toContain("lockfile")
})

test("keep package code out of the image build and the GCC image out of other languages", async () => {
	const recipe = languageDockerfile("cpp")
	const [online, offline] = recipe.split("\nFROM gcc:")
	expect(online!.match(/^RUN .*/gm)).toEqual([
		"RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates",
		"RUN bun --no-install /tools/fetchCmake.ts",
		"RUN bun --no-install /tools/fetchCppSources.ts",
	])
	expect(offline).toMatch(/^16\.2\.0@sha256:[a-f0-9]{64}\n/)
	expect(offline).not.toContain("RUN ")
	expect(offline).toContain("USER 65534:65534")
	// Every copied file is part of the build context.
	const context = (await Bun.file(".dockerignore").text()).split("\n")
	for (const [file] of recipe.matchAll(/\b[\w]+\.(?:ts|h)(?= )/g)) expect(context).toContain("!" + file)
	for (const registry of ["swift", "cargo", "pypi", "go", "nuget", "maven", "composer", "rubygems"] as const)
		expect(languageDockerfile(registry)).not.toContain("gcc:")
	// One image serves every header of a release.
	const images = ["kettle/kettle.h", "kettle/lid.h"].map((packagePart) =>
		toImageKey(toCheckImage(toEntry({ ...example, packagePart }, "kettle::boil"), "2.0.0")),
	)
	expect(images[0]).toBe(images[1]!)
})

test("build each release once, and stop a build that doesn't end", async () => {
	// Put a program in Docker's place that records its calls.
	const folder = mkdtempSync(join(tmpdir(), "cpp-builds-"))
	const calls = join(folder, "calls")
	writeFileSync(
		join(folder, "docker"),
		`#!/bin/sh
for image; do :; done
[ "$1" = rm ] && { echo "remove" >> "${calls}"; exit; }
IFS= read -r request
echo "$image $request" >> "${calls}"
[ "$image" = endless ] && exec sleep 60
[ "$image" = broken ] && { echo '{"gap":"library"}'; exit; }
case "$request" in
*build*) printf '{"isBuilt":true}\\nfiles of %s' "$image" ;;
*) printf '"value:%s"\\n' "$(cat)" ;;
esac
`,
	)
	chmodSync(join(folder, "docker"), 0o755)
	const program = `
import { observeCpp } from "./cppBuilds"
const observe = (image) => observeCpp(image, { mode: "removed" }).catch((error) => error.message)
const answers = await Promise.all(["one", "two", "one", "one", "broken", "broken"].map(observe))
// Move the clock to the last second of the job.
const now = Date.now
Date.now = () => now() + 30 * 60_000 - 1000
console.log(JSON.stringify([...answers, await observe("endless")]))
`
	const child = Bun.spawnSync([process.execPath, "-e", program], {
		env: { ...process.env, PATH: folder + ":" + process.env.PATH },
		timeout: 15_000,
	})
	expect(JSON.parse(child.stdout.toString())).toEqual([
		"value:files of one",
		"value:files of two",
		"value:files of one",
		"value:files of one",
		new CppGapError("library").message,
		new CppGapError("library").message,
		new CppGapError("limit").message,
	])
	const lines = readFileSync(calls, "utf8").trim().split("\n")
	const countCalls = (text: string) => lines.filter((line) => line.startsWith(text)).length
	expect(["one", "two", "broken", "endless"].map((image) => countCalls(image + ' {"mode":"build"}'))).toEqual([
		1, 1, 1, 1,
	])
	expect(countCalls('one {"mode":"removed"}')).toBe(3)
	// The container of the endless build is removed, and no example runs without a build.
	expect(countCalls("remove")).toBe(1)
	expect(countCalls('broken {"mode":"removed"}') + countCalls('endless {"mode":"removed"}')).toBe(0)
})

test("keep the reason of a gap out of the report", () => {
	const result = {
		id: "one",
		digest: "a",
		status: "unrun" as const,
		versions: ["2.0.0"],
		reason: "The build fails.",
	}
	expect(toReportedResults([result])).toEqual([{ id: "one", digest: "a", status: "unrun", versions: ["2.0.0"] }])
	expect(JSON.stringify(toReportedResults([result]))).not.toContain("reason")
})
