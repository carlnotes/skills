import { mkdirSync } from "node:fs"
import { swiftDiagnostic } from "./compilerDiagnostics"
import { lockedSources, type SwiftSource } from "./swiftGraph"

const packages: SwiftSource[] = await Bun.file("/proof/graph.json").json()
const root = packages[0]!
const rootURL = "https://" + root.name + ".git"
let mirrorCount = 0
const env: Record<string, string> = {
	SWIFTPM_MAX_CONCURRENT_OPERATIONS: "2",
	PATH: Bun.env.PATH!,
	HOME: "/work",
	TMPDIR: "/work",
	GIT_CONFIG_GLOBAL: "/dev/null",
	GIT_CONFIG_NOSYSTEM: "1",
	GIT_ALLOW_PROTOCOL: "file",
	GIT_TERMINAL_PROMPT: "0",
}

// Redirect only the literal spellings in the closed graph. Every mirror has exactly one tag.
for (const [index, row] of packages.entries()) {
	const aliases = packages
		.flatMap((pkg) => pkg.dependencies)
		.filter((dep) => dep.name === row.name)
		.map((dep) => dep.url)
	if (!index) aliases.push(rootURL)
	for (const url of new Set(aliases)) {
		env["GIT_CONFIG_KEY_" + mirrorCount] = "url.file:///proof/" + index + ".insteadOf"
		env["GIT_CONFIG_VALUE_" + mirrorCount] = url
		mirrorCount++
	}
}
env.GIT_CONFIG_COUNT = String(mirrorCount)
function invoke(cmd: string[], allowFailure = false) {
	const result = Bun.spawnSync(cmd, { env, timeout: 270000, maxBuffer: 4 * 1024 * 1024 })
	if (result.exitCode !== 0 && (!allowFailure || result.exitCode !== 1)) throw Error("Unavailable tool or build")
	return { code: result.exitCode, out: result.stdout.toString(), err: result.stderr.toString() }
}

// Refuse a successful build from a different source graph.
async function checkPins() {
	const lock = Bun.file("Package.resolved")
	if (lock.size > 1024 * 1024) throw Error("Oversized resolution")
	const pins = lockedSources(await lock.text())
	if (!pins.has(root.name) || pins.size > packages.length) throw Error("Incomplete resolution")
	// Compare coordinates and release commits using the same parser as acquisition.
	for (const [name, pin] of pins) {
		const source = packages.find((candidate) => candidate.name === name)
		if (!source || source.revision !== pin.revision || source.version !== pin.version)
			throw Error("Unexpected resolution")
	}
}

// Check the commit and its tree in the immutable image before any package code starts.
function verifySources() {
	for (const [index, row] of packages.entries()) {
		const mirror = "/proof/" + index
		const pinned = invoke([
			"git",
			"--git-dir",
			mirror,
			"rev-parse",
			"HEAD",
			"HEAD^{tree}",
			"refs/tags/" + row.version + "^{commit}",
		])
			.out.trim()
			.split("\n")
		if (pinned.length !== 3 || pinned[0] !== row.revision || pinned[1] !== row.tree || pinned[2] !== row.revision)
			throw Error("Changed mirror")
	}
}

// Read actual exported products only after the container has lost network access.
function swiftProduct(module: string | undefined) {
	invoke(["git", "clone", "--quiet", "--no-hardlinks", rootURL, "input"])
	const dump = JSON.parse(invoke(["swift", "package", "--package-path", "input", "dump-package"]).out)
	const tools = String(dump.toolsVersion?._version)
	if (tools !== root.tools) throw Error("Different tools version")
	const products = dump.products.filter(
		(candidate: { targets: string[]; type: object }) =>
			"library" in candidate.type && (!module || candidate.targets.includes(module)),
	)
	const product = products.find((candidate: { name: string }) => candidate.name === module) ?? products[0]
	const target = module ?? product?.targets[0]
	if (
		!/^[A-Za-z_]\w*$/.test(target ?? "") ||
		!/^[A-Za-z_][\w-]*$/.test(product?.name ?? "") ||
		!product?.targets.includes(target)
	)
		throw Error("Unknown exported module")
	return { name: product.name, module: target }
}

