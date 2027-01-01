import { readGit, readTagLines } from "./gitReader"
import { releaseCommits } from "./swiftGraph"

export function swiftTagCommits(name: string, dependency = false) {
	return releaseCommits(readTagLines(name), dependency)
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
