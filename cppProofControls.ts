import { randomUUID } from "node:crypto"
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { observeCpp } from "./cppBuilds"
import { type CppGap, cppGaps } from "./cppGaps"
import { hostilePackage, hostileRequest, refusedAttempts } from "./cppHostilePackage"
import { cppObserverFiles, languageDockerfile } from "./languageImages"
import { checkPrefix } from "./offlineContainer"
import type { SkillCheck } from "./packageSkills"
import { observePackageVersion } from "./runSkillCheck"

// Write releases from text, and put them where the real recipe puts the sources that it fetches. Only the recipe's own
// tools need the network. No line of a release runs while its image is built.
const folder = mkdtempSync(join(tmpdir(), "cpp-check-"))
const name = "github.com/fixtures/post"
const prefix = "cpp-control-" + randomUUID()
const images: string[] = []
const docker = (args: string[]) => {
	const result = Bun.spawnSync(["docker", ...args], { timeout: 600000, maxBuffer: 4_000_000 })
	if (result.exitCode !== 0) throw Error("Control failed " + result.stderr.toString().slice(-1700))
	return result.stdout.toString()
}
const recipe = languageDockerfile("cpp").split("\n")
const toolLines = recipe.slice(
	0,
	recipe.findIndex((line) => line.startsWith("COPY packageRepository.ts")),
)
const lastStage = recipe.slice(recipe.findIndex((line) => line.startsWith("FROM gcc:")))

async function release(label: string, files: Record<string, string>) {
	for (const [path, text] of Object.entries(files)) await Bun.write(join(folder, label, "sources/0", path), text)
	const sources = [{ name, revision: "a".repeat(40), folder: "0" }]
	await Bun.write(join(folder, label, "sources.json"), JSON.stringify(sources))
	const copySources = (line: string) => line.replace("COPY --from=inputs /proof", "COPY " + label)
	await Bun.write(join(folder, "Dockerfile"), [...toolLines, ...lastStage.map(copySources)].join("\n"))
	const tag = prefix + "-" + label
	docker(["build", "--quiet", "-t", tag, folder])
	images.push(tag)
	return tag
}

// Keep two old names where a program doesn't see them, and mention another one only in a comment.
const oldNames = `// Use post::size in place of post::length.
#ifdef POST_OLD_NAMES
int fold();
#define POST_OLD(declaration) declaration
#else
#define POST_OLD(declaration)
#endif
POST_OLD(int stack();)`
const hiddenNames = ["post::fold", "post::stack"]

// Change one thing of each kind between two releases.
const post = (isNew: boolean) => ({
	"CMakeLists.txt": `cmake_minimum_required(VERSION 3.16)
project(post CXX)
option(POST_BUILD_TESTS "Build the tests, which need a library that isn't here" ON)
if(POST_BUILD_TESTS)
  find_package(Kettlebell REQUIRED)
endif()
add_library(post post.cc)
target_include_directories(post PUBLIC include)
install(TARGETS post)
install(DIRECTORY include/ TYPE INCLUDE)
`,
	"include/post/post.h": `#pragma once
#include <stdexcept>
namespace post {
${isNew ? "enum class Shape { box, letter };" : "enum Shape { box, letter };"}
struct PriceError : std::runtime_error { PriceError() : std::runtime_error("no price") {} };
int size();
int count();
int rate();
int price(int boxes${isNew ? ", int stamps" : ""});
${isNew ? oldNames : "int length();\nint weigh();\nint seal();\nint fold();\nint stack();"}
}
`,
	"include/post/parcel.h": `#pragma once
namespace post { ${isNew ? "int weigh();" : "struct Parcel;"} }
`,
	// This folder is for users, although its name is the one of many test folders.
	"include/post/test/seal.h": `#pragma once
namespace post { ${isNew ? "int seal();" : "struct Seal;"} }
`,
	"post.cc": `#include "post/post.h"
#include "post/parcel.h"
int post::size() { return ${isNew ? 8 : 4}; }
int post::count() { return 4; }
int post::rate() { ${isNew ? "throw PriceError();" : "return 4;"} }
int post::price(int boxes${isNew ? ", int stamps" : ""}) { return boxes * 5${isNew ? " + stamps" : ""}; }
${isNew ? "" : "int post::length() { return 4; }"}
int post::weigh() { return 2; }
`,
})
const packagePart = "post/post.h"
const good = "post::count()"
const example = { mode: "example", packagePart, good, before: "value:4", corrected: "value:4" } as const
const trueClaims: SkillCheck[] = [
	{ ...example, bad: "post::size()", after: "value:8" },
	{ ...example, bad: "post::rate()", after: "error:PriceError" },
	{
		...example,
		bad: "post::price(2)",
		good: "post::price(2, 0)",
		before: "value:10",
		after: "diagnostic:argumentCount",
		corrected: "value:10",
	},
	{ mode: "removed", packagePart, member: "post::length" },
	{ mode: "minimum", packagePart, minimum: "11" },
]
const falseClaims: SkillCheck[] = [
	{ mode: "removed", packagePart, member: "post::count" },
	// These functions only moved to another header.
	{ mode: "removed", packagePart, member: "post::weigh" },
	{ mode: "removed", packagePart, member: "post::seal" },
	{ ...example, bad: "post::count()", after: "value:8" },
]

