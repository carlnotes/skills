import { wheelDependency } from "./wheelRequirements"
import { download } from "./boundedDownload"
// Only trusted code and the dependency resolvers run here. Do not open or execute package code.
import { unzipSync } from "fflate"
import { existsSync, mkdirSync } from "node:fs"
const name = Bun.env.PACKAGE!
const version = Bun.env.VERSION!
const registry = Bun.argv[2]!
// Name the part of the package that the check uses, or nothing for the package itself.
const part = Bun.env.PART ?? ""
const metadata = {
	name,
	version,
	registry,
	minimum: "",
	classNames: [] as string[],
	namespacePrefixes: [] as string[],
	artifact: "",
	module: "",
}
async function command(args: string[]) {
	const proc = Bun.spawn(args, { stdout: "pipe", stderr: "ignore", timeout: 90000 })
	const text = await new Response(proc.stdout).text()
	if (await proc.exited) throw Error("Resolver unavailable")
	return text.trim()
}
// Only expand the files needed by the verifier, with a shared archive limit.
function readArchive(bytes: Uint8Array, select: (name: string) => boolean) {
	let remaining = 96_000_000
	let count = 0
	const names = new Set<string>()
	return unzipSync(bytes, {
		filter: (file) => {
			if (++count > 25000) throw Error("Too many files")
			if (!select(file.name)) return false
			remaining -= file.originalSize
			if (remaining < 0 || file.originalSize > 20_000_000 || names.has(file.name))
				throw Error("Unsupported archive")
			names.add(file.name)
			return true
		},
	})
}
// Read the names of an archive without unpacking any file.
function listArchive(bytes: Uint8Array) {
	const paths: string[] = []
	readArchive(bytes, (path) => {
		paths.push(path)
		return false
	})
	return paths
}
// Require the module among the files of the wheel. A module of Python itself has the same kind of name.
function checkWheelModule(bytes: Uint8Array) {
	const path = part.replaceAll(".", "/")
	if (!listArchive(bytes).some((file) => file === path + ".py" || file === path + "/__init__.py"))
		throw Error("Unknown package part")
}
// Require a folder of the checked module that other code can import. A nested module is another package.
async function checkGoFolder() {
	const format = "{{.Name}} {{.Module.Path}}@{{.Module.Version}}"
	const [goPackage, goModule] = (await command(["go", "list", "-f", format, metadata.module])).split(" ")
	if (goPackage === "main" || goModule !== name + "@" + version) throw Error("Unknown package part")
}
switch (registry) {
	case "pypi": {
		const data = await (await download("https://pypi.org/pypi/" + name + "/" + version + "/json")).json()
		const wheels = data.urls.filter((item: any) => item.packagetype === "bdist_wheel" && !item.yanked)
		if (!wheels.length) throw Error("Wheel required")
		metadata.minimum = data.info.requires_python ?? ""
		// Let pip choose the wheels for this platform, those of the dependencies too. It accepts only wheels of PyPI here,
		// because a source package would run code. Pip itself refuses an address that such a wheel depends on.
		const hasWheels = await command([
			"python3",
			"-I",
			"-m",
			"pip",
			"download",
			"--no-cache-dir",
			"--only-binary=:all:",
			"--disable-pip-version-check",
			"--dest",
			"/proof/wheels",
			wheelDependency(name + "==" + version),
		]).then(
			() => true,
			() => false,
		)
		// A release for another Python version still proves its minimum. Without a module no check can import it.
		if (!hasWheels && !part) break
		// Compare the wheel of the package itself with its published digest.
		const wheel = wheels.find((item: any) => existsSync("wheels/" + item.filename))
		if (!wheel) throw Error("Unexpected wheel")
		const bytes = await Bun.file("wheels/" + wheel.filename).bytes()
		if (Bun.SHA256.hash(bytes, "hex") !== wheel.digests.sha256) throw Error("Unexpected wheel")
		metadata.module = part || name.replaceAll("-", "_")
		if (part) checkWheelModule(bytes)
		break
	}
	case "go": {
		await Bun.write("go.mod", "module example.invalid/proof\n\ngo 1.26.0\nrequire " + name + " " + version + "\n")
		await command(["go", "mod", "download", "all"])
		metadata.module = part ? name + "/" + part : name
		if (part) await checkGoFolder()
		const moduleFile =
			"/proof/go/pkg/mod/" + name.replace(/[A-Z]/g, (c) => "!" + c.toLowerCase()) + "@" + version + "/go.mod"
		metadata.minimum = (await Bun.file(moduleFile).text()).match(/^go\s+(\S+)/m)?.[1] ?? ""
		break
	}
	case "cargo": {
		mkdirSync("src")
		await Bun.write("src/main.rs", "fn main(){}")
		await Bun.write(
			"Cargo.toml",
			'[package]\nname="proof"\nversion="0.0.0"\nedition="2021"\n[dependencies]\npkg={package="' +
				name +
				'",version="=' +
				version +
				'"' +
				(part ? ",features=[" + JSON.stringify(part) + "]" : "") +
				"}\n",
		)
		await command(["cargo", "fetch", "--quiet"])
		const path = Array.from(
			new Bun.Glob("/proof/cargo/registry/src/*/" + name + "-" + version + "/Cargo.toml").scanSync(),
		)[0]
		if (!path) throw Error("Missing crate")
		metadata.minimum = (await Bun.file(path).text()).match(/^rust-version\s*=\s*"([\d.]+)"/m)?.[1] ?? ""
		break
	}
	case "maven": {
		const [group, artifact] = name.split(":")
		const url =
			"https://repo.maven.apache.org/maven2/" +
			group!.replaceAll(".", "/") +
			"/" +
			artifact +
			"/" +
			version +
			"/" +
			artifact +
			"-" +
			version
		await Bun.write("module.jar", await (await download(url + ".jar")).bytes())
		// Read the highest bytecode requirement among base classes. Ignore multi-release overlays.
		const classes = readArchive(
			await Bun.file("module.jar").bytes(),
			(file) => !file.startsWith("META-INF/") && file.endsWith(".class") && file !== "module-info.class",
		)
		metadata.classNames = Object.keys(classes).map((path) => path.slice(0, -6).replaceAll("/", "."))
		let minimum = 0
		for (const header of Object.values(classes)) {
			if (header.length < 8 || new DataView(header.buffer, header.byteOffset, 4).getUint32(0) !== 0xcafebabe)
				throw Error("Malformed class")
			minimum = Math.max(minimum, header[6]! * 256 + header[7]! - 44)
		}
		if (minimum >= 9) metadata.minimum = String(minimum)
		break
	}
	case "nuget": {
		const id = name.toLowerCase()
		const base =
			"https://api.nuget.org/v3-flatcontainer/" + id + "/" + version + "/" + id + "." + version + ".nupkg"
		const bytes = await (await download(base)).bytes()
		// List the assemblies of every framework before unpacking the ones of a single framework.
		const assemblies = listArchive(bytes).flatMap((path) => {
			const match = /^lib\/(net[0-9]+\.0|netstandard2\.[01])\/([\w.\-]+\.dll)$/i.exec(path)
			return match ? [{ path, framework: match[1]!.toLowerCase(), file: match[2]! }] : []
		})
		const frameworks = new Set(assemblies.map((assembly) => assembly.framework))
		const choices = ["net8.0", "net7.0", "net6.0", "net5.0", "netstandard2.1", "netstandard2.0"]
		const framework = choices.find((choice) => frameworks.has(choice))
		if (!framework) throw Error("Precompiled assembly required")
		metadata.minimum = Array.from(frameworks).some((item) => item.startsWith("netstandard"))
			? "netstandard"
			: Array.from(frameworks, (item) => item.slice(3)).sort((a, b) => Number(a) - Number(b))[0]!
		// A package whose assembly has another name still proves its minimum.
		const selected = assemblies.filter((assembly) => assembly.framework === framework)
		const assemblyName = ((part || id) + ".dll").toLowerCase()
		metadata.artifact = selected.find(({ file }) => file.toLowerCase() === assemblyName)?.file ?? ""
		if (part && !metadata.artifact) throw Error("Unknown package part")
		const files = readArchive(bytes, (path) => selected.some((assembly) => assembly.path === path))
		for (const { path, file } of selected) await Bun.write("assemblies/" + file, files[path]!)
		break
	}
	case "composer": {
		const spec = await Bun.file("vendor/" + name + "/composer.json").json()
		if (spec.name !== name) throw Error("Missing package")
		metadata.namespacePrefixes = Object.keys(spec.autoload?.["psr-4"] ?? {}).filter((prefix) => prefix.length > 1)
		metadata.minimum = spec.require?.php ?? ""
		break
	}
	case "rubygems": {
		const spec = await (
			await download("https://rubygems.org/api/v2/rubygems/" + name + "/versions/" + version + ".json")
		).json()
		if (spec.platform !== "ruby" || spec.number !== version) throw Error("Pure gem required")
		const bytes = await (await download("https://rubygems.org/gems/" + name + "-" + version + ".gem")).bytes()
		if (Bun.SHA256.hash(bytes, "hex") !== spec.sha) throw Error("Unexpected gem")
		await Bun.write("module.gem", bytes)
		// The gem is unpacked without a network later, and the part is looked up there.
		metadata.module = part || name
		metadata.minimum = spec.ruby_version ?? ""
		break
	}
	default:
		throw Error("Unknown registry")
}
await Bun.write("identity.json", JSON.stringify(metadata))
