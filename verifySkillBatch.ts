import { skillDigest } from "./renderSkillFiles"
import { verifySkillEntry } from "./runSkillCheck"
import type { SkillEntry } from "./packageSkills"

type Candidate = { entry: SkillEntry; versions: string[] }

// Keep one result per distinct proof and release list. Return a separate digest for each entry.
export async function verifySkillBatch(candidates: Candidate[], deadline = Number.POSITIVE_INFINITY) {
	const pending = new Map<string, ReturnType<typeof verifySkillEntry>>()
	const digestByVersions = new Map<string[], string>()
	async function verify({ entry, versions }: Candidate) {
		const { name, registry, range, changedAt, checkedThrough, check } = entry
		let versionsDigest = digestByVersions.get(versions)
		if (!versionsDigest) {
			versionsDigest = skillDigest(versions)
			digestByVersions.set(versions, versionsDigest)
		}
		const key = skillDigest({ name, registry, range, changedAt, checkedThrough, check, releases: versionsDigest })
		const digest = skillDigest(entry)
		const shared = pending.get(key)
		if (!shared && Date.now() >= deadline) return { id: entry.id, digest, status: "unrun" as const, versions: [] }
		const task = shared ?? verifySkillEntry(entry, versions)
		pending.set(key, task)
		return { ...(await task), id: entry.id, digest }
	}
	const results = new Array<Awaited<ReturnType<typeof verify>>>(candidates.length)
	let cursor = 0
	async function next() {
		while (cursor < candidates.length) {
			const index = cursor++
			results[index] = await verify(candidates[index]!)
		}
	}
	const workers = await Promise.allSettled([next(), next()])
	for (const worker of workers) if (worker.status === "rejected") throw worker.reason
	return results
}
