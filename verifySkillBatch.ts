import { skillDigest } from "./renderSkillFiles"
import { maxSkillBatchImages, removeCheckImages, skillCheckVersions, verifySkillEntry } from "./runSkillCheck"
import type { SkillEntry } from "./packageSkills"

type SkillCheckCandidate = { entry: SkillEntry; versions: string[] }

// Keep each transition intact. Prefer a batch that already has the required releases.
export function groupSkillChecksByRelease(candidates: SkillCheckCandidate[]) {
	const batches: { images: Set<string>; indexes: number[] }[] = []
	for (const [index, { entry, versions }] of candidates.entries()) {
		const { check, registry, name } = entry
		const kotlin = check.mode === "example" && check.language === "kotlin"
		let images: string[] = []
		try {
			images = skillCheckVersions(entry, versions).map((pin) => JSON.stringify([registry, name, pin, kotlin]))
		} catch {
			// Preserve the row so the verifier reports a missing release as unrun.
		}
		let selectedBatch: (typeof batches)[number] | undefined
		let fewestNewImages = Infinity
		for (const batch of batches) {
			const newImageCount = images.filter((key) => !batch.images.has(key)).length
			if (newImageCount < fewestNewImages && batch.images.size + newImageCount <= maxSkillBatchImages) {
				fewestNewImages = newImageCount
				selectedBatch = batch
			}
		}
		if (!selectedBatch) {
			selectedBatch = { images: new Set(), indexes: [] }
			batches.push(selectedBatch)
		}
		for (const image of images) selectedBatch.images.add(image)
		selectedBatch.indexes.push(index)
	}
	return batches.map((batch) => batch.indexes)
}

// Keep one result per distinct proof and release list. Return a separate digest for each entry.
export async function verifySkillBatch(candidates: SkillCheckCandidate[], deadline = Number.POSITIVE_INFINITY) {
	const checksByInput = new Map<string, ReturnType<typeof verifySkillEntry>>()
	const digestByVersions = new Map<string[], string>()
	async function checkCandidate({ entry, versions }: SkillCheckCandidate) {
		const { name, registry, range, changedAt, checkedThrough, check } = entry
		let versionsDigest = digestByVersions.get(versions)
		if (!versionsDigest) {
			versionsDigest = skillDigest(versions)
			digestByVersions.set(versions, versionsDigest)
		}
		const key = skillDigest({ name, registry, range, changedAt, checkedThrough, check, releases: versionsDigest })
		const digest = skillDigest(entry)
		const existingCheck = checksByInput.get(key)
		if (!existingCheck && Date.now() >= deadline) return { id: entry.id, digest, status: "unrun" as const, versions: [] }
		const checkResult = existingCheck ?? verifySkillEntry(entry, versions)
		checksByInput.set(key, checkResult)
		return { ...(await checkResult), id: entry.id, digest }
	}
	const results = new Array<Awaited<ReturnType<typeof checkCandidate>>>(candidates.length)
	// Share the original deadline and result order across every batch.
	for (const indexes of groupSkillChecksByRelease(candidates)) {
		let nextIndex = 0
		async function runBatchWorker() {
			while (nextIndex < indexes.length) {
				const index = indexes[nextIndex++]!
				results[index] = await checkCandidate(candidates[index]!)
			}
		}
		const workers = await Promise.allSettled([runBatchWorker(), runBatchWorker()])
		await removeCheckImages()
		for (const worker of workers) if (worker.status === "rejected") throw worker.reason
	}
	return results
}
