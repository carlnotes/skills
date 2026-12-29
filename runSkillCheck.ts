import type { SkillEntry, SkillCheck } from "./packageSkills"
import { verifiedSkillEntry } from "./renderSkillFiles"
import ts from "typescript"
import { randomUUID } from "node:crypto"

const checkImages = new Map<string, Promise<string>>()
const checkImagePrefix = "package-proof-" + randomUUID()
export async function removeCheckImages() {
	for (const result of checkImages.values()) {
		const id = await result.catch(() => null)
		if (id) await Bun.spawn(["docker", "image", "rm", id], { stdout: "ignore", stderr: "ignore" }).exited
	}
	checkImages.clear()
}

// Build a fresh install for this run and this exact release.
async function buildCheckImage(name: string, pin: string) {
	const image = checkImagePrefix + ":" + checkImages.size
	const build = Bun.spawn(
		[
			"docker",
			"build",
			"--no-cache",
			"--build-arg",
			"PACKAGE=" + name,
			"--build-arg",
			"VERSION=" + pin,
			"--tag",
			image,
			".",
		],
		{ stdout: "ignore", stderr: "ignore", timeout: 120000 },
	)
	if ((await build.exited) !== 0) throw Error("Install unavailable")
	return image
}
function getCheckImage(name: string, pin: string) {
	const key = name + "@" + pin
	if (!checkImages.has(key)) checkImages.set(key, buildCheckImage(name, pin))
	return checkImages.get(key)!
}

// Refuse computed property tricks, alternate imports and unconditional throws.
export function validateSkillProgram(code: string) {
	const file = ts.createSourceFile("case.ts", code, ts.ScriptTarget.Latest, true)
	const names = new Set<string>()
	const imported = new Set<string>()
	const used = new Set<string>()
	const globals = new Set([
		"JSON",
		"Object",
		"Array",
		"Boolean",
		"Number",
		"String",
		"URL",
		"URLSearchParams",
		"Request",
		"Response",
		"Headers",
		"FormData",
		"Map",
		"Set",
		"Promise",
		"Uint8Array",
		"Infinity",
		"NaN",
		"undefined",
		"Error",
		"TypeError",
		"RegExp",
		"TextEncoder",
		"TextDecoder",
		"Symbol",
		"BigInt",
		"unknown",
	])
	function visit(node: ts.Node) {
		if (ts.isImportClause(node) && node.name) imported.add(node.name.text)
		if (ts.isImportSpecifier(node) || ts.isNamespaceImport(node)) imported.add(node.name.text)
		if (
			ts.isVariableDeclaration(node) ||
			ts.isParameter(node) ||
			ts.isBindingElement(node) ||
			ts.isFunctionDeclaration(node) ||
			ts.isTypeAliasDeclaration(node) ||
			ts.isTypeParameterDeclaration(node)
		) {
			if (node.name && ts.isIdentifier(node.name)) names.add(node.name.text)
		}
		ts.forEachChild(node, visit)
	}
	visit(file)
	function inspect(node: ts.Node, depth = 0) {
		if (ts.isIdentifier(node)) {
			const parent = node.parent
			const label =
				(ts.isPropertyAccessExpression(parent) && parent.name === node) ||
				// Treat the right side of a qualified type as a member, keeping the receiver bound.
				(ts.isQualifiedName(parent) && parent.right === node) ||
				(ts.isPropertyAssignment(parent) && parent.name === node) ||
				ts.isImportSpecifier(parent) ||
				ts.isImportClause(parent) ||
				ts.isNamespaceImport(parent) ||
				(ts.isPropertySignature(parent) && parent.name === node)
			if (!label) {
				if (!globals.has(node.text) && !names.has(node.text) && !imported.has(node.text))
					throw Error("Unknown binding")
				used.add(node.text)
			}
		}
		if (
			(ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) ||
			node.kind === ts.SyntaxKind.ThisKeyword ||
			node.kind === ts.SyntaxKind.SuperKeyword ||
			ts.isClassDeclaration(node) ||
			ts.isClassExpression(node) ||
			ts.isWithStatement(node) ||
			ts.isLabeledStatement(node)
		)
			throw Error("Invalid program")
		if (
			ts.isExportAssignment(node) &&
			!(
				ts.isArrowFunction(node.expression) &&
				node.expression.parameters.length === 0 &&
				node.expression.modifiers?.some((mod) => mod.kind === ts.SyntaxKind.AsyncKeyword)
			)
		)
			throw Error("Expected one async example")
		if (
			ts.isReturnStatement(node) &&
			node.expression &&
			ts.isLiteralExpression(node.expression) &&
			ts.isBlock(node.parent) &&
			ts.isArrowFunction(node.parent.parent) &&
			ts.isExportAssignment(node.parent.parent.parent)
		)
			throw Error("Constant observation")
		if (
			depth > 48 ||
			(ts.isElementAccessExpression(node) && !ts.isNumericLiteral(node.argumentExpression)) ||
			ts.isImportEqualsDeclaration(node) ||
			ts.isImportTypeNode(node) ||
			ts.isMetaProperty(node) ||
			ts.isExportDeclaration(node) ||
			ts.isComputedPropertyName(node) ||
			ts.isRegularExpressionLiteral(node) ||
			ts.isDecorator(node) ||
			(ts.isThrowStatement(node) && !ts.isStringLiteral(node.expression)) ||
			(ts.isIdentifier(node) &&
				/^(?:constructor|prototype|process|eval|require|fetch|globalThis|Bun|console)$/.test(node.text))
		)
			throw Error("Unsafe expression")
		ts.forEachChild(node, (child) => inspect(child, depth + 1))
	}
	inspect(file)
	if (![...imported].some((binding) => used.has(binding))) throw Error("Unused package")
}

