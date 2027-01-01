// Accept versions only. A tag, an alias, a path and an address could install another package.
export function isVersionRange(range: unknown): range is string {
	if (typeof range !== "string" || range.length > 200) return false
	const versions = range
		.replace(/\|\||\s-\s/g, " ")
		.replace(/([~^<>=])\s+/g, "$1")
		.trim()
		.split(/\s+/)
	return versions.every((item) =>
		/^(?:[~^]|[<>]=?|=)?v?(?:\d+|[xX*])(?:\.(?:\d+|[xX*])){0,2}(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(
			item,
		),
	)
}
