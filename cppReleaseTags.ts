// Read the releases of a C or C++ library from the tags of its repository, because no registry lists them.
// CarlNotes has the same rules in packages/pipeline/inspections/cppReleaseTags.ts.

// Match a version at the end of a tag, with one sign between all its numbers and perhaps a word for a finished
// release after it, as in curl-8_5_0, release-76-1 and v5.9.6-stable.
const versionTag = /^(.*?)(\d+([._-])\d+(?:\3\d+)*)(?:[-_.](?:final|release|stable))?$/i
// Accept two to four numbers. A single number, a commit and a prerelease name no version.
const stableVersion = /^\d{1,12}(?:\.\d{1,12}){1,3}$/
// Match a date, which is no version. It starts with its year or ends in it, as in v2024-07-02 and WAMR-12-30-2021.
const date = /^(?:\d{4}-|\d{1,2}-\d{1,2}-(?:19|20)\d\d$)/
// Match a word for a release and the letter v, as in release-2.1.12 and VER-2-13-3.
const releaseWord = /^(?:releases?|rel|r|version|ver)?v?$/

// Return the version that a tag ends in and the text before it, without the repository's name and a word for a release.
// That text is empty for most libraries.
export function toCppVersionTag(tag: string, repository: string) {
	if (tag.length > 200) return
	const [, writtenPrefix = "", numbers = ""] = versionTag.exec(tag) ?? []
	const version = numbers.replace(/[_-]/g, ".")
	if (!stableVersion.test(version) || date.test(numbers)) return
	// A number before the version can be a part of it.
	const prefix = toPlainName(writtenPrefix).replace(toPlainName(repository), "")
	if (/\d/.test(prefix)) return
	return { version, prefix: releaseWord.test(prefix) ? "" : prefix }
}
function toPlainName(name: string) {
	return name.toLowerCase().replace(/[^a-z\d]/g, "")
}

// Name the tag of a release and the commit that it leads to.
export type CppRelease = { tag: string; revision: string }
type VersionTag = CppRelease & { version: string; prefix: string }
// List the releases by their version.
export function cppReleases(tagLines: string, name: string): Map<string, CppRelease> {
	const repository = name.split("/").at(-1)!
	const tags = [...readTags(tagLines)].flatMap(([tag, revision]) => {
		const match = toCppVersionTag(tag, repository)
		return match ? [{ ...match, tag, revision }] : []
	})
	// Leave out a version whose tags name two commits.
	const releases = new Map<string, CppRelease>()
	for (const [version, versionTags] of Map.groupBy(findLibraryTags(tags), (tag) => tag.version)) {
		const { tag, revision } = versionTags.at(-1)!
		if (versionTags.every((versionTag) => versionTag.revision === revision))
			releases.set(version, { tag, revision })
	}
	return releases
}

// Find the tags of the library that a repository is about. A repository can hold several libraries, and each of them
// writes its own text before its versions. Take the tags without such a text. If more than half of all tags have one
// text and a newer version, take those, because a library can change how it writes its tags.
function findLibraryTags(tags: VersionTag[]): VersionTag[] {
	const tagsByPrefix = Map.groupBy(tags, ({ prefix }) => prefix)
	const plainTags = tagsByPrefix.get("") ?? []
	const mostTags = [...tagsByPrefix.values()].find(({ length }) => length > tags.length / 2) ?? plainTags
	return compareVersions(newestVersion(mostTags), newestVersion(plainTags)) > 0 ? mostTags : plainTags
}
function newestVersion(tags: VersionTag[]) {
	return tags.map(({ version }) => version).reduce((a, b) => (compareVersions(a, b) < 0 ? b : a), "")
}
// Order two versions by their numbers. A missing number counts as 0.
function compareVersions(first: string, second: string) {
	const [firstNumbers, secondNumbers] = [first, second].map((version) => version.split(".").map(Number))
	for (const index of [0, 1, 2, 3]) {
		const difference = (firstNumbers![index] ?? 0) - (secondNumbers![index] ?? 0)
		if (difference) return difference
	}
	return 0
}

// Read the commit of each tag. An annotated tag has a second line with the commit that it names.
export function readTags(tagLines: string) {
	const tags = new Map<string, string>()
	for (const line of tagLines.split("\n")) {
		const match = line.match(/^([a-f0-9]{40})\trefs\/tags\/(\S+?)(?:\^\{\})?$/)
		if (match) tags.set(match[2]!, match[1]!)
	}
	return tags
}
