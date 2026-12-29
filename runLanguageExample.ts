import { expressionDiagnostic } from "./compilerDiagnostics"
// Run this controller only inside the read-only offline container.
import { copyFileSync, mkdirSync } from "node:fs"
import { languageSource, type PackageMetadata, type ExampleInput } from "./languageExamples"
const metadata: PackageMetadata = await Bun.file("/proof/identity.json").json()
const input: ExampleInput = await Bun.stdin.json()
mkdirSync("/work/tmp")
const env = {
	...Bun.env,
	TMPDIR: "/work/tmp",
	HOME: "/work",
	PATH: Bun.env.PATH!,
	RUBYOPT: "",
	GEM_HOME: "/work/gems",
	GEM_PATH: "/work/gems",
	GOMAXPROCS: "1",
}
function execute(args: string[]) {
	const p = Bun.spawnSync(args, {
		cwd: "/work",
		env,
		stdout: "pipe",
		stderr: "pipe",
		timeout: 38000,
		maxBuffer: 65536,
	})
	if (p.signalCode || p.exitCode === null) throw Error("Unavailable tool")
	return { ok: p.exitCode === 0, out: p.stdout.toString().trim(), error: p.stderr.toString().trim() }
}
function output(args: string[]) {
	const result = execute(args)
	if (!result.ok) throw Error("Unavailable " + args[0])
	return result.out
}
function glob(path: string) {
	const files = Array.from(new Bun.Glob(path).scanSync())
	if (files.length !== 1) throw Error("Missing tool")
	return files[0]!
}
async function measure(): Promise<string> {
	if (input.mode === "minimum") {
		if (!metadata.minimum) throw Error("No minimum declared")
		return JSON.stringify(metadata.minimum)
	}
	const expression = input.expression?.replace(/"[^"]*"|'[^']*'/g, " ") ?? ""
	if (
		metadata.registry === "maven" &&
		expression &&
		!metadata.classNames.some((type) => expression.includes(type + "(") || expression.includes(type + "."))
	)
		throw Error("Unknown JAR type")
	if (metadata.registry === "composer") {
		const references = input.member
			? [input.member.split("::")[0]!.replaceAll(".", "\\")]
			: Array.from(expression.matchAll(/\b[A-Za-z]\w*(?:\\[A-Za-z]\w*)+/g), (m) => m[0])
		if (
			!references.length ||
			references.some((type) => !metadata.namespacePrefixes.some((prefix) => type.startsWith(prefix)))
		)
			throw Error("Unknown package namespace")
	}
	const code = languageSource(metadata, input)
	switch (metadata.registry) {
		case "pypi":
			await Bun.write("/work/example.py", code)
			return output(["python3", "-I", "-B", "/work/example.py"])
		case "rubygems":
			output([
				"gem",
				"install",
				"--local",
				"--no-document",
				"--ignore-dependencies",
				"--install-dir=/work/gems",
				"/proof/module.gem",
			])
			await Bun.write("/work/example.rb", code)
			return output(["ruby", "/work/example.rb"])
		case "composer":
			await Bun.write("/work/example.php", code)
			return output(["php", "-d", "display_errors=stderr", "/work/example.php"])
		case "go": {
			copyFileSync("/proof/go.mod", "/work/go.mod")
			copyFileSync("/proof/go.sum", "/work/go.sum")
			if (input.member) {
				const result = execute(["go", "doc", "-c", metadata.module, input.member])
				if (result.ok) return "true"
				if (
					/doc: (?:no (?:symbol|method or field|method|field) |symbol \w+ is not a type in package )/.test(
						result.error,
					)
				)
					return "false"
				throw Error("Go package unavailable")
			}
			await Bun.write("/work/main.go", code)
			const result = execute(["go", "build", "-mod=readonly", "-o", "proof", "main.go"])
			if (!result.ok) {
				return expressionDiagnostic("go", result.error)
			}
			return output(["/work/proof"])
		}
		case "cargo": {
			mkdirSync("/work/src")
			for (const file of ["Cargo.toml", "Cargo.lock"]) copyFileSync("/proof/" + file, "/work/" + file)
			await Bun.write("/work/src/main.rs", code)
			// Rust cannot import a trait method as a free function. Read its offline public documentation.
			if (input.member) {
				const parts = input.member.split(/::|\./)
				const method = parts.pop()
				const owner = parts.pop()
				if (owner && /^[A-Z]/.test(owner) && method && /^[a-z]/.test(method)) {
					output(["cargo", "doc", "--frozen", "-q", "-j", "1", "-p", metadata.name, "--no-deps"])
					const docPath =
						"/work/target/doc/" +
						[metadata.name.replaceAll("-", "_"), ...parts, "trait." + owner + ".html"].join("/")
					const page = Bun.file(docPath)
					if (page.size > 8000000 || !(await page.exists())) throw Error("Missing trait")
					const html = await page.text()
					if (!html.includes("trait " + owner) && !html.includes("Trait " + owner)) throw Error("Unexpected trait")
					return String(["tymethod", "method"].some((k) => html.includes('id="' + k + "." + method + '"')))
				}
			}

			const result = execute(["cargo", "build", "--frozen", "-j", "1", "--message-format=json", "--quiet"])
			if (!result.ok) {
				const errors = result.out
					.split("\n")
					.map((l) => JSON.parse(l))
					.filter(
						(l) =>
							l.message?.level === "error" &&
							l.message.spans?.some((s: any) => s.is_primary && s.file_name === "src/main.rs"),
					)
				const diag = errors[0]?.message?.code?.code
				if (errors.length !== 1 || !diag) throw Error("Crate unavailable")
				if (
					input.member &&
					diag === "E0432" &&
					errors[0].message.message.includes(input.member.split(/::|\./).at(-1))
				)
					return "false"
				if (!/^E(?:0277|0308|0061|0599|0609|0616|0425|0560|0603|0063|0107)$/.test(diag))
					throw Error("Unsupported crate error")
				return "diagnostic:" + diag
			}
			return output(["/work/target/debug/proof"])
		}
		case "maven": {
			if (input.language === "kotlin") {
				await Bun.write("/work/Proof.kt", code)
				const libs = "/proof/module.jar:/compiler/kotlin-stdlib-2.2.21.jar"
				const result = execute([
					"java",
					"-Xmx340m",
					"-XX:ActiveProcessorCount=1",
					"-Djava.io.tmpdir=/work",
					"-cp",
					"/compiler/*",
					"org.jetbrains.kotlin.cli.jvm.K2JVMCompiler",
					"-jvm-target",
					"21",
					"-no-stdlib",
					"-no-reflect",
					"-Xrender-internal-diagnostic-names",
					"-cp",
					libs,
					"-d",
					"/work/classes",
					"/work/Proof.kt",
				])
				if (!result.ok) {
					return expressionDiagnostic("kotlin", result.error)
				}
				return output(["java", "-Xmx160m", "-XX:ActiveProcessorCount=1", "-cp", "/work/classes:" + libs, "ProofKt"])
			}
			await Bun.write("/work/Proof.java", code)
			const args = ["-Xmx160m", "-XX:ActiveProcessorCount=1", "-Djava.io.tmpdir=/work"]
			const result = execute([
				"javac",
				"-proc:none",
				"-XDrawDiagnostics",
				"-J-Xmx180m",
				"-J-XX:ActiveProcessorCount=1",
				"-J-Djava.io.tmpdir=/work",
				"-cp",
				"/proof/module.jar",
				"Proof.java",
			])
			if (!result.ok) {
				return expressionDiagnostic("java", result.error)
			}
			return output(["java", ...args, "-cp", "/work:/proof/module.jar", "Proof"])
		}
		case "nuget": {
			const dir = "/usr/share/dotnet"
			const compiler = glob(dir + "/sdk/*/Roslyn/bincore/csc.dll")
			const refs = Array.from(new Bun.Glob(dir + "/packs/Microsoft.NETCore.App.Ref/*/ref/net8.0/*.dll").scanSync())
			copyFileSync("/proof/module.dll", "/work/" + metadata.artifact)
			await Bun.write("/work/Proof.cs", code)
			await Bun.write(
				"/work/Proof.runtimeconfig.json",
				JSON.stringify({
					runtimeOptions: { tfm: "net8.0", framework: { name: "Microsoft.NETCore.App", version: "8.0.0" } },
				}),
			)
			const result = execute([
				"dotnet",
				compiler,
				"-nologo",
				"-noconfig",
				"-nostdlib+",
				"-out:Proof.dll",
				"-r:/proof/module.dll",
				...refs.map((p) => "-r:" + p),
				"Proof.cs",
			])
			if (!result.ok) {
				return expressionDiagnostic("csharp", result.out)
			}
			return output(["dotnet", "Proof.dll"])
		}
		default:
			throw Error("Unsupported language")
	}
}
const result = await measure()
if (result.length > 512 || /[\r\n]/.test(result)) throw Error("Invalid answer")
if (/^(?:error|diagnostic):[A-Za-z0-9_. ]{1,100}$/.test(result)) console.log(JSON.stringify(result))
else {
	const value = JSON.parse(result)
	if (value !== null && !["string", "number", "boolean"].includes(typeof value))
		throw Error("Single value required")
	if (typeof value === "number" && !Number.isFinite(value)) throw Error("Expected finite value")
	console.log(JSON.stringify("value:" + JSON.stringify(value)))
}
