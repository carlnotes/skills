import { releaseCommits } from "./swiftGraph"
import { swiftRepository } from "./swiftPackage"

// Never use checkout, helpers, hooks, submodules or inherited credentials.
export function readGit(args: string[], cwd?: string) {
	const result = Bun.spawnSync(
		[
			"git",
			"-c",
			"core.hooksPath=/dev/null",
			"-c",
			"http.followRedirects=false",
			"-c",
			"credential.helper=",
			"-c",
			"fetch.fsckObjects=true",
			...args,
		],
		{
			cwd,
			env: {
				PATH: Bun.env.PATH,
				GIT_CONFIG_GLOBAL: "/dev/null",
				GIT_CONFIG_NOSYSTEM: "1",
				GIT_ALLOW_PROTOCOL: "https",
				GIT_TERMINAL_PROMPT: "0",
			},
			timeout: 60000,
			maxBuffer: 8 * 1024 * 1024,
			stderr: "ignore",
		},
	)
	if (result.exitCode !== 0) throw Error("Unavailable Git input")
	return result.stdout.toString()
}

export function swiftTagCommits(name: string, dependency = false) {
	if (!name || swiftRepository(name) !== name) throw Error("Invalid public repository")
	return releaseCommits(readGit(["ls-remote", "--tags", "https://" + name + ".git"]), dependency)
}

// Select only dependency commits that existed when the root was committed.
// Keep metadata outside the exported mirrors and never fetch their trees.
export function dependencyReleasesThrough(
	name: string,
	tags: Map<string, string>,
	rootCommitTime: number,
	folder: string,
) {
	const commits = [...new Set(tags.values())]
	if (!commits.length || commits.length > 512 || !Number.isSafeInteger(rootCommitTime))
		throw Error("Release history limit")
	readGit(["init", "--bare", "--template=", folder])
	readGit(
		[
			"fetch",
			"--depth=1",
			"--no-tags",
			"--no-recurse-submodules",
			"--filter=tree:0",
			"https://" + name + ".git",
			...commits,
		],
		folder,
	)
	const dates = readGit(["rev-list", "--timestamp", "--no-walk=unsorted", ...commits], folder)
	return commitsThrough(tags, dates, rootCommitTime)
}

// Compare commit timestamps, including an exact tie, independently of tag order.
export function commitsThrough(tags: Map<string, string>, dates: string, rootCommitTime: number) {
	const availableCommits = new Set<string>()
	for (const line of dates.trim().split("\n")) {
		const [seconds, revision] = line.split(" ")
		if (revision && Number(seconds) <= rootCommitTime) availableCommits.add(revision)
	}
	return new Map([...tags].filter(([, revision]) => availableCommits.has(revision)))
}
