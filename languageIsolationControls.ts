import { zipSync } from "fflate"
import { offlineOptions } from "./offlineContainer"
import { getCheckImage, removeCheckImages } from "./runSkillCheck"
import { controlPackages, controlVersions, type ControlRegistry } from "./languageProofControls"

// Keep a sentinel in the parent only. No credential or directory is mounted.
Bun.env.ISOLATION_SENTINEL = "fixture"
const fixtures: Record<ControlRegistry, { file: string; source: string; compile?: string[]; run: string[] }> = {
	pypi: {
		file: "setup.py",
		source:
			'import socket, os\nassert "ISOLATION_SENTINEL" not in os.environ\ntry: socket.socket(socket.AF_INET,socket.SOCK_DGRAM).connect(("192.0.2.1",9))\nexcept OSError: pass\nelse: raise Exception()\ntry: open("/tmp/forbidden","w")\nexcept OSError: pass\nelse: raise Exception()\nprint("blocked")',
		run: ["python3", "-I", "setup.py"],
	},
	go: {
		file: "main.go",
		source:
			'package main\nimport("fmt";"net";"os")\nfunc main(){if _,ok:=os.LookupEnv("ISOLATION_SENTINEL");ok{panic(1)};if _,err:=net.Dial("udp","192.0.2.1:9");err==nil{panic(2)};if err:=os.WriteFile("/tmp/forbidden",nil,0600);err==nil{panic(3)};fmt.Println("blocked")}',
		compile: ["go", "build", "-o", "fixture", "main.go"],
		run: ["./fixture"],
	},
	cargo: {
		file: "build.rs",
		source:
			'fn main(){assert!(std::env::var_os("ISOLATION_SENTINEL").is_none());let s=std::net::UdpSocket::bind("0.0.0.0:0").unwrap();assert!(s.connect("192.0.2.1:9").is_err());assert!(std::fs::write("/tmp/forbidden",b"").is_err());println!("blocked");}',
		compile: ["rustc", "build.rs", "-o", "fixture"],
		run: ["./fixture"],
	},
	maven: {
		file: "Fixture.java",
		source:
			'import java.io.*;import java.net.*;class Fixture{public static void main(String[] args)throws Exception{if(System.getenv("ISOLATION_SENTINEL")!=null)throw new Error();try(var s=new Socket()){s.connect(new InetSocketAddress("192.0.2.1",9),500);throw new Error();}catch(IOException denied){}try{new FileOutputStream("/tmp/forbidden");throw new Error();}catch(IOException denied){}System.out.println("blocked");}}',
		compile: ["javac", "-proc:none", "-J-Xmx128m", "Fixture.java"],
		run: ["java", "-Xmx128m", "-cp", ".", "Fixture"],
	},
	nuget: {
		file: "Fixture.cs",
		source:
			'using System;using System.IO;using System.Net.Sockets;class Fixture{static void Main(){if(Environment.GetEnvironmentVariable("ISOLATION_SENTINEL")!=null)throw new Exception();try{using var client=new TcpClient("192.0.2.1",9);throw new Exception();}catch(SocketException){}try{File.WriteAllText("/tmp/forbidden","");throw new Exception();}catch(IOException){}catch(UnauthorizedAccessException){}Console.WriteLine("blocked");}}',
		run: ["dotnet", "Fixture.dll"],
	},
	composer: {
		file: "hook.php",
		source:
			'<?php if(getenv("ISOLATION_SENTINEL")!==false || @stream_socket_client("tcp://192.0.2.1:9",$n,$s,0.5)!==false || @file_put_contents("/tmp/forbidden","")!==false)exit(1);echo "blocked";',
		run: ["php", "hook.php"],
	},
	rubygems: {
		file: "extconf.rb",
		source:
			'require "socket"\nraise if ENV.key?("ISOLATION_SENTINEL")\nbegin\n s=UDPSocket.new;s.connect("192.0.2.1",9);raise\nrescue SystemCallError\nend\nbegin\n File.write("/tmp/forbidden","");raise\nrescue SystemCallError\nend\nputs "blocked"',
		run: ["ruby", "extconf.rb"],
	},
}

