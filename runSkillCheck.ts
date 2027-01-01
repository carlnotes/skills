import { skillContainsVersion } from "./renderSkillFiles"
import { languageDockerfile } from "./languageImages"
import { goModuleAt } from "./publishedVersions"
import { toVersionRules } from "./registryVersions"
import { skillPackageKey, toPackagePart, toPeerPackage, type SkillRegistry } from "./packageSkills"
import type { SkillEntry, SkillCheck } from "./packageSkills"
import { verifiedSkillEntry } from "./renderSkillFiles"
import { validateSkillProgram } from "./validateSkillProgram"
import { randomUUID } from "node:crypto"

const verificationDeadline = Date.now() + 30 * 60_000
export const maxSkillBatchImages = 8
// Direct multi-language controls share their existing local cache. CI builds at most one batch at a time.
const imageLimit = Bun.env.SKILL_CI_BUILDER ? maxSkillBatchImages : 32
const checkImages = new Map<string, Promise<string>>()
const checkImagePrefix = "package-proof-" + randomUUID()
export async function removeCheckImages() {
	for (const result of checkImages.values()) {
		const id = await result.catch(() => null)
		if (!id) continue
		const removed = await Bun.spawn(["docker", "image", "rm", id], {
			stdout: "ignore",
			stderr: "ignore",
			timeout: 30000,
		}).exited
		if (removed !== 0) throw Error("Release image cleanup failed")
	}
	checkImages.clear()
}

// Name everything that decides what the image of a release holds.
type CheckImage = {
	registry: SkillRegistry
	name: string
	version: string
	packagePart?: string
	peerPackage?: string
	kotlin?: boolean
}
export function toCheckImage({ registry, name, check }: SkillEntry, version: string): CheckImage {
	const kotlin = check.mode === "example" && check.language === "kotlin"
	return { registry, name, version, packagePart: toPackagePart(check), peerPackage: toPeerPackage(check), kotlin }
}
// Return one key for checks that can share an image.
export function toImageKey({ registry, name, version, packagePart, peerPackage, kotlin }: CheckImage) {
	const packageKey = skillPackageKey({ registry, name })
	return JSON.stringify([packageKey, version, packagePart ?? "", peerPackage ?? "", Boolean(kotlin)])
}

// Build a fresh install for this run and this exact release.
async function buildCheckImage({ registry, name, version, packagePart, peerPackage, kotlin }: CheckImage) {
	const file = registry === "npm" ? null : languageDockerfile(registry, kotlin)
	const packageName = registry === "go" ? goModuleAt(name, version) : name
	const image = checkImagePrefix + ":" + checkImages.size
	const build = Bun.spawn(
		[
			"docker",
			...(Bun.env.SKILL_CI_BUILDER === "package-skills"
				? ["buildx", "build", "--builder", "package-skills", "--load", "--ulimit", "fsize=524288000:524288000"]
				: ["build"]),
			...(file ? ["--file", "-"] : ["--no-cache"]),
			"--build-arg",
			"PACKAGE=" + packageName,
			"--build-arg",
			"VERSION=" + version,
			...(packagePart ? ["--build-arg", "PART=" + packagePart] : []),
			...(peerPackage ? ["--build-arg", "PEER=" + peerPackage] : []),
			"--tag",
			image,
			".",
		],
		{
			...(file ? { stdin: new TextEncoder().encode(file) } : {}),
			stdout: "ignore",
			stderr: "ignore",
			timeout: registry === "swift" ? 300000 : 180000,
		},
	)
	if ((await build.exited) !== 0) throw Error("Install unavailable")
	return image
}
export function getCheckImage(checkImage: CheckImage) {
	const key = toImageKey(checkImage)
	if (!checkImages.has(key) && (Date.now() > verificationDeadline || checkImages.size >= imageLimit))
		throw Error("Proof image budget reached")
	if (!checkImages.has(key)) checkImages.set(key, buildCheckImage(checkImage))
	return checkImages.get(key)!
}

