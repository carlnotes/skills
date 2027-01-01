// Distinguish an error in the expression from an unavailable dependency or tool.
export function expressionDiagnostic(language: "go" | "kotlin" | "java" | "csharp", message: string) {
	const diagnostics = {
		go: [
			// Go writes the name of a missing field or method before the word, and that of a missing function after it.
			/^(?:\.\/)?main\.go:\d+:\d+: (?:(undefined|cannot use|not enough arguments|too many arguments|invalid operation|unknown field)\b|.+ (undefined) \(type )/,
			/\.go:\d+:\d+:/,
		],
		kotlin: [
			/Proof\.kt:\d+:\d+: error: \[(UNRESOLVED_REFERENCE|ARGUMENT_TYPE_MISMATCH|TOO_MANY_ARGUMENTS|NO_VALUE_FOR_PARAMETER|INVISIBLE_REFERENCE|RETURN_TYPE_MISMATCH)\]/,
			/(?:^|:\s)error:\s/,
		],
		java: [
			/Proof\.java:\d+:\d+: (compiler\.err\.(?:cant\.apply\.symbol(?:s)?|report\.access|cant\.resolve\.location(?:\.args)?|prob\.found\.req|incompatible\.types)):/,
			/compiler\.err\./,
		],
		csharp: [/Proof\.cs\(\d+,\d+\): error (CS(?:1061|0117|1501|1503|0122|7036|0029|1729)):/, /error CS/],
	} as const
	const [allowed, anyError] = diagnostics[language]
	const errors = message.split("\n").filter((line) => anyError.test(line))
	const match = errors.length === 1 ? errors[0]!.match(allowed) : null
	const code = match?.[1] ?? match?.[2]
	// An error about a helper of goExample says nothing about the package.
	if (
		!code ||
		/(?:call|argument) to result(?:AndError)?\b|class file for|classpath|inaccessible base|cannot access class|not referenced|missing dependency|could not import|module lookup disabled|bad class file|cant\.access/i.test(
			message,
		)
	)
		throw Error("Unconfirmed compiler error")
	return "diagnostic:" + code
}

// Require one source-located error on the measured expression after the import control passes.
export function swiftDiagnostic(message: string, removed?: string) {
	const errors = [
		...new Set(message.split("\n").filter((line) => /^(?!\s*(?:\||\x60))[^|]*:\d+:\d+: error: /.test(line))),
	]
	const detail =
		errors.length === 1 && errors[0]!.match(/(?:^|\/)Sources\/Proof\/main\.swift:3:\d+: error: (.*)$/)?.[1]
	if (!detail || /no such module|failed to build|failed to load|missing required module/i.test(message))
		throw Error("Unconfirmed Swift error")
	// Match the obsolete spelling, including Swift's unavailable rename aliases.
	const missing = detail.match(
		/(?:has no member(?: named)?|no (?:type|member) named) '(\w+)'|^'(\w+)(?:\((?:\w+:)*\))?' has been renamed to '/,
	)
	if (!removed && /has no member '\w+\((?:\w+:)+\)'/.test(detail)) return "diagnostic:missingMember"
	if (missing && (!removed || removed.split(".").at(-1) === (missing[1] ?? missing[2])))
		return "diagnostic:missingMember"
	if (!removed) {
		if (/(?:incorrect|extraneous|missing) argument labels?/.test(detail)) return "diagnostic:argumentLabel"
		if (/cannot convert value of type/.test(detail)) return "diagnostic:argumentType"
		if (/missing argument for parameter/.test(detail)) return "diagnostic:missingArgument"
	}
	throw Error("Unrecognized Swift error")
}
