import ts from "typescript"
import { Console } from "node:console"
import { createRequire } from "node:module"

// Only the parent receives the expected observation.
const { mode, code, name, path, member, setting, stored } = await Bun.stdin.json()
const packageRoot = "/test/node_modules/" + name
const resolvePackage = createRequire("/test/entry.js")
const writeObservation = process.stdout.write.bind(process.stdout)
const serializeObservation = JSON.stringify
function sendObservation(value: unknown) {
	writeObservation(serializeObservation(value) + "\n")
}

// Keep package logging off the single-observation channel. A second direct write still makes the check unavailable.
globalThis.console = new Console(process.stderr)

// Recognize only absence of the requested path. A failed module evaluation is still unavailable.
function resolvePackageImport(path: string) {
	try {
		return resolvePackage.resolve(path)
	} catch (error) {
		if (!(error instanceof Error) || !("code" in error)) throw error
		if (error.code !== "ERR_PACKAGE_PATH_NOT_EXPORTED" && error.code !== "MODULE_NOT_FOUND") throw error
		return null
	}
}

// Resolve the same package file that a CommonJS consumer selects. A require call may load ESM.
async function resolvedModuleFormat() {
	const file = resolvePackage.resolve(path)
	if (!file.startsWith(packageRoot + "/")) throw Error("Foreign entry point")
	if (file.endsWith(".mjs")) return "module"
	if (file.endsWith(".cjs")) return "commonjs"
	if (!file.endsWith(".js")) throw Error("Unknown module format")
	let directory = file.slice(0, file.lastIndexOf("/"))
	while (directory.startsWith(packageRoot)) {
		const manifest = Bun.file(directory + "/package.json")
		if (await manifest.exists()) return (await manifest.json()).type === "module" ? "module" : "commonjs"
		directory = directory.slice(0, directory.lastIndexOf("/"))
	}
	throw Error("Missing package metadata")
}

// Limit compiler options to static, compatible pairs. Never load a project, plugin or caller source.
async function compilerDiagnostics() {
	const settings = {
		node10: [ts.ModuleKind.CommonJS, ts.ModuleResolutionKind.Node10],
		node16: [ts.ModuleKind.Node16, ts.ModuleResolutionKind.Node16],
		nodenext: [ts.ModuleKind.NodeNext, ts.ModuleResolutionKind.NodeNext],
		bundler: [ts.ModuleKind.ESNext, ts.ModuleResolutionKind.Bundler],
	} as const
	if (!Object.hasOwn(settings, setting)) throw Error("Unknown compiler setting")
	const [module, moduleResolution] = settings[setting as keyof typeof settings]
	const file = "/test/examples/consumer.ts"
	await Bun.write(file, "import * as dependency from " + JSON.stringify(path) + ";")
	const options = {
		noEmit: true,
		strict: true,
		skipLibCheck: true,
		target: ts.ScriptTarget.ES2022,
		module,
		moduleResolution,
		types: [],
	}
	const program = ts.createProgram([file], options)
	const errors = ts.getPreEmitDiagnostics(program)
	if (errors.some((e) => e.file?.fileName !== file || e.start === undefined)) throw Error("Unrelated diagnostic")
	return errors.map((e) => e.code)
}

// Require the exact missing-property diagnostic if an exported class needs constructor arguments.
async function checkInstanceDeclaration(className: string, propertyName: string) {
	if (![className, propertyName].every((part) => /^[A-Za-z_$][\w$]*$/.test(part))) throw Error("Invalid class member")
	const file = "/test/examples/instance.ts"
	const source = [
		"import * as dependency from " + JSON.stringify(path) + ";",
		"declare const instance: InstanceType<typeof dependency." + className + ">;",
		"instance." + propertyName,
	].join("\n")
	await Bun.write(file, source)
	const program = ts.createProgram([file], {
		noEmit: true,
		strict: true,
		skipLibCheck: true,
		target: ts.ScriptTarget.ES2022,
		module: ts.ModuleKind.Preserve,
		moduleResolution: ts.ModuleResolutionKind.Bundler,
		types: [],
	})
	const errors = ts.getPreEmitDiagnostics(program)
	const error = errors[0]
	if (
		errors.length === 1 && error?.code === 2339 && error.file?.fileName === file &&
		error.start === source.length - propertyName.length && error.length === propertyName.length
	) return false
	// A declared instance field can survive a move off the prototype. Never prove a removal from that.
	if (!errors.length) return "instance member still declared"
	throw Error("Could not establish the instance member")
}

// Establish that the exact package was installed.
const packageMetadata = await Bun.file(packageRoot + "/package.json").json()
if (packageMetadata.name !== name) throw Error("Unexpected install")
if (mode === "commonjs") sendObservation(await resolvedModuleFormat())
else if (mode === "compiler") sendObservation(await compilerDiagnostics())
else if (mode === "engines") sendObservation(packageMetadata.engines?.node ?? "absent")
else if (mode === "import") {
	sendObservation(resolvePackageImport(path) !== null)
} else if (mode === "export") {
	// Check for a public member without evaluating its getter on an uninitialized request.
	const hasMember = Reflect.has
	const parts = member.split(".")
	const last = parts.pop()
	const resolved = resolvePackageImport(path)
	if (resolved === null) {
		// Reject the export claim. A missing import path needs a separate, independently checked entry.
		sendObservation("unresolved import path")
	} else {
		const namespace = await import(resolved)
		if (!parts.length) {
			sendObservation(hasMember(namespace, last))
		} else {
			const exportedClass = namespace[parts[0]]
			if (!exportedClass?.prototype) throw Error("Unavailable class prototype")
			if (hasMember(exportedClass.prototype, last)) {
				sendObservation(true)
			} else {
				// Preserve instance fields. Constructor failure alone is never a removal.
				let observation: boolean | string
				try {
					observation = hasMember(new exportedClass(), last)
				} catch {
					observation = await checkInstanceDeclaration(parts[0], last)
				}
				sendObservation(observation)
			}
		}
	}
} else {
	const file = "/test/examples/case.ts"
	await Bun.write(file, code)
	if (mode === "types") {
		const program = ts.createProgram([file], {
			noEmit: true,
			strict: true,
			skipLibCheck: true,
			target: ts.ScriptTarget.ES2022,
			module: ts.ModuleKind.Preserve,
			moduleResolution: ts.ModuleResolutionKind.Bundler,
			types: [],
		})
		const diagnostics = ts.getPreEmitDiagnostics(program)
		sendObservation(
			diagnostics.map((d) => ({
				code: d.code,
				line: d.file?.fileName === file ? d.file.getLineAndCharacterOfPosition(d.start!).line + 1 : 0,
				identifier: d.file?.text.slice(d.start!, d.start! + d.length!),
			})),
		)
	} else {
		const sample = await import(file)
		try {
			const value = mode === "read" ? await sample.default(stored) : await sample.default()
			if ((mode === "read" && typeof value !== "boolean") || (mode === "write" && typeof value !== "string"))
				process.exit(42)
			if (!["boolean", "string", "number"].includes(typeof value) && value !== null) process.exit(42)
			// Prevent JSON from reporting a nonfinite number as a successful null observation.
			if (typeof value === "number" && !Number.isFinite(value)) process.exit(42)
			sendObservation("value:" + serializeObservation(value))
		} catch (error) {
			if (!(error instanceof Error)) process.exit(43)
			sendObservation("error:" + error.name)
		}
	}
}
