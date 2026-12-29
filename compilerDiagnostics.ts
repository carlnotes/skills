// Distinguish an error in the expression from an unavailable dependency or tool.
export function expressionDiagnostic(language: "go" | "kotlin" | "java" | "csharp", message: string) {
	const diagnostics = {
		go: [
			/^main\.go:\d+:\d+: (undefined|cannot use|not enough arguments|too many arguments|invalid operation)/,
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
	const code = errors.length === 1 && errors[0]!.match(allowed)?.[1]
	if (
		!code ||
		/class file for|classpath|inaccessible base|cannot access class|not referenced|missing dependency|could not import|module lookup disabled|bad class file|cant\.access/i.test(
			message,
		)
	)
		throw Error("Unconfirmed compiler error")
	return "diagnostic:" + code
}
