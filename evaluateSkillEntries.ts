import { removeCheckImages, verifySkillEntry } from "./runSkillCheck"
import { skillDigest, verifiedSkillEntry } from "./renderSkillFiles"
import type { SkillEntry } from "./packageSkills"

type Candidate = { entry: SkillEntry; versions: string[] }
const resultsByCheck = new Map<string, ReturnType<typeof verifySkillEntry>>()

// Share only identical checks and release lists within this one evaluation.
async function evaluateCandidate({ entry, versions }: Candidate) {
	const { name, range, changedAt, checkedThrough, check } = entry
	const key = skillDigest({ name, range, changedAt, checkedThrough, check, versions })
	const pending = resultsByCheck.get(key) ?? verifySkillEntry(entry, versions)
	resultsByCheck.set(key, pending)
	const { status, at, observations, versions: tested } = await pending
	return JSON.stringify({ digest: skillDigest(entry), status, at, versions: tested, observations })
}

// Read public candidates only. Never include the grader or its labels.
const lines = (await Bun.stdin.text()).trim().split("\n").filter(Boolean)
const candidates: Candidate[] = lines.flatMap((line) => {
	const row = JSON.parse(line)
	if (
		!Array.isArray(row.versions) ||
		!row.versions.length ||
		!row.versions.every((v: unknown) => typeof v === "string")
	)
		throw Error("Explicit release list required")
	return row.entries.map((raw: unknown) => ({ entry: verifiedSkillEntry(raw), versions: row.versions }))
})

// Bound Docker concurrency and emit receipts in input order.
let cursor = 0
const output: string[] = new Array(candidates.length)
async function checkNextCandidate() {
	while (cursor < candidates.length) {
		const index = cursor++
		output[index] = await evaluateCandidate(candidates[index]!)
	}
}
try {
	const workers = await Promise.allSettled([checkNextCandidate(), checkNextCandidate()])
	for (const result of workers) if (result.status === "rejected") throw result.reason
	for (const line of output) console.log(line)
} finally {
	await removeCheckImages()
}