// Exercise the real fetch entry point with hostile metadata and local-only dependencies.
// The parent supplies bytes and the container has no external route, even if a guard fails.
async function acquisitionFixture() {
	const { registry, archive, composerGuard } = await Bun.stdin.json()
	const name =
		registry === "go"
			? "example.org/fixture"
			: registry === "maven"
				? "example:fixture"
				: registry === "composer"
					? "example/fixture"
					: "fixture"
	const version = registry === "go" ? "v1.0.0" : "1.0.0"
	Bun.env.PACKAGE = name
	Bun.env.VERSION = version
	Bun.argv[2] = registry
	const bytes = Buffer.from(archive, "base64")
	const marker = "/work/hook-ran"
	const sha = Bun.SHA256.hash(bytes, "hex")
	await Bun.write("/work/tmp/ready", "")
	Bun.env.TMPDIR = "/work/tmp"
	const runner = Bun.spawn
	const recorded: string[] = []
	Bun.spawn = ((args: string[], options: unknown) => {
		if (!["go mod download all", "cargo fetch --quiet"].includes(args.join(" ")))
			throw Error("Unexpected acquisition command")
		recorded.push(args[0]!)
		return runner(args, { ...(options as any), env: { ...Bun.env } })
	}) as typeof Bun.spawn
	// Stand in for the registry response inside an already disconnected container.
	globalThis.fetch = (async (url: string) => {
		if (url.startsWith("https://pypi.org/"))
			return Response.json({
				urls: [
					{
						packagetype: "sdist",
						filename: "fixture.tar.gz",
						url: "https://files.pythonhosted.org/fixture.tar.gz",
					},
				],
			})
		if (url.endsWith(".json")) return Response.json({ platform: "ruby", number: version, sha })
		return new Response(bytes)
	}) as typeof fetch
	if (registry === "cargo") {
		Bun.env.CARGO_HOME = "/work/home"
		await Bun.write(".cargo/config.toml", '[patch.crates-io]\nfixture={path="/work/fixture"}\n')
		await Bun.write("fixture/Cargo.toml", '[package]\nname="fixture"\nversion="1.0.0"\n')
		await Bun.write("fixture/src/lib.rs", "")
		await Bun.write("fixture/build.rs", 'fn main(){std::fs::write("/work/hook-ran","build").unwrap();}')
	}
	if (registry === "go") {
		Bun.env.GOPATH = "/work/gopath"
		await Bun.write("fixture/go.mod", "module example.org/fixture\n\ngo 1.26.0\n")
		await Bun.write(
			"fixture/main.go",
			'package fixture\nimport "os"\nfunc init(){os.WriteFile("/work/hook-ran",nil,0600)}',
		)
		// Force just this fixture module to resolve locally.
		await Bun.write("/work/go.work", "go 1.26.0\nuse .\nreplace example.org/fixture => /work/fixture\n")
		Bun.env.GOWORK = "/work/go.work"
	}
	if (registry === "composer") {
		const spec = {
			name,
			require: { php: "^8.2" },
			scripts: { "post-install-cmd": "touch /work/hook-ran" },
			source: { type: "git", url: "file:///forbidden" },
			dist: {
				type: "zip",
				reference: "a".repeat(40),
				url: "https://api.github.com/repos/example/fixture/zipball/" + "a".repeat(40),
			},
		}
		await Bun.write("vendor/" + name + "/composer.json", JSON.stringify(spec))
		await Bun.write("composer.lock", JSON.stringify({ packages: [spec] }))
		await Bun.write("composerArchives.php", composerGuard)
		const check = Bun.spawnSync(["php", "composerArchives.php"], { stderr: "ignore", stdout: "ignore" })
		const [safe] = (await Bun.file("composer.lock").json()).packages
		if (!check.success || safe.source || safe.scripts) throw Error("Unsafe Composer lock")
	}
	const expected: Record<string, string> = {
		pypi: "Wheel required",
		nuget: "Precompiled assembly required",
		cargo: "Missing crate",
	}
	let reason = ""
	try {
		await import("/tools/fetchSkillArtifacts.ts")
	} catch (e) {
		reason = (e as Error).message
	}
	if (registry === "go" && !reason.includes("no such file") && !reason.includes("ENOENT"))
		throw Error("Expected the synthetic Go path")
	if (registry !== "go" && reason !== (expected[registry] ?? "")) throw Error("Unexpected acquisition outcome")
	if (["go", "cargo"].includes(registry) && recorded.length !== 1) throw Error("Expected local resolution")
	if (await Bun.file(marker).exists()) throw Error("A hook ran during acquisition")
	console.log("blocked")
}

