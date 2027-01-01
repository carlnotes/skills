// Read the releases of a C or C++ library from the tags of its repository, because no registry lists them.
// CarlNotes has the same rules in packages/pipeline/inspections/cppReleaseTags.ts.

// Match a version at the end of a tag, with one sign between all its numbers and perhaps a word for a finished
// release after it, as in curl-8_5_0, release-76-1 and v5.9.6-stable.
const versionTag = /^(.*?)(\d+([._-])\d+(?:\3\d+)*)(?:[-_.](?:final|release|stable))?$/i
// Accept two to four numbers. A single number, a commit and a prerelease name no version.
const stableVersion = /^\d{1,12}(?:\.\d{1,12}){1,3}$/
// Match a word for a release and the letter v, as in release-2.1.12 and VER-2-13-3.
const releaseWord = /^(?:releases?|rel|r|version|ver)?v?$/

// Return the version that a tag ends in and the text before it, without the repository's name and a word for a release.
// That text is empty for most libraries.
export function toCppVersionTag(tag: string, repository: string) {
	if (tag.length > 200) return
	const [, writtenPrefix = "", numbers = ""] = versionTag.exec(tag) ?? []
	const version = numbers.replace(/[_-]/g, ".")
	// A date such as v2024-07-02 is no version.
	if (!stableVersion.test(version) || /^\d{4}-/.test(numbers)) return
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
// List the releases by their version. A repository can hold several libraries, and each of them writes its own text
// before its versions. Take the library without such a text, or the only one. Return nothing if neither exists.
export function cppReleases(tagLines: string, name: string): Map<string, CppRelease> {
	const repository = name.split("/").at(-1)!
	const tags = [...readTags(tagLines)].flatMap(([tag, revision]) => {
		const match = toCppVersionTag(tag, repository)
		return match ? [{ ...match, tag, revision }] : []
	})
	const prefixes = new Set(tags.map(({ prefix }) => prefix))
	const [firstPrefix] = prefixes
	const libraryPrefix = prefixes.has("") || prefixes.size > 1 ? "" : firstPrefix
	const libraryTags = tags.filter(({ prefix }) => prefix === libraryPrefix)
	// Leave out a version whose tags name two commits.
	const releases = new Map<string, CppRelease>()
	for (const [version, versionTags] of Map.groupBy(libraryTags, (tag) => tag.version)) {
		const { tag, revision } = versionTags.at(-1)!
		if (versionTags.every((versionTag) => versionTag.revision === revision))
			releases.set(version, { tag, revision })
	}
	return releases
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