export function offlineOptions(native: boolean, swift = false) {
	return [
		"--rm",
		"-i",
		"--network=none",
		"--read-only",
		"--tmpfs",
		swift
			? "/work:rw,exec,nosuid,nodev,size=2048m,uid=65534,gid=65534"
			: native
				? "/work:rw,exec,nosuid,nodev,size=384m,uid=65534,gid=65534"
				: "/test/examples:rw,noexec,nosuid,nodev,size=1m,uid=65534,gid=65534",
		"--user=65534:65534",
		swift ? "--pids-limit=384" : native ? "--pids-limit=96" : "--pids-limit=64",
		swift ? "--cpus=2" : "--cpus=1",
		...(swift ? ["--ulimit", "fsize=536870912:536870912"] : []),
		swift ? "--memory=4g" : native ? "--memory=768m" : "--memory=512m",
		swift ? "--memory-swap=4g" : native ? "--memory-swap=768m" : "--memory-swap=512m",
		"--cap-drop=ALL",
		"--security-opt=no-new-privileges",
		"--ulimit",
		native ? "nofile=512:512" : "nofile=256:256",
		"--log-driver=none",
	]
}
// Use an empty read-only container for every observation.
async function observeSkillExample(image: string, payload: object, native = false, swift = false) {
	if (Date.now() > verificationDeadline) throw Error("Proof deadline reached")
	const id = checkImagePrefix + "-" + randomUUID()
	const args = ["docker", "run", "--name", id, ...offlineOptions(native, swift), image]
	const job = Bun.spawn(args, {
		stdin: new TextEncoder().encode(JSON.stringify(payload)),
		stdout: "pipe",
		stderr: "ignore",
		timeout: swift ? Math.min(300000, verificationDeadline - Date.now()) : native ? 50000 : 18000,
	})
	let result = ""
	try {
		for await (const chunk of job.stdout) {
			result += new TextDecoder().decode(chunk)
			if (result.length > 4096) throw Error("Output cap")
		}
		if ((await job.exited) !== 0 || !result.endsWith("\n") || result.trim().includes("\n"))
			throw Error("Unavailable")
		return JSON.parse(result)
	} finally {
		if (job.exitCode !== 0)
			await Bun.spawn(["docker", "rm", "-f", id], { stdout: "ignore", stderr: "ignore" }).exited
	}
}

// Share only compile-time checks for one package, release and module.
export async function observeSwiftMembers(image: string, members: string[]) {
	const results: unknown = await observeSkillExample(image, { mode: "members", members }, true, true)
	if (!Array.isArray(results) || results.length !== members.length) throw Error("Missing Swift observations")
	return results.map((result) => (result === "value:true" || result === "value:false" ? result : null))
}

// Preserve only the measured value or a bounded diagnostic sequence, never process output.
function boundedObservation(value: unknown): string {
	const text = typeof value === "string" ? value : JSON.stringify(value)
	if (typeof text !== "string" || text.length > 512 || /[\x00-\x1f]/.test(text))
		throw Error("Unavailable observation")
	return text
}

