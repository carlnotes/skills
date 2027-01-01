// Say why a C or C++ release can't be checked. A reader of the report sees one of these texts and no output of a package.
export const cppGaps = {
	sources: "The sources of the release can't be fetched within the limits.",
	network: "The build needs a download.",
	library: "The build needs a library that the checker doesn't have.",
	graphicsProcessor: "The build needs a compiler for graphics processors.",
	windows: "The package needs Windows.",
	xcode: "The package needs Xcode.",
	limit: "The build needs more time, memory or space than a check gets.",
	failedBuild: "The build fails.",
	noInstall: "The build installs nothing.",
	noHeader: "The release has no such header.",
	missingInclude: "A header of the release includes a file that the checker doesn't have.",
	failedHeader: "A program that only includes the header of the release doesn't work.",
	missingCode: "The example needs code of the library that its build doesn't provide.",
	hiddenName: "A header of the release still holds the name where a program doesn't see it.",
}
export type CppGap = keyof typeof cppGaps
export class CppGapError extends Error {
	constructor(readonly gap: CppGap) {
		super(cppGaps[gap])
	}
}

// Name what stops a header of the release.
export const toHeaderGap = (errors: string): CppGap =>
	/fatal error: .+: No such file/.test(errors) ? "missingInclude" : "failedHeader"

// Look for a known reason in the log of a failed build. Read its first error and its last lines, because a build also
// names optional libraries that it doesn't find.
const gapPatterns: [CppGap, RegExp][] = [
	[
		"limit",
		/No space left on device|cannot allocate memory|virtual memory exhausted|internal compiler error: Killed/i,
	],
	[
		"network",
		/could not resolve host|name resolution|DISCONNECTED is set to true|failed to clone|network is unreachable|failed to download/i,
	],
	[
		"graphicsProcessor",
		/\bnvcc\b|\bCUDA toolkit|CMAKE_(?:CUDA|HIP)_COMPILER|(?:could not|failed to) find (?:CUDA|HIP|ROCm|SYCL|OpenCL)/i,
	],
	["windows", /windows\.h: No such file|\b(?:only|requires?|needs?) (?:on |for )?Windows/i],
	["xcode", /\bxcrun\b|\bxcodebuild\b|\b(?:only|requires?|needs?) (?:on |for )?(?:macOS|Xcode)/i],
	[
		"library",
		/(?:could not|failed to|unable to) find|fatal error: .+: No such file|cannot find -l|No module named|\b(?:library|headers?|packages?)\b.{0,80}(?:not found|missing|required)/i,
	],
]
const errorTextLength = 8000
export function toCppGap(log: string): CppGap {
	const firstError = log.search(/CMake Error|error: |cannot find -l/)
	const errorText = log.slice(firstError < 0 ? -errorTextLength : firstError).slice(0, errorTextLength)
	// CMake breaks its messages into short lines.
	const text = (errorText + "\n" + log.slice(-1000)).replace(/\s+/g, " ")
	return gapPatterns.find(([, pattern]) => pattern.test(text))?.[0] ?? "failedBuild"
}
