import { verifySkillBatch } from "./verifySkillBatch"
import { publishedVersions } from "./publishedVersions"
import { canonicalSkillJson, skillDigest, verifiedSkillEntry } from "./renderSkillFiles"
import { renderSkillPublication } from "./renderSkillPublication"
import { removeCheckImages } from "./runSkillCheck"
import { skillPackageKey, toSkillSlug, type SkillEntry } from "./packageSkills"

function readSkillGit(...args: string[]) {
	const command = Bun.spawnSync(["git", ...args], { maxBuffer: 8 * 1024 * 1024 })
	if (command.exitCode !== 0) throw Error("Git read failed")
	return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(command.stdout)
}
function checkCommitSha(sha: string) {
	if (!/^[a-f0-9]{40}$/.test(sha)) throw Error("Bad ref")
	return sha
}
export function skillFolder(path: string) {
	const match =
		/^skills\/([a-z0-9][a-z0-9-]{0,63})\/(?:SKILL\.md|coverage\.json|references\/changes-[1-7]\.md|(?:entries|checks)\/[a-z0-9-]{1,64}\.json)$/.exec(
			path,
		)
	if (!match) throw Error("Outside package")
	return match[1]!
}
export function parseSkillFiles(files: Record<string, string>) {
	const entries: SkillEntry[] = []
	for (const [path, text] of Object.entries(files)) {
		const slug = skillFolder(path)
		if (!path.includes("/entries/")) continue
		const entry = verifiedSkillEntry({
			...JSON.parse(text),
			check: JSON.parse(files[path.replace("/entries/", "/checks/")]!),
		})
		if (toSkillSlug(skillPackageKey(entry)) !== slug) throw Error("Wrong folder")
		entries.push(entry)
	}
	const countFile = entries.length
		? files["skills/" + toSkillSlug(skillPackageKey(entries[0]!)) + "/coverage.json"]
		: undefined
	const coverage = countFile ? JSON.parse(countFile) : null
	if (
		Object.keys(files).length &&
		(!entries.length ||
			!coverage ||
			typeof coverage.topicId !== "string" ||
			canonicalSkillJson(
				renderSkillPublication(skillPackageKey(entries[0]!), entries, coverage.topicId, coverage.missing),
			) !== canonicalSkillJson(files))
	)
		throw Error("Unmatched proposal")
	return entries
}
function readSkillFolder(sha: string, slug: string) {
	const files: Record<string, string> = {}
	const rows = readSkillGit("ls-tree", "-rlz", sha, "--", "skills/" + slug + "/")
		.split("\0")
		.filter(Boolean)
	if (rows.length > 409) throw Error("Too many files")
	let bytes = 0
	for (const line of rows) {
		const match = /^100644 blob ([a-f0-9]{40}) +([0-9]+)\t(.+)$/.exec(line)
		if (!match || Number(match[2]) > 256000 || skillFolder(match[3]!) !== slug) throw Error("Illegal tree")
		bytes += Number(match[2])
		if (bytes > 2097152) throw Error("Size limit")
		files[match[3]!] = readSkillGit("cat-file", "blob", match[1]!)
	}
	return files
}
async function verifySkillTree() {
	const deadline = Date.now() + 30 * 60_000
	const event = await Bun.file(Bun.env.GITHUB_EVENT_PATH!).json()
	const pr = event.pull_request
	const head = checkCommitSha(pr?.head.sha ?? event.after)
	const base = checkCommitSha(pr?.base.sha ?? event.before)
	if (
		event.repository.default_branch !== "main" ||
		(pr && (pr.base.ref !== "main" || pr.head.repo?.id !== event.repository.id)) ||
		readSkillGit("rev-parse", "HEAD").trim() !== (pr ? base : head)
	)
		throw Error("Unexpected base")
	if (pr) {
		if (!Number.isSafeInteger(pr.number)) throw Error("Invalid PR")
		readSkillGit("fetch", "--no-tags", "origin", "refs/pull/" + pr.number + "/head")
		if (readSkillGit("rev-parse", "FETCH_HEAD").trim() !== head) throw Error("Stale PR")
	}
	const first = /^0+$/.test(base)
	const start = first ? null : pr ? checkCommitSha(readSkillGit("merge-base", base, head).trim()) : base
	const paths = (
		start
			? readSkillGit("diff", "--no-renames", "--name-only", "-z", start, head)
			: readSkillGit("ls-tree", "-rz", "--name-only", head)
	)
		.split("\0")
		.filter(Boolean)
	const slugs = new Set(paths.filter((p) => pr || p.startsWith("skills/")).map(skillFolder))
	if (pr && slugs.size !== 1) throw Error("One package required")
	const reports = []
	const summary = ["## Verify package skills", "", "| Package | Entry | Releases | Result |", "|---|---|---|---|"]
	for (const slug of slugs) {
		const files = readSkillFolder(head, slug)
		const entries = parseSkillFiles(files)
		const before = start ? readSkillFolder(start, slug) : {}
		if (pr && canonicalSkillJson(before) !== canonicalSkillJson(readSkillFolder(base, slug)))
			throw Error("Same package changed on main")
		const old = parseSkillFiles(before)
		if (old.length && entries.length && skillPackageKey(old[0]!) !== skillPackageKey(entries[0]!))
			throw Error("Identity changed")

		// Keep an unavailable registry visible as an unrun result on every affected entry.
		const versions =
			entries.length && Date.now() < deadline ? await publishedVersions(entries[0]!).catch(() => []) : []
		const results = await verifySkillBatch(
			entries.map((entry) => ({ entry, versions })),
			deadline,
		)
		for (const result of results) {
			summary.push(
				"| " +
					slug +
					" | " +
					result.id +
					" | " +
					result.versions.join(", ") +
					" | " +
					result.status +
					(result.at ? " at " + result.at : "") +
					" |",
			)
			if (result.status !== "passed") process.exitCode = 1
		}
		reports.push({ slug, tree: skillDigest(files), results })
	}
	const report = {
		repository: event.repository.id,
		run: Number(Bun.env.GITHUB_RUN_ID),
		attempt: Number(Bun.env.GITHUB_RUN_ATTEMPT),
		event: Bun.env.GITHUB_EVENT_NAME,
		pr: pr?.number ?? null,
		head,
		base,
		toolchain: "bun-1.4.4-ts-5.9.3",
		reports,
	}
	await Bun.write("report.json", canonicalSkillJson(report))
	await Bun.write(Bun.env.GITHUB_STEP_SUMMARY!, summary.join("\n") + "\n")
}
if (import.meta.main) {
	try {
		await verifySkillTree()
	} finally {
		await removeCheckImages()
	}
}