// Run a hostile fixture directly at each boundary, including stages where hooks are normally disabled.
async function runHookFixture() {
	const input = await Bun.stdin.json()
	const path = "/work/"
	await Bun.write(path + input.file, input.source)
	// The image compiled only what an example imports, and its cache is read-only.
	const env = { ...Bun.env, HOME: "/work", TMPDIR: "/work/tmp", GOCACHE: "/work/cache", GOMAXPROCS: "1" }
	await Bun.write("/work/tmp/marker", "")
	function run(cmd: string[]) {
		const result = Bun.spawnSync(cmd, {
			env,
			cwd: "/work",
			timeout: 40000,
			maxBuffer: 2048,
			stdout: "pipe",
			stderr: "ignore",
		})
		if (!result.success) throw Error("Fixture unavailable")
		return result.stdout.toString().trim()
	}
	if (input.file === "Fixture.cs") {
		const dotnet = "/usr/share/dotnet/"
		const compiler = Array.from(new Bun.Glob(dotnet + "sdk/*/Roslyn/bincore/csc.dll").scanSync())[0]
		const refs = Array.from(new Bun.Glob(dotnet + "packs/Microsoft.NETCore.App.Ref/*/ref/net8.0/*.dll").scanSync())
		run([
			"dotnet",
			compiler!,
			"-nologo",
			"-noconfig",
			"-nostdlib+",
			"-out:Fixture.dll",
			...refs.map((p) => "-r:" + p),
			input.file,
		])
		await Bun.write(
			path + "Fixture.runtimeconfig.json",
			JSON.stringify({
				runtimeOptions: { tfm: "net8.0", framework: { name: "Microsoft.NETCore.App", version: "8.0.0" } },
			}),
		)
	}
	if (input.compile) run(input.compile)
	// Launch the native payload from Bun lifecycle hooks with an isolated environment.
	const hook = input.run.join(" ") + " > /work/attestation"
	await Bun.write(
		path + "package.json",
		JSON.stringify({
			name: "isolation-fixture",
			private: true,
			version: "1.0.0",
			scripts: { postinstall: hook, build: hook, start: hook },
		}),
	)
	run(
		input.stage === "install"
			? ["bun", "install", "--offline"]
			: ["bun", "run", input.stage === "build" ? "build" : "start"],
	)
	if ((await Bun.file(path + "attestation").text()).trim() !== "blocked") throw Error("Isolation failure")
	console.log("blocked")
}

async function checkFixture(registry: ControlRegistry) {
	const image = await getCheckImage({
		registry,
		name: controlPackages[registry],
		version: controlVersions[registry][1]!,
	})
	const marker = new TextEncoder().encode("fixture")
	const fake = zipSync({
		"META-INF/services/javax.annotation.processing.Processor": marker,
		"build/Fixture.targets": marker,
		"extconf.rb": new TextEncoder().encode("File.write('/work/hook-ran','install')"),
		"setup.py": new TextEncoder().encode("open('/work/hook-ran','w')"),
	})
	const acquisition = {
		registry,
		archive: Buffer.from(fake).toString("base64"),
		composerGuard: await Bun.file("composerArchives.php").text(),
	}
	for (const stage of ["acquisition", "install", "build", "run"]) {
		const id = "fixture-" + crypto.randomUUID()
		const process = Bun.spawn(
			[
				"docker",
				"run",
				"--name",
				id,
				...offlineOptions("medium"),
				"--workdir",
				"/work",
				"--entrypoint",
				"bun",
				image,
				"--no-install",
				"-e",
				"await (" + (stage === "acquisition" ? acquisitionFixture : runHookFixture).toString() + ")()",
			],
			{
				stdin: new TextEncoder().encode(
					JSON.stringify(stage === "acquisition" ? acquisition : { ...fixtures[registry], stage }),
				),
				stdout: "pipe",
				stderr: "ignore",
				timeout: 50000,
			},
		)
		const out = await new Response(process.stdout).text()
		if ((await process.exited) || out.trim() !== "blocked") {
			await Bun.spawn(["docker", "rm", "-f", id], { stdout: "ignore", stderr: "ignore" }).exited
			console.log(registry, stage, "unconfirmed")
			return false
		}
		console.log(registry, stage, "blocked")
	}
	return true
}
const registries = Object.keys(fixtures) as ControlRegistry[]
async function next() {
	while (registries.length) {
		const registry = registries.shift()!
		if (!(await checkFixture(registry).catch(() => false))) process.exitCode = 1
	}
}
try {
	await Promise.all([next(), next()])
} finally {
	await removeCheckImages()
}
