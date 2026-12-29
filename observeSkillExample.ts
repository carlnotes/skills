import ts from "typescript"
import { createRequire } from "node:module"

// Only the parent receives the expected observation.
const { mode, code, name, path, member } = await Bun.stdin.json()
const packageRoot = "/test/node_modules/" + name
const resolvePackage = createRequire("/test/entry.js")
const writeObservation = process.stdout.write.bind(process.stdout)
const serializeObservation = JSON.stringify
function sendObservation(value: unknown) {
	writeObservation(serializeObservation(value) + "\n")
}

// Establish that the exact package was installed.
const packageMetadata = await Bun.file(packageRoot + "/package.json").json()
if (packageMetadata.name !== name) throw Error("Unexpected install")
if (mode === "engines") sendObservation(packageMetadata.engines?.node ?? "absent")
else if (mode === "import") {
	let exists = true
	try {
		resolvePackage.resolve(path)
	} catch (error) {
		if (!(error instanceof Error) || !("code" in error)) throw error
		if (error.code !== "ERR_PACKAGE_PATH_NOT_EXPORTED" && error.code !== "MODULE_NOT_FOUND") throw error
		exists = false
	}
	sendObservation(exists)
} else if (mode === "export") {
	let target = await import(resolvePackage.resolve(path))
	for (const part of member.split(".")) target = part === "prototype" ? new target() : target?.[part]
	sendObservation(target !== undefined)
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
			const value = await sample.default()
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
