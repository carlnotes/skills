import { verifySkillBatch } from "./verifySkillBatch"
import { removeCheckImages } from "./runSkillCheck"
import { verifiedSkillEntry } from "./renderSkillFiles"
import type { SkillEntry } from "./packageSkills"

type Candidate = { entry: SkillEntry; versions: string[] }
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

// Strip the internal identifier from each blinded receipt.
try {
	for (const { id, ...receipt } of await verifySkillBatch(candidates)) console.log(JSON.stringify(receipt))
} finally {
	await removeCheckImages()
}
