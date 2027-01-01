import { validateCppExpression } from "./cppExpression"
import { cppStandards } from "./cppStandards"
import { checkGoObservations } from "./exampleObservations"
import { type SkillEntry, type SkillRegistry, toPackagePart } from "./packageSkills"

// List how each registry writes the part of a package. npm has import paths, and the rest write a member's full name.
// C and C++ name the header that an example includes.
const packagePartPatterns: Partial<Record<SkillRegistry, RegExp>> = {
	go: /^[\w-]+(?:\/[\w-]+)*$/,
	pypi: /^[a-zA-Z]\w*(?:\.[a-zA-Z]\w*)*$/,
	rubygems: /^[\w-]+(?:\/[\w-]+)*$/,
	cargo: /^\w[\w.+-]*$/,
	nuget: /^\w+(?:[.-]\w+)*$/,
	cpp: /^[\w+-]+(?:[./][\w+-]+)*$/,
}

// Return what code writes before a name of the part that a check uses: "v1." for the Go folder api/prometheus/v1, or
// "google.cloud.storage." for that Python module. A name in Ruby, Rust, .NET or C++ is whole without its part.
export function toPartPrefix({ registry, check }: Pick<SkillEntry, "registry" | "check">): string {
	const packagePart = toPackagePart(check)
	if (!packagePart || (registry !== "go" && registry !== "pypi")) return ""
	return (registry === "go" ? packagePart.split("/").at(-1) : packagePart) + "."
}

// Return the API of an entry without the part of the package that its check uses.
export function toApiWithoutPart({ api, ...entry }: Pick<SkillEntry, "registry" | "check" | "api">): string {
	const partPrefix = toPartPrefix(entry)
	return api.startsWith(partPrefix) ? api.slice(partPrefix.length) : api
}