// Build a library of each other kind. Each one returns 7.
const seven = { mode: "example", packagePart: "seven.h", expression: "seven()" }
const cSource = {
	"seven.h": '#ifdef __cplusplus\nextern "C"\n#endif\nint seven(void);\n',
	"seven.c": "int seven(void) { return 7; }\n",
}
const buildRule = "libseven.a: seven.c\n\tcc -c seven.c && ar rc libseven.a seven.o\n"
const installRule = `install: libseven.a
	mkdir -p $(PREFIX)/lib $(PREFIX)/include && cp libseven.a $(PREFIX)/lib && cp seven.h $(PREFIX)/include
`
// Install only a shared library, and put the header into a folder whose name holds the version.
const sharedRules = `libseven.so.7: seven.c
	cc -shared -fPIC -Wl,-soname,libseven.so.7 seven.c -o libseven.so.7
install: libseven.so.7
	mkdir -p $(PREFIX)/lib $(PREFIX)/include/seven-7 && cp libseven.so.7 $(PREFIX)/lib
	cp seven.h $(PREFIX)/include/seven-7
`
const libraries = {
	"header-only": {
		"CMakeLists.txt": 'message(FATAL_ERROR "The build file of a header-only library ran")\n',
		"include/seven.h": "#pragma once\ninline int seven() { return 7; }\n",
	},
	configure: {
		...cSource,
		configure: 'printf "PREFIX = %s\\n" "${1#--prefix=}" > Makefile\ncat Makefile.in >> Makefile\n',
		"Makefile.in": buildRule + installRule,
	},
	shared: { ...cSource, Makefile: sharedRules },
	"not-installed": { ...cSource, Makefile: buildRule },
	// C++98 has no <cstdint>, and this library uses a type of it without any header.
	"old-standard": {
		"CMakeLists.txt": `cmake_minimum_required(VERSION 3.16)
project(seven CXX)
set(CMAKE_CXX_STANDARD 98)
add_library(seven seven.cc)
install(TARGETS seven)
install(FILES seven.h TYPE INCLUDE)
`,
		"seven.h": "int seven();\n",
		"seven.cc": "uint32_t count = 7;\nint seven() { return count; }\n",
	},
}
const unavailable: Partial<Record<CppGap, Record<string, string>>> = {
	library: { ...cSource, "CMakeLists.txt": "project(seven C)\nfind_package(Kettlebell REQUIRED)\n" },
	graphicsProcessor: { ...cSource, "CMakeLists.txt": "project(seven C CUDA)\n" },
	missingInclude: { "seven.h": "#include <kettlebell.h>\ninline int seven() { return 7; }\n" },
	failedBuild: { ...cSource, "CMakeLists.txt": "project(seven C)\nadd_library(seven absent.c)\n" },
}
const endless = { ...cSource, "CMakeLists.txt": "execute_process(COMMAND sleep 3600)\n" }
const observeGap = (image: string, request: object = seven) =>
	observeCpp(image, request).then(String, (error: Error) => error.message)

const confirm = (label: string, isConfirmed: boolean, details?: unknown) => {
	if (!isConfirmed) throw Error("Control " + label + " " + JSON.stringify(details))
	console.log(label)
}
try {
	for (const file of ["boundedDownload.ts", "fetchCmake.ts", ...cppObserverFiles])
		await Bun.write(join(folder, file), Bun.file(file))
	// Keep the sentinel on the host, where the container has to find nothing of it.
	Bun.env.ISOLATION_SENTINEL = "fixture"
	const attempts = await observeCpp(await release("hostile", hostilePackage), hostileRequest)
	confirm("hostile: " + attempts, attempts === "value:" + JSON.stringify(refusedAttempts))
	// Prove each true claim, and refuse each false one because of the new release.
	const [before, after] = [await release("before", post(false)), await release("after", post(true))]
	for (const [i, check] of [...trueClaims, ...falseClaims].entries()) {
		const [previous, current] = await Promise.all([
			observePackageVersion(before, name, check, true, "cpp"),
			observePackageVersion(after, name, check, false, "cpp"),
		])
		const isTrue = i < trueClaims.length
		const label = i + " " + check.mode + (isTrue ? " proved" : " refused")
		confirm(label, previous.passed && current.passed === isTrue, { previous, current })
	}
	// Leave a name unverified if the new release still has it where a program doesn't see it.
	for (const member of hiddenNames) {
		const request = { mode: "removed", packagePart, member }
		const [previous, current] = await Promise.all([observeGap(before, request), observeGap(after, request)])
		confirm(member + ": " + current, previous === "value:true" && current === cppGaps.hiddenName, previous)
	}
	for (const [label, files] of Object.entries(libraries))
		confirm(label, (await observeCpp(await release(label, files), seven)) === "value:7")
	for (const [gap, files] of Object.entries(unavailable)) {
		const reason = await observeGap(await release(gap.toLowerCase(), files))
		confirm(gap + ": " + reason, reason === cppGaps[gap as CppGap])
	}
	// Move the clock close to the deadline of the job, so that a build without an end stops after five seconds.
	const image = await release("endless", endless)
	const now = Date.now
	Date.now = () => now() + 30 * 60_000 - 5000
	const reason = await observeGap(image)
	confirm("endless: " + reason, reason === cppGaps.limit)
	confirm("no container is left", !docker(["ps", "-aq", "--filter", "name=" + checkPrefix]).trim())
} finally {
	if (images.length) docker(["image", "rm", "-f", ...images])
	rmSync(folder, { recursive: true, force: true })
}