// Observe both examples without giving the sandbox the expected answer.
export async function observePackageVersion(
	image: string,
	name: string,
	check: SkillCheck,
	before: boolean,
	swift = false,
	observeMember?: (image: string, member: string) => Promise<string>,
) {
	if (check.mode === "example") {
		const sample = async (expression: string) =>
			boundedObservation(
				await observeSkillExample(image, { mode: "example", expression, language: check.language }, true, swift),
			)
		const bad = await sample(check.bad)
		const good = before ? null : await sample(check.good)
		return { bad, good, passed: before ? bad === check.before : bad === check.after && good === check.corrected }
	}
	if (check.mode === "modifier") {
		const bad = boundedObservation(await observeSkillExample(image, check, true))
		return { bad, good: null, passed: bad === (before ? "value:false" : "value:true") }
	}
	if (check.mode === "removed" || check.mode === "minimum") {
		const bad = boundedObservation(
			check.mode === "removed" && swift && observeMember
				? await observeMember(image, check.member)
				: await observeSkillExample(image, check.mode === "removed" ? check : { mode: "minimum" }, true, swift),
		)
		if (check.mode === "removed")
			return { bad, good: null, passed: bad === (before ? "value:true" : "value:false") }
		if (!bad.startsWith("value:")) throw Error("Unknown runtime")
		const minimum = JSON.parse(bad.slice(6))
		const expected = check.minimum
		return { bad, good: null, passed: matchesRuntimeMinimum(minimum, expected, before) }
	}
	if (check.mode === "storedValue") throw Error("Expected paired releases")
	if (check.mode === "compiler") {
		const compile = async (setting: string) =>
			boundedObservation(await observeSkillExample(image, { name, mode: check.mode, path: check.path, setting }))
		const bad = await compile(check.setting)
		const good = before ? null : await compile(check.replacement)
		return {
			bad,
			good,
			passed: before ? bad === "[]" : bad === JSON.stringify([check.diagnostic]) && good === "[]",
		}
	}
	if (check.mode === "commonjs") {
		const actual = await observeSkillExample(image, { name, mode: check.mode, path: check.path })
		return { bad: boundedObservation(actual), good: null, passed: actual === (before ? "commonjs" : "module") }
	}
	if (!("bad" in check)) {
		const actual = await observeSkillExample(image, { name, ...check })
		const passed = check.mode === "engines" ? matchesNodeMinimum(actual, check.minimum, before) : actual === before
		return { bad: boundedObservation(actual), good: null, passed }
	}
	const sample = (code: string) => observeSkillExample(image, { mode: check.mode, name, code })
	const bad = await sample(check.bad)
	const good = before ? null : await sample(check.good)
	if (check.mode === "runtime") {
		if (typeof bad !== "string" || (!before && typeof good !== "string")) throw Error("Invalid observation")
		const passed = before ? bad === check.before : bad === check.after && good === check.corrected
		return { bad: boundedObservation(bad), good: before ? null : boundedObservation(good), passed }
	}
	if (
		!Array.isArray(bad) ||
		(!before && !Array.isArray(good)) ||
		[...bad, ...(good ?? [])].some((d) => !d.line || [2307, 7016, 2688].includes(d.code))
	)
		throw Error("Unavailable types")
	const passed = before
		? bad.length === 0
		: good.length === 0 &&
			bad.length === 1 &&
			bad[0].code === check.diagnostic &&
			bad[0].line === check.line &&
			bad[0].identifier === check.identifier
	return { bad: boundedObservation(bad), good: before ? null : boundedObservation(good), passed }
}

const orderedReleases = new WeakMap<string[], Map<SkillRegistry, string[]>>()
function stableReleases(versions: string[], registry: SkillRegistry) {
	let known = orderedReleases.get(versions)
	if (!known) {
		known = new Map()
		orderedReleases.set(versions, known)
	}
	const previous = known.get(registry)
	if (previous) return previous
	const { compareVersions, isStableVersion } = toVersionRules(registry)
	const stable = Array.from(new Set(versions.filter(isStableVersion))).sort(compareVersions)
	known.set(registry, stable)
	return stable
}

export function skillCheckVersions(entry: SkillEntry, versions: string[]) {
	const stable = stableReleases(versions, entry.registry)
	const inside = stable.filter((v) => skillContainsVersion(entry, v))
	const first = inside[0],
		last = inside.at(-1)
	const previous = entry.changedAt ? stable[stable.indexOf(first!) - 1] : undefined
	if (!first || last !== entry.checkedThrough || (entry.changedAt && (!previous || entry.changedAt !== first)))
		throw Error("Release set changed")
	return [...new Set([previous, first, last].filter(Boolean))] as string[]
}

// Apply the byte limit to the data, inside the independent transport cap.
export function decodeStoredValue(observation: unknown) {
	if (typeof observation !== "string" || !observation.startsWith("value:")) throw Error("Missing stored value")
	const stored: unknown = JSON.parse(observation.slice(6))
	if (typeof stored !== "string" || !stored || new TextEncoder().encode(stored).length > 512)
		throw Error("Invalid stored value")
	return stored
}

