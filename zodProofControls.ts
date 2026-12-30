import type { SkillEntry } from "./packageSkills"
import { removeCheckImages, verifySkillEntry } from "./runSkillCheck"

// Check removals and a retained instance method on a class whose new constructor requires arguments.
const versions = ["3.25.76", "4.0.0", "4.6.7"]
try {
	for (const method of ["ip", "cidr", "min"]) {
		const member = "ZodString.prototype." + method
		const entry: SkillEntry = {
			id: method,
			api: member,
			name: "zod",
			registry: "npm",
			range: ">=4.0.0 <5.0.0",
			changedAt: "4.0.0",
			checkedThrough: "4.6.7",
			kinds: ["upgrades"],
			source: "https://zod.dev/v4/changelog",
			lookFor: "Uses of " + member + ".",
			why: member + " was removed.",
			fix: "Remove the use of " + member + ".",
			check: { mode: "export", path: "zod", member },
		}
		const result = await verifySkillEntry(entry, versions)
		console.log(member, result.status)
		if (result.status !== (method === "min" ? "failed" : "passed")) process.exitCode = 1
	}
} finally {
	await removeCheckImages()
}
