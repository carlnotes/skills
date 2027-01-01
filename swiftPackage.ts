// Disallow branch names, bare revisions, prereleases and ambiguous leading zeroes.
export function swiftVersion(tag: string): string | undefined {
	return /^v?(?:0|[1-9]\d{0,8})\.(?:0|[1-9]\d{0,8})\.(?:0|[1-9]\d{0,8})$/.test(tag)
		? tag.replace(/^v/, "")
		: undefined
}