// Keep the data out of every receipt, including a failed reader.
export function storedValueReadResult(observation: unknown) {
	if (observation !== "value:true" && observation !== "value:false") throw Error("Expected a boolean reader result")
	return observation
}

// Keep the predecessor's value in the trusted coordinator. Never splice it into source or a command.
async function storedValueObservations(entry: SkillEntry, versions: string[]) {
	const check = entry.check
	if (check.mode !== "storedValue" || !entry.changedAt || versions.length < 2) throw Error("Predecessor required")
	const name = entry.name
	const observations = []
	let previousValue: string | undefined
	for (const version of versions) {
		const image = await getCheckImage(toCheckImage(entry, version))
		const currentValue = decodeStoredValue(
			await observeSkillExample(image, { mode: "write", name, code: check.write }),
		)
		const read = async (stored: string) =>
			storedValueReadResult(await observeSkillExample(image, { mode: "read", name, code: check.read, stored }))
		const currentRead = await read(currentValue)
		if (currentRead !== "value:true") throw Error("Missing same-release control")
		if (previousValue === undefined) {
			previousValue = currentValue
			observations.push({ version, bad: currentRead, good: null, passed: true })
		} else {
			const previousRead = await read(previousValue)
			observations.push({
				version,
				bad: previousRead,
				good: currentRead,
				passed: previousRead === "value:false",
			})
		}
	}
	return observations
}

// Report genuine discrepancies separately from setup errors.
export async function verifySkillEntry(
	input: SkillEntry,
	versions: string[],
	observeMember?: (image: string, member: string) => Promise<string>,
) {
	const entry = verifiedSkillEntry(input)
	const { check, name, id } = entry
	if (check.mode === "storedValue") {
		try {
			validateSkillProgram(check.write, name)
			validateSkillProgram(check.read, name, true)
		} catch {
			return { id, status: "unrun", versions: [] }
		}
	}
	if ("bad" in check && check.mode !== "example") {
		try {
			validateSkillProgram(check.bad, name)
			validateSkillProgram(check.good, name)
		} catch {
			return { id, status: "unrun", versions: [] }
		}
	}
	let tested: string[] = []
	try {
		tested = skillCheckVersions(entry, versions)
		const observations = check.mode === "storedValue" ? await storedValueObservations(entry, tested) : []
		for (const version of check.mode === "storedValue" ? [] : tested) {
			const image = await getCheckImage(toCheckImage(entry, version))
			const before = !skillContainsVersion(entry, version)
			const observed = await observePackageVersion(
				image,
				name,
				check,
				before,
				entry.registry === "swift",
				observeMember,
			)
			observations.push({ version, ...observed })
		}
		const mismatch = observations.find((row) => !row.passed)
		if (mismatch) return { id, status: "failed", versions: tested, at: mismatch.version, observations }
		return { id, status: "passed", versions: tested }
	} catch {
		return { id, status: "unrun", versions: tested }
	}
}

// Compare a single declared lower bound. Disjoint runtime ranges stay unproved.
export function matchesRuntimeMinimum(declaration: string, expected: string, before: boolean) {
	function version(value: string) {
		const match = value.match(/^(?:>=\s*|~\s*|\^)?(\d+(?:\.\d+){0,2})$/)
		if (!match) throw Error("Unclear minimum")
		return (match[1]! + ".0.0").split(".").slice(0, 3).join(".")
	}
	// A .NET Standard assembly can run on pre-.NET 5 runtimes.
	if (declaration === "netstandard") return before && Bun.semver.order(version(expected), "5.0.0") >= 0
	const order = Bun.semver.order(version(declaration), version(expected))
	return before ? order < 0 : order === 0
}

// Compare equivalent whole and dotted releases, rejecting decreases and disjoint engine ranges.
export function matchesNodeMinimum(declaration: unknown, minimum: string, before: boolean) {
	if (declaration === "absent") return before
	if (typeof declaration !== "string" || !/^>=\s*\d+(?:\.\d+){0,2}$/.test(declaration)) {
		throw Error("Unclear Node minimum")
	}
	return matchesRuntimeMinimum(declaration, minimum, before)
}
