import { wheelDependency } from "./wheelRequirements"
import { download } from "./boundedDownload"
// Only trusted code and the dependency resolvers run here. Do not open or execute package code.
import { unzipSync } from "fflate"
import { mkdirSync } from "node:fs"
const name = Bun.env.PACKAGE!
const version = Bun.env.VERSION!
const registry = Bun.argv[2]!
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
	const proc = Bun.spawn(args, { stdout: "ignore", stderr: "ignore", timeout: 90000 })
	if (await proc.exited) throw Error("Resolver unavailable")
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
switch (registry) {
	case "pypi": {
		const data = await (await download("https://pypi.org/pypi/" + name + "/" + version + "/json")).json()
		const wheel = data.urls.find(
			(item: any) => item.packagetype === "bdist_wheel" && /py3-none-any\.whl$/.test(item.filename) && !item.yanked,
		)
		if (!wheel || new URL(wheel.url).origin !== "https://files.pythonhosted.org") throw Error("Pure wheel required")
		const bytes = await (await download(wheel.url)).bytes()
		if (Bun.SHA256.hash(bytes, "hex") !== wheel.digests.sha256) throw Error("Unexpected wheel")
		await Bun.write("package.whl", bytes)
		// Resolve only ordinary wheel dependencies, with no URLs or recursive build backends.
		for (const spec of (data.info.requires_dist ?? []).slice(0, 32)) {
			if (spec.includes(";")) continue

			await command([
				"python3",
				"-I",
				"-m",
				"pip",
				"download",
				"--no-cache-dir",
				"--only-binary=:all:",
				"--no-deps",
				"--disable-pip-version-check",
				"--dest",
				"/proof/wheels",
				wheelDependency(spec),
			])
		}
		metadata.minimum = data.info.requires_python ?? ""
		metadata.module = name.replaceAll("-", "_")
		break
	}
	case "go": {
		await Bun.write("go.mod", "module example.invalid/proof\n\ngo 1.26.0\nrequire " + name + " " + version + "\n")
		await command(["go", "mod", "download", "all"])
		metadata.module = name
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
				'"}\n',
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
		const files = readArchive(
			await (await download(base)).bytes(),
			(file) =>
				/^lib\/(net[0-9]+\.0|netstandard2\.[01])\/[\w.\-]+\.dll$/i.test(file) &&
				file.split("/")[2]!.toLowerCase() === id + ".dll",
		)
		const choices = ["net8.0", "net7.0", "net6.0", "net5.0", "netstandard2.1", "netstandard2.0"]
		const paths = Object.keys(files).filter((p) => p.split("/")[2]!.toLowerCase() === id + ".dll")
		const path = choices.map((v) => paths.find((p) => p.startsWith("lib/" + v + "/"))).find(Boolean)
		if (!path) throw Error("Precompiled assembly required")
		if (!paths.some((p) => p.startsWith("lib/netstandard")))
			metadata.minimum = paths.map((p) => p.split("/")[1]!.slice(3)).sort((a, b) => Number(a) - Number(b))[0] ?? ""
		else metadata.minimum = "netstandard"
		metadata.artifact = path.split("/")[2]!
		await Bun.write("module.dll", files[path]!)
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
		metadata.minimum = spec.ruby_version ?? ""
		break
	}
	default:
		throw Error("Unknown registry")
}
await Bun.write("identity.json", JSON.stringify(metadata))