// Use an empty read-only container for every observation.
async function observeSkillExample(image: string, payload: object) {
	const id = checkImagePrefix + "-" + randomUUID()
	const args = [
		"docker",
		"run",
		"--name",
		id,
		"--rm",
		"-i",
		"--network=none",
		"--read-only",
		"--tmpfs",
		"/test/examples:rw,noexec,nosuid,nodev,size=1m,uid=65534,gid=65534",
		"--user=65534:65534",
		"--pids-limit=64",
		"--cpus=1",
		"--memory=512m",
		"--memory-swap=512m",
		"--cap-drop=ALL",
		"--security-opt=no-new-privileges",
		"--ulimit",
		"nofile=256:256",
		"--log-driver=none",
		image,
	]
	const job = Bun.spawn(args, {
		stdin: new TextEncoder().encode(JSON.stringify(payload)),
		stdout: "pipe",
		stderr: "ignore",
		timeout: 18000,
	})
	let result = ""
	try {
		for await (const chunk of job.stdout) {
			result += new TextDecoder().decode(chunk)
			if (result.length > 4096) throw Error("Output cap")
		}
		if ((await job.exited) !== 0 || !result.endsWith("\n") || result.trim().includes("\n"))
			throw Error("Unavailable")
		return JSON.parse(result)
	} finally {
		if (job.exitCode !== 0)
			await Bun.spawn(["docker", "rm", "-f", id], { stdout: "ignore", stderr: "ignore" }).exited
	}
}

// Preserve only the measured value or a bounded diagnostic sequence, never process output.
function boundedObservation(value: unknown): string {
	const text = typeof value === "string" ? value : JSON.stringify(value)
	if (typeof text !== "string" || text.length > 512 || /[\x00-\x1f]/.test(text))
		throw Error("Unavailable observation")
	return text
}

// Observe both examples without giving the sandbox the expected answer.
async function observePackageVersion(image: string, name: string, check: SkillCheck, before: boolean) {
	if (!("bad" in check)) {
		const actual = await observeSkillExample(image, { name, ...check })
		const passed =
			check.mode === "engines"
				? before
					? actual !== ">=" + check.minimum
					: actual === ">=" + check.minimum
				: actual === before
		return { bad: boundedObservation(actual), good: null, passed }
	}
	const sample = (code: string) => observeSkillExample(image, { mode: check.mode, name, code })
	const bad = await sample(check.bad)
	const good = before ? null : await sample(check.good)
	if (check.mode === "runtime") {
		if (typeof bad !== "string" || (!before && typeof good !== "string")) throw Error("Invalid observation")
		const passed = before ? bad === check.before : bad === check.after && good === check.corrected
		return { bad: boundedObservation(bad), good: before ? null : boundedObservation(good), passed }
	}
	if (
		!Array.isArray(bad) ||
		(!before && !Array.isArray(good)) ||
		[...bad, ...(good ?? [])].some((d) => !d.line || [2307, 7016, 2688].includes(d.code))
	)
		throw Error("Unavailable types")
	const passed = before
		? bad.length === 0
		: good.length === 0 &&
			bad.length === 1 &&
			bad[0].code === check.diagnostic &&
			bad[0].line === check.line &&
			bad[0].identifier === check.identifier
	return { bad: boundedObservation(bad), good: before ? null : boundedObservation(good), passed }
}

export function skillCheckVersions(entry: SkillEntry, versions: string[]) {
	const stable = versions.filter((v) => /^\d+\.\d+\.\d+$/.test(v)).sort((a, b) => Bun.semver.order(a, b))
	const inside = stable.filter((v) => Bun.semver.satisfies(v, entry.range))
	const first = inside[0],
		last = inside.at(-1)
	const previous = entry.changedAt ? stable[stable.indexOf(first!) - 1] : undefined
	if (!first || last !== entry.checkedThrough || (entry.changedAt && (!previous || entry.changedAt !== first)))
		throw Error("Release set changed")
	return [...new Set([previous, first, last].filter(Boolean))] as string[]
}

// Report genuine discrepancies separately from setup errors.
export async function verifySkillEntry(input: SkillEntry, versions: string[]) {
	const entry = verifiedSkillEntry(input)
	const { check, name, id } = entry
	if ("bad" in check) {
		try {
			validateSkillProgram(check.bad)
			validateSkillProgram(check.good)
		} catch {
			return { id, status: "unrun", versions: [] }
		}
	}
	let tested: string[] = []
	try {
		tested = skillCheckVersions(entry, versions)
		const observations = []
		for (const version of tested) {
			const image = await getCheckImage(name, version)
			const before = !Bun.semver.satisfies(version, entry.range)
			const observed = await observePackageVersion(image, name, check, before)
			observations.push({ version, ...observed })
		}
		const mismatch = observations.find((row) => !row.passed)
		if (mismatch) return { id, status: "failed", versions: tested, at: mismatch.version, observations }
		return { id, status: "passed", versions: tested }
	} catch {
		return { id, status: "unrun", versions: tested }
	}
}
