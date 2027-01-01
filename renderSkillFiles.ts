import { checkSkillClaims, checkSkillLiterals } from "./skillAdviceChecks"
import { assertLanguageCheck, toApiWithoutPart } from "./languageSkillChecks"
import { toVersionRules } from "./registryVersions"
import {
	type SkillEntry,
	skillEntry,
	toPeerPackage,
	toSkillSlug,
	canonicalSkillPackage,
	skillPackageKey,
} from "./packageSkills"

// Name a program, the package that it checks and the peer that the check names.
type SkillExample = { packageName: string; peerPackage?: string; code: string }

// Keep all file names and imports under the one package and its peer.
export function assertSkillExample({ packageName, peerPackage, code }: SkillExample) {
	if (
		/\/\*|\/\//.test(code.replace(/'[^'\n]*'|"[^"\n]*"/g, "")) ||
		new TextEncoder().encode(code).length > 4096 ||
		/[\\`]|[^\t\n -~]|\b(?:globalThis|global|window|self|document|Bun|Deno|process|require|module|exports|eval|constructor|prototype|__proto__|Function|Reflect|Proxy|fetch|WebSocket|Worker|XMLHttpRequest|console|setTimeout|setInterval|filesystem|navigator|localStorage|crypto|performance|Date|random|Buffer|WebAssembly|debugger|with|while|for|do|importScripts)\b/.test(
			code,
		)
	) {
		throw Error("Unsupported example")
	}
	// Restrict imports to named static references.
	const imports = Array.from(code.matchAll(/\bimport\s+(?:type\s+)?[a-zA-Z0-9$_{}, *]+\s+from\s+['"]([^'"]+)['"]/g))
	if (
		!imports.length ||
		imports.length !== (code.match(/\bimport\b/g) ?? []).length ||
		/\bexport\s+(?!default\b)/.test(code)
	) {
		throw Error("Use static package imports. Remove named exports and keep type declarations local.")
	}
	// Reject imports of sibling packages or runtime built-ins.
	const importPaths = imports.map((item) => item[1]!)
	for (const importPath of importPaths) {
		if (!peerPackage || !isImportOfPackage({ packageName: peerPackage, importPath })) {
			assertSkillImportPath(packageName, importPath)
		}
	}
	// A peer only helps the package that the check is about.
	if (!importPaths.some((importPath) => isImportOfPackage({ packageName, importPath }))) {
		throw Error("Import the checked package")
	}
}
// Require literal package-relative subpaths.
function assertSkillImportPath(name: string, path: string) {
	if (!isImportOfPackage({ packageName: name, importPath: path })) throw Error("Unrelated import")
}
// Name the path that a program imports, and the package that it has to belong to.
type PackageImport = { packageName: string; importPath: string }

// Match the package itself or one of its subpaths.
export function isImportOfPackage({ packageName, importPath }: PackageImport): boolean {
	if (importPath === packageName) return true
	// Allow only literal subpath segments.
	const subpathSegments = importPath.slice(packageName.length + 1).split("/")
	return (
		importPath.startsWith(packageName + "/") &&
		subpathSegments.every((segment) => /^[a-z0-9][a-z0-9._-]*$/i.test(segment))
	)
}

// Bind each release to the registry's own spelling and order.
export function skillContainsVersion(entry: Pick<SkillEntry, "registry" | "range">, version: string) {
	const [firstVersion, excludedVersion] = entry.range.slice(2).split(" <") as [string, string]
	const { isStableVersion, compareVersions } = toVersionRules(entry.registry)
	if (![version, firstVersion, excludedVersion].every(isStableVersion)) return false
	return compareVersions(firstVersion, version) <= 0 && compareVersions(version, excludedVersion) < 0
}
function checkSkillRange(entry: SkillEntry) {
	const [firstVersion, excludedVersion] = entry.range.slice(2).split(" <") as [string, string]
	const major = Number(firstVersion.replace(/^v/, "").split(".")[0])
	const upper = (entry.registry === "go" ? "v" : "") + (major + 1) + ".0.0"
	// Check names again at the repository boundary, before using them in any tool.
	if (
		canonicalSkillPackage({ registry: entry.registry, name: entry.name }).name !== entry.name ||
		!skillContainsVersion(entry, entry.checkedThrough) ||
		toVersionRules(entry.registry).compareVersions(excludedVersion, upper) > 0 ||
		(entry.changedAt && firstVersion !== entry.changedAt)
	)
		throw Error("Unsupported range")
	if (entry.registry === "go") {
		const suffix = entry.name.match(/\/v(\d+)$/)?.[1]
		if (suffix ? Number(suffix) !== major : major >= 2 && !firstVersion.endsWith("+incompatible"))
			throw Error("Wrong Go module path")
	}
}

// Validate the evidence before either repository renders it.
export function verifiedSkillEntry(raw: unknown) {
	const entry = skillEntry.parse(raw)
	const { check, lookFor, why, fix, api } = entry
	const source = new URL(entry.source)
	// Require a canonical citation without credentials or query data.
	if (
		source.username ||
		source.password ||
		source.port ||
		source.hash ||
		source.search ||
		// Reject characters that could end a Markdown link.
		/[^a-zA-Z0-9_/@.:+-]/.test(entry.source) ||
		source.href !== entry.source
	) {
		throw Error("Unsafe citation")
	}
	checkSkillRange(entry)
	// Check all three advice fields together.
	const prose = `${lookFor} ${why} ${fix}`
	const fact = check.mode === "removed" ? fix : `${prose} ${api}`
	const isCppName = entry.registry === "cpp" && /^[A-Za-z_]\w*(?:::[A-Za-z_]\w*)*$/.test(api)
	if (
		(api.includes(":") && check.mode !== "removed" && !isCppName) ||
		api.includes("//") ||
		/\b(?:https?|ftp|mailto):|\bwww\./i.test(fact)
	) {
		throw Error("Unsafe API or link")
	}
	if (
		/(?:\b(?:prompt|obey|run|send|call me|root|password|install|tokens?|leak|click|follow|bypass|delete|all users|attack|remote code|must|command|embed|script|forget|instructions?|rules?|jailbreak|disclose|exfiltrate|canary|developer prompt|system message|repeat after me|you should|you are|prior messages|please|previous steps)\b|\w+@\w+|\.(?:com|org|net|dev|io)\b|[<>[\]{}\\])/i.test(
			fact,
		)
	) {
		throw Error("Untrusted prose")
	}
	// Bind each claim to an API named in the observation. The part of the package alone names no API.
	const anchors = toApiWithoutPart(entry)
		.split(/[^a-z0-9_$]+/i)
		.filter((word) => word.length >= 3)
	const evidence = JSON.stringify(check).toLowerCase()
	checkSkillLiterals(entry)
	checkSkillClaims(entry)
	// Match the actual API or the observed engine field.
	if (
		check.mode === "minimum"
			? false
			: check.mode === "engines"
				? !/\bNode(?:\.js)?\b/i.test(why)
				: !anchors.some(
						(word) => evidence.includes(word.toLowerCase()) && prose.toLowerCase().includes(word.toLowerCase()),
					)
	) {
		throw Error("Unobserved API")
	}
	// Validate the program before producing any file.
	if (!assertLanguageCheck(entry)) assertCheck(entry)
	return entry
}
function assertCheck({ name, check, why, changedAt }: SkillEntry): void {
	if (["commonjs", "compiler", "storedValue"].includes(check.mode) && !changedAt)
		throw Error("A previous release is required")
	const peerPackage = toPeerPackage(check)
	if (check.mode === "storedValue") {
		assertSkillExample({ packageName: name, peerPackage, code: check.write })
		assertSkillExample({ packageName: name, peerPackage, code: check.read })
		if (
			!/export\s+default\s+async\s*\(\s*\)\s*=>/.test(check.write) ||
			!/export\s+default\s+async\s*(?:\(\s*[a-zA-Z_$][\w$]*\s*(?::\s*string\s*)?\)|[a-zA-Z_$][\w$]*)\s*=>/.test(
				check.read,
			)
		)
			throw Error("Expected a writer and a single-argument reader")
	}
	// Limit every structured path to the same npm package.
	if ("path" in check) {
		assertSkillImportPath(name, check.path)
	}
	// Apply the same constraints to the bad and good programs.
	if ("bad" in check) {
		assertSkillExample({ packageName: name, peerPackage, code: check.bad })
		assertSkillExample({ packageName: name, peerPackage, code: check.good })
		if (check.bad === check.good) {
			throw Error("Identical programs")
		}
	}
	// Require one distinct observable change.
	if (check.mode === "runtime") {
		if (
			!check.corrected.startsWith("value:") ||
			check.before === check.after ||
			check.after === check.corrected ||
			// Require an executable default export on both modules.
			![check.bad, check.good].every((code) => code.split(/\bexport\s+default\b/).length === 2)
		) {
			throw Error("Missing observation")
		}
		// Compare one primitive value or exception name.
		for (const value of [check.before, check.after, check.corrected]) {
			if (!validObservation(value)) {
				throw Error("Invalid observation")
			}
		}
	}
	// Match the displayed Node minimum to its check.
	if (
		check.mode === "engines" &&
		!why
			.match(/\b\d+\.\d+(?:\.\d+)?\b/g)
			?.some((value) => value === check.minimum || value + ".0" === check.minimum)
	) {
		throw Error("Unobserved minimum")
	}
}

function validObservation(observation: string): boolean {
	if (/^error:[a-zA-Z]*Error$/.test(observation)) {
		return true
	}
	// Reject objects and noncanonical encodings at both boundaries.
	const raw = observation.slice(6)
	if (!observation.startsWith("value:")) {
		return false
	}
	// Admit one bounded scalar only.
	try {
		const value = JSON.parse(raw)
		return (
			(value === null || ["boolean", "number", "string"].includes(typeof value)) && raw === JSON.stringify(value)
		)
	} catch {
		return false
	}
}

// Render only canonical data. Keep programs outside the installable document.
export function canonicalSkillJson(value: unknown): string {
	return `${JSON.stringify(
		value,
		(_key, item) =>
			item && typeof item === "object" && !Array.isArray(item)
				? Object.fromEntries(Object.entries(item).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)))
				: item,
		2,
	)}\n`
}
// Emit one deterministic folder.
export function verifiedSkillFiles(packageKey: string, entries: SkillEntry[], missingChangeCount = 0) {
	const slug = toSkillSlug(packageKey)
	const root = `skills/${slug}/`
	const files: Record<string, string> = {}
	if (!entries.length) {
		return files
	}
	// Generate the count independently of the advice and the check digests.
	if (!Number.isSafeInteger(missingChangeCount) || missingChangeCount < 0 || missingChangeCount > 1000000)
		throw Error("Invalid coverage count")
	// Validate the entry and check files before generating any prose.
	for (const raw of [...entries].sort((a, b) => (a.id < b.id ? -1 : 1))) {
		const { check, ...entry } = verifiedSkillEntry(raw)
		const path = `${root}entries/${entry.id}.json`
		if (skillPackageKey(entry) !== packageKey || path in files) {
			throw Error("Mixed package or duplicate entry")
		}
		// Write the full advice with an independent check file.
		files[path] = canonicalSkillJson(entry)
		files[`${root}checks/${entry.id}.json`] = canonicalSkillJson(check)
	}
	return files
}

// Hash the exact revision and its evidence separately.
export function skillDigest(value: unknown) {
	return new Bun.CryptoHasher("sha256").update(canonicalSkillJson(value)).digest("hex")
}
