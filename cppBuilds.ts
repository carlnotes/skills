// Build each C or C++ release once, and give a copy of the build to every example. The build passes this process as
// bytes that nothing here unpacks.
import { type CppGap, CppGapError, cppGaps } from "./cppGaps"
import { observeOffline, runOffline } from "./offlineContainer"

const maxBuildBytes = 256 * 1024 * 1024
const builds = new Map<string, Promise<Buffer<ArrayBuffer>>>()
export function forgetCppBuilds() {
	builds.clear()
}

async function buildRelease(image: string): Promise<Buffer<ArrayBuffer>> {
	const output = await runOffline({
		image,
		input: ['{"mode":"build"}\n'],
		size: "large",
		outputLimit: maxBuildBytes,
	}).catch(() => {
		throw new CppGapError("limit")
	})
	// The first line says whether files follow.
	const lineEnd = output.indexOf("\n")
	checkGap(JSON.parse(output.subarray(0, lineEnd).toString()))
	return output.subarray(lineEnd + 1)
}

export async function observeCpp(image: string, request: object): Promise<unknown> {
	if (!builds.has(image)) builds.set(image, buildRelease(image))
	const build = await builds.get(image)!
	const answer = await observeOffline({ image, input: [JSON.stringify(request) + "\n", build], size: "large" })
	checkGap(answer)
	return answer
}
function checkGap(answer: unknown) {
	const gap = (answer as { gap?: string } | null)?.gap
	if (gap !== undefined) throw new CppGapError(Object.hasOwn(cppGaps, gap) ? (gap as CppGap) : "failedBuild")
}