const source = "Sources/Proof/main.swift"
const build = ["swift", "build", "--jobs", "2", "--disable-sandbox", "--product", "Proof"]
// Compile each public name separately and reuse only the release's dependency build.
async function compileReference(imports: string, declaration: string) {
	await Bun.write(source, imports + declaration + "\n")
	const result = invoke(["swift", "build", "--jobs", "2", "--disable-sandbox", "--target", "Proof"], true)
	await checkPins()
	return result.code === 0 ? "" : result.out + "\n" + result.err
}

async function observeMember(imports: string, member: string) {
	const parts = member.split(".")
	let errors = await compileReference(imports, "let _ = " + member + ".self")
	if (errors.includes("error: instance member '")) {
		// Require a valid key path before crediting an instance property.
		errors = await compileReference(imports, "let _ = \\" + member)
	} else if (/error: generic parameter '.+' could not be inferred/.test(errors)) {
		// Ask about the type name itself when Swift cannot infer its generic arguments.
		const owner = parts.slice(0, 2).join(".")
		const typeErrors = await compileReference(imports, "typealias CheckedType = " + owner)
		if (!typeErrors && parts.length === 2) return "value:true"
		if (typeErrors.includes("has been renamed to")) {
			swiftDiagnostic(typeErrors, owner)
			return "value:false"
		}
	}
	if (!errors) return "value:true"
	swiftDiagnostic(errors, member)
	return "value:false"
}

async function observe(input: { mode: string; expression?: string; member?: string; members?: string[] }) {
	const expression = (input.expression ?? input.member ?? input.members?.[0])?.trim()
	const module = expression?.match(/^(?:try\??\s+)?([A-Z]\w*)\./)?.[1]
	if (input.mode !== "minimum" && !module) throw Error("Missing module")
	verifySources()
	const product = swiftProduct(module)
	const identity = root.name.split("/").at(-1)
	// Compile a control before accepting any diagnostic from an expression.
	mkdirSync("Sources/Proof", { recursive: true })
	await Bun.write(
		"Package.swift",
		[
			"// swift-tools-version: 5.9",
			"import PackageDescription",
			'let package = Package(name:"Proof", dependencies:[.package(url:"' +
				rootURL +
				'", exact:"' +
				root.version +
				'")],',
			'targets:[.executableTarget(name:"Proof", dependencies:[.product(name:"' +
				product.name +
				'",package:"' +
				identity +
				'")])])',
		].join("\n"),
	)
	const imports = "import " + product.module + "\nimport Foundation\n"
	await Bun.write(source, imports + 'print("ready")\n')
	invoke(build)
	await checkPins()
	if (invoke([".build/debug/Proof"]).out !== "ready\n") throw Error("Broken control")
	if (input.mode === "minimum") return "value:" + JSON.stringify(root.tools)
	if (input.mode === "removed" && expression) return observeMember(imports, expression)
	if (input.mode === "members") {
		const members = input.members!
		if (!members.length || members.length > 32) throw Error("Invalid group")
		const results = []
		for (const member of members) {
			if (!/^[A-Z]\w*(?:\.[A-Za-z_]\w*)+$/.test(member) || member.split(".")[0] !== module)
				throw Error("Mixed module")
			results.push(await observeMember(imports, member).catch(() => null))
		}
		return results
	}
	// Constrain diagnostic evidence to the expression on line three.
	const program = [
		"do { let observed: Any = " + expression,
		"let data = try JSONSerialization.data(withJSONObject: observed, options: [.fragmentsAllowed])",
		'print("value:" + String(decoding: data, as: UTF8.self))',
		'} catch { print("error:" + String(describing: type(of: error))) }',
	].join("\n")
	await Bun.write(source, imports + program + "\n")
	const result = invoke(build, true)
	if (result.code !== 0) return swiftDiagnostic(result.out + "\n" + result.err)
	const output = invoke([".build/debug/Proof"]).out.trim()
	if (/^error:[A-Za-z_]\w*$/.test(output)) return output
	if (!output.startsWith("value:") || output.length > 512) throw Error("No value")
	const value: unknown = JSON.parse(output.slice(6))
	if (typeof value === "object" && value !== null) throw Error("Expected a scalar")
	return "value:" + JSON.stringify(value)
}

if (import.meta.main) console.log(JSON.stringify(await observe(await Bun.stdin.json())))
