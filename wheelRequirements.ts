// Accept a wheel distribution and optional version constraints as one positional argument.
export function wheelDependency(spec: unknown) {
	if (
		typeof spec !== "string" ||
		spec.length > 512 ||
		!/^[a-zA-Z0-9][a-zA-Z0-9_.-]*(?:[ ,(<>=!~][0-9A-Za-z. ,<>=()!~_-]*)?$/.test(spec)
	)
		throw Error("Unsupported wheel dependency")
	return spec
}