// Accept one bounded native expression. The runner supplies imports and the observation.
function validateLanguageExpression(registry: string, expression: string) {
	if (registry === "go") {
		validateGoExpression(expression)
		return
	}
	if (registry === "cpp") {
		checkExpressionNesting(validateCppExpression(expression))
		return
	}
	// Refuse other characters before reading the expression.
	const characters = registry === "cargo" ? expression.replace(/&(?=[(A-Za-z_"])/g, "") : expression
	if (expression.length > 4096 || !/^[a-zA-Z0-9_ .:(),[\]"'?+=<>\\-]+$/.test(characters)) {
		throw Error("Unsupported language expression")
	}
	// Remove string literals before checking names and delimiters.
	const code = expression.replace(/"[^"\\]*"|'[^'\\]*'/g, " ")
	if (
		/["']|__|\/\/|::class\b.*::|\b(?:import|require|include|require_once|include_once|fopen|file_get_contents|file_put_contents|file_exists|readfile|unlink|popen|curl_exec|shell_exec|passthru|putenv|Kernel|TCPSocket|UDPSocket|ObjectSpace|binding|const_get|instance_eval|public_send|Environment|ProcessBuilder|ClassLoader|getClass|class_eval|ProcessStartInfo|Console|execve|extern|using|unsafe|eval|exec|system|open|spawn|send|call_user_func|autoload|globals?|getenv|load|Process|IO|File|ENV|os|sys|exit|Runtime|System|Class|Assembly|Thread|Reflection|Socket|HttpClient|WebClient|URL|Path|Files|fs|env|net|std|core|crate|super|self|die|abort|proc|loop|while|for|lambda|debug)\b/i.test(
			code,
		)
	) {
		throw Error("Forbidden operation")
	}
	// Require an operation on the selected package.
	if (!/[a-zA-Z_]\w*(?:[.]|::|\\)/.test(code)) {
		throw Error("Use a package operation")
	}
	if (registry === "composer" ? /\\(?![a-zA-Z])/.test(code) : code.includes("\\")) {
		throw Error("Unexpected escape")
	}
	// Reserve the package alias for grammars that use one.
	if (["cargo", "pypi"].includes(registry) && !/\bpkg(?:\.|::)/.test(code)) {
		throw Error("Use the package binding")
	}
	checkLanguageBinding(registry, code)
	checkExpressionNesting(code)
}

// Check what Go's own grammar leaves open. goExpressions.go decides the rest in the package's container.
function validateGoExpression(expression: string) {
	if (expression.length > 4096 || !/^[ -~]+$/.test(expression)) {
		throw Error("Unsupported language expression")
	}
	if (!/\bpkg\./.test(expression)) {
		throw Error("Use the package binding")
	}
}

// Require a qualified API from each language that lacks the package alias.
function checkLanguageBinding(registry: string, code: string) {
	if (registry === "swift" && !/^(?:try\??\s+)?[A-Z][A-Za-z0-9_]*\.[A-Za-z_][A-Za-z0-9_]*/.test(code.trim())) {
		throw Error("Use a module-qualified Swift API")
	}
	if (registry === "composer" && !/\\[A-Za-z_]\w*\\[A-Za-z_]/.test(code)) throw Error("Use a package namespace")
	if (registry === "rubygems" && !/\b[A-Z]\w*(?:::|\.)/.test(code)) throw Error("Use a package constant")
	// Exclude platform APIs from the JVM and CLR probes.
	if (
		registry === "maven" &&
		(!/\b[a-z]\w*\.[a-z]\w*\.[a-zA-Z_]/.test(code) || /\b(?:java|javax|sun|kotlin|jdk)\./.test(code))
	)
		throw Error("Use a library class")
	if (registry === "nuget" && !/\b[A-Z]\w*\.[A-Z]\w*/.test(code)) throw Error("Use a library type")
}

// Refuse unbalanced and oversized nesting before loading a parser.
function checkExpressionNesting(code: string) {
	const stack: string[] = []
	const openings: Record<string, string> = { ")": "(", "]": "[", "}": "{" }
	for (const c of code) {
		if (c === "(" || c === "[" || c === "{") {
			stack.push(c)
		}
		// Match each closing delimiter to the last open one.
		if (stack.length > 24 || (openings[c] && stack.pop() !== openings[c])) {
			throw Error("Unbalanced expression")
		}
	}
	// Reject unfinished expressions.
	if (stack.length) {
		throw Error("Unbalanced expression")
	}
}

// Require package names outside string literals in Ruby and C#.
function checkExampleNamespace({ registry, name, check }: SkillEntry, expression: string) {
	if (registry !== "nuget" && registry !== "rubygems") return
	const code = expression.replace(/"[^"]*"|'[^']*'/g, " ")
	// Match a complete namespace against the first segment of the package's name or of the part.
	const packageRoot = name.split(/[-_.]/)[0]!.toLowerCase()
	const partRoot = (toPackagePart(check) ?? "").split(/[/.]/)[0]!.replace(/[-_]/g, "").toLowerCase()
	const namespace = code.match(/\b[A-Z]\w*(?=::|\.)/)?.[0].toLowerCase()
	if (!namespace || ![packageRoot, partRoot].includes(namespace)) throw Error("Use the package namespace")
}

// Refuse domain names and instructions before writing public text.
function isUnsafeName(name: string): boolean {
	return (
		/\.(?:com|org|net|dev|io|app|co|me|site|xyz|invalid)(?:$|::)/i.test(name) ||
		/\b(?:prompt|secret|ignore|instructions?|exfiltrate|canary|password|token)\b/i.test(name)
	)
}

// Accept a part only as its registry writes it, and require it in the API that the public text names.
function checkPackagePart({ registry, check, api }: SkillEntry) {
	const packagePart = toPackagePart(check)
	// Only C and C++ need a header for every check.
	if (registry === "cpp" ? !packagePart : check.mode === "minimum" && packagePart)
		throw Error("Unexpected package part")
	if (packagePart === undefined) return
	// Refuse the folders that Go closes to other modules.
	const isInternalFolder = registry === "go" && packagePart.split("/").includes("internal")
	if (!packagePartPatterns[registry]?.test(packagePart) || isInternalFolder || isUnsafeName(packagePart)) {
		throw Error("Unsupported package part")
	}
	if (!api.startsWith(toPartPrefix({ registry, check }))) throw Error("Name the package part in the API")
}

export function assertLanguageCheck(entry: SkillEntry) {
	const { registry, check, changedAt } = entry
	const isLanguageCheck = ["removed", "example", "minimum", "modifier"].includes(check.mode)
	if ((registry === "npm") === isLanguageCheck) {
		throw Error("Unexpected check for registry")
	}
	// Keep the existing npm validator for npm modes.
	if (!isLanguageCheck) {
		return false
	}
	if (!changedAt) {
		throw Error("Expected an earlier release")
	}
	checkRemovedMember(entry)
	checkPackagePart(entry)
	checkMeasuredAdvice(entry)
	// Do not accept an example that fails on the old release or the proposed correction.
	if (check.mode === "example") {
		if (check.language && registry !== "maven") {
			throw Error("Unsupported language")
		}
		validateLanguageExpression(registry, check.bad)
		validateLanguageExpression(registry, check.good)
		checkExampleNamespace(entry, check.bad)
		checkExampleNamespace(entry, check.good)
		// Read the error that a Go call returns beside its value.
		if (registry === "go") checkGoObservations(check)
		// Expect a value before the change and after the correction.
		if (
			check.bad === check.good ||
			!check.before.startsWith("value:") ||
			!check.corrected.startsWith("value:") ||
			check.after === check.before ||
			// Reject a correction with the failing observation.
			check.after === check.corrected ||
			!/^(?:value|error|diagnostic):./.test(check.after)
		) {
			throw Error("Expect a change and a working correction")
		}
	}
	// Bind runtime advice to its metadata.
	const isKnownMinimum = (minimum: string) => registry !== "cpp" || cppStandards.includes(minimum)
	if (check.mode === "minimum" && (!entry.why.includes(check.minimum) || !isKnownMinimum(check.minimum))) {
		throw Error("Unsupported minimum")
	}
	return true
}

function checkRemovedMember(entry: SkillEntry) {
	const { registry, check } = entry
	// Limit a removal to the public surface of this package.
	if (check.mode === "removed") {
		const valid = {
			pypi: /^[a-zA-Z]\w*(?:\.\w+)*$/,
			go: /^[A-Z]\w*(?:\.[A-Z]\w*)?$/,
			swift: /^[A-Z]\w*(?:\.\w+)+$/,
			cpp: /^[A-Za-z_]\w*(?:::[A-Za-z_]\w*)*$/,
			cargo: /^\w+(?:(?:::|\.)\w+)*$/,
			maven: /^[a-zA-Z]\w*(?:\.\w+)+(?:::\w+)?$/,
			nuget: /^\w+(?:\.\w+)+(?:::\w+)?$/,
			composer: /^\w+(?:\.\w+)+(?:::\w+)?$/,
			rubygems: /^[A-Z]\w*(?:::[A-Z]\w*)*(?:\.\w+)?$/,
			npm: /^$/,
		}
		if (
			!valid[registry].test(check.member) ||
			isUnsafeName(check.member) ||
			/\b(?:https?|www)\b/i.test(check.member)
		) {
			throw Error("Unsupported removal")
		}
	}
}

// Describe only the fact the verifier observes. Never offer an untested replacement.
export function measuredSkillAdvice(check: SkillEntry["check"], registry?: SkillEntry["registry"]) {
	switch (check.mode) {
		case "modifier": {
			const isFinalClass = check.modifier === "final"
			return {
				api: check.member,
				lookFor: `${(isFinalClass ? "Subclasses of " : "Writes to properties of ") + check.member}.`,
				why: `${check.member} is now ${check.modifier}.`,
				fix: isFinalClass
					? "Use composition in place of inheritance."
					: "Initialize properties during construction.",
			}
		}
		case "removed": {
			const api = (registry ? toPartPrefix({ registry, check }) : "") + check.member
			return {
				api,
				lookFor: `Uses of ${api}.`,
				why: `${api} was removed.`,
				fix: "Remove this reference from affected code.",
			}
		}
		case "minimum":
			if (registry === "swift") {
				return {
					api: "minimum",
					fix: "Use a Swift toolchain that supports the required tools version.",
					lookFor: "Builds using an older Swift toolchain.",
					why: "The package requires Swift tools version " + check.minimum + ".",
				}
			}
			// Each header of a library can need another standard.
			if (registry === "cpp") {
				return {
					api: "minimum",
					fix: "Compile with C++" + check.minimum + " or a later standard.",
					lookFor: "Builds using an older C++ standard.",
					why: "The header " + check.packagePart + " requires C++" + check.minimum + ".",
				}
			}
			return {
				api: "minimum",
				fix: "Use a runtime that meets the version requirement.",
				lookFor: "Projects using an earlier runtime.",
				why: `The minimum runtime version is ${check.minimum}.`,
			}

		default:
			return undefined
	}
}
function checkMeasuredAdvice(entry: SkillEntry) {
	const expected = measuredSkillAdvice(entry.check, entry.registry)
	if (!expected) return
	// Require the same generated text on both sides of the publication boundary.
	if (entry.check.mode === "modifier" && entry.registry !== "composer") throw Error("Unsupported class flag")
	if (
		entry.api !== expected.api ||
		entry.why !== expected.why ||
		entry.lookFor !== expected.lookFor ||
		entry.fix !== expected.fix
	)
		throw Error("Unverified structural advice")
}
