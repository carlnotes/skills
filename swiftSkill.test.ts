import { parseSkillFiles } from "./verifySkillTree"
import { skillDigest } from "./renderSkillFiles"
import { renderSkillPublication } from "./renderSkillPublication"
import { test, expect } from "bun:test"
import { canonicalSkillPackage, skillPackageKey, skillPackageFromKey, toSkillSlug } from "./packageSkills"

test("Swift installs preserve the full GitHub identity and hash only long names", () => {
	const key = (name: string) => skillPackageKey({ registry: "swift", name })
	const hummingbird = key("Hummingbird-project/Hummingbird")
	expect(hummingbird).toBe(key("https://github.com/Hummingbird-Project/Hummingbird.git"))
	expect(toSkillSlug(hummingbird)).toBe("swift-hummingbird")
	expect(toSkillSlug(key("vapor/vapor"))).toBe("swift-vapor-vapor")
	expect(toSkillSlug(key("fork/vapor"))).toBe("swift-fork-vapor")
	// Require reversible keys independently of display-name collisions.
	const long = key("owner/" + "z".repeat(90))
	expect(skillPackageFromKey(long).name).toBe("github.com/owner/" + "z".repeat(90))
	expect(toSkillSlug(long).length).toBeLessThanOrEqual(64)
	for (const name of [
		"http://github.com/a/b",
		"a/b.git.git",
		"https://a@github.com/a/b",
		"..",
		"a/b/c",
		"one.git",
	]) {
		expect(() => canonicalSkillPackage({ registry: "swift", name })).toThrow()
	}
})

test("bind the verified Swift tools requirement to a versioned folder and its public Topic", () => {
	const entry = {
		api: "minimum",
		range: ">=5.0.0 <6.0.0",
		changedAt: "5.0.0",
		lookFor: "Builds using an older Swift toolchain.",
		why: "The package requires Swift tools version 6.2.",
		fix: "Use a Swift toolchain that supports the required tools version.",
		kinds: ["upgrades"],
		check: { mode: "minimum", minimum: "6.2" },
		id: "2c9c5deb9dc45d8798cea41a50b26d36",
		name: "github.com/apple/swift-crypto",
		registry: "swift",
		source: "https://github.com/apple/swift-crypto/releases/tag/5.0.0",
		checkedThrough: "5.4.0",
	} as const
	const topic = "019253f3-4444-4555-8777-123456789abc"
	const entries = [{ ...entry, kinds: [...entry.kinds] }]
	const files = renderSkillPublication(skillPackageKey(entry), entries, topic, 0)
	const root = "skills/swift-apple-swift-crypto/"
	// Preserve the old byte contract for the published base alone.
	const previous = renderSkillPublication(skillPackageKey(entry), entries, topic, 0, 1)
	expect(skillDigest(previous)).toBe("48bc03fe2419fe2dd4be0878689aaf644cb13ef4e88b7c54387c2825f1daa7a5")
	expect(parseSkillFiles(previous)).toEqual([entry])
	expect(() => parseSkillFiles(previous, "proposal")).toThrow()
	// Pin the new reason in the index and every byte produced by the publisher.
	expect(skillDigest(files)).toBe("990a04898c70a89081dc783dcaf59228000b29714f9dff302c6d7563b4c51709")
	expect(JSON.parse(files[root + "coverage.json"]!)).toEqual({ topicId: topic, missing: 0, format: 2 })
	expect(parseSkillFiles(files, "proposal")).toEqual([entry])
	expect(files[root + "SKILL.md"]).toContain("https://carlnotes.com/topics/" + topic)
	expect(files[root + "SKILL.md"]).toContain(">=5.0.0 <6.0.0")
	expect(parseSkillFiles(files)).toEqual([entry])
	// Reject an index with a stale Topic link.
	expect(() => parseSkillFiles({ ...files, [root + "coverage.json"]: JSON.stringify({ missing: 0 }) })).toThrow()
})
