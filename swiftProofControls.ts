import { randomUUID } from "node:crypto"
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { languageDockerfile, swiftObserverFiles } from "./languageImages"
import { offlineOptions } from "./offlineContainer"
import { observeSwiftMembers, observePackageVersion } from "./runSkillCheck"
import type { SkillCheck } from "./packageSkills"

// Create isolated synthetic releases from inert text. Never fetch a package in the control suite.
const folder = mkdtempSync(join(tmpdir(), "swift-check-"))
const name = "github.com/fixtures/post"
const prefix = "swift-control-" + randomUUID()
const images: string[] = []
const docker = (args: string[]) => {
	const result = Bun.spawnSync(["docker", ...args], { timeout: 180000, maxBuffer: 1_000_000 })
	if (result.exitCode !== 0) throw Error("Control failed " + result.stderr.toString().slice(-1700))
	return result.stdout.toString()
}

async function image(suffix: string, lines: string[]) {
	const tag = prefix + "-" + suffix
	const file = join(folder, "Dockerfile")
	await Bun.write(file, lines.join("\n"))
	docker(["build", "--network=none", "-t", tag, "-f", file, folder])
	images.push(tag)
	return tag
}

async function release(before: boolean) {
	const version = before ? "1.0.0" : "2.0.0"
	const tools = before ? "5.8" : "5.9"
	const manifest = `// swift-tools-version: ${tools}
import PackageDescription
let package=Package(name:"Post",products:[.library(name:"Post",targets:["Post"])],targets:[.target(name:"Post")])
`
	const code = `public enum Labels {
  public static let size = ${before ? 4 : 8}
  public static let count = 4
  ${before ? "public static let length = 4" : ""}
  public static func price(${before ? "boxes" : "items"}: Int) -> Int { ${before ? "boxes" : "items"} * 5 }
  public static func rate() throws -> Int { ${before ? "return 4" : "throw PriceError()"} }
}
public struct PriceError: Error {}
public struct Parcel {
  public let weight: Int
  ${before ? "public let address: String" : ""}
}
${before ? "public struct Letter {}" : '@available(*, unavailable, renamed: "Parcel") public typealias Letter = Parcel'}
public enum Shape {case dot(x: Int, ${before ? "y" : "z"}: Int)}
`
	// Build a disposable bare test input without a working tree, hooks, user config or credentials.
	const stream =
		"commit refs/heads/main\ncommitter Fixture <fixture@example.invalid> 1600000000 +0000\ndata 5\nproof\nM 100644 inline Package.swift\ndata " +
		Buffer.byteLength(manifest) +
		"\n" +
		manifest +
		"M 100644 inline Sources/Post/Labels.swift\ndata " +
		Buffer.byteLength(code) +
		"\n" +
		code +
		"\ndone\n"
	await Bun.write(join(folder, "release"), stream)
	const dockerfile = languageDockerfile("swift").split("\n")
	const base = dockerfile.find((line) => line.startsWith("FROM swift:"))!
	return image(before ? "before" : "after", [
		dockerfile[0]!,
		base,
		dockerfile.find((line) => line.includes("/usr/local/bin/bun"))!,
		"COPY release /input",
		"RUN git init --bare --initial-branch=main /proof/0 && git -C /proof/0 fast-import --quiet < /input && git -C /proof/0 tag " +
			version,
		'RUN bun -e \'const sha=key=>Bun.spawnSync(["git","-C","/proof/0","rev-parse",key]).stdout.toString().trim();console.log(JSON.stringify([{name:"' +
			name +
			'",version:"' +
			version +
			'",tools:"' +
			tools +
			'.0",dependencies:[],revision:sha("HEAD"),tree:sha("HEAD^{tree}")}]))\' > /proof/graph.json && chown -R 65534:65534 /proof',
		...dockerfile.slice(dockerfile.findIndex((line) => line.includes("COPY --chmod="))),
	])
}

const changes: SkillCheck[] = [
	{
		mode: "example",
		bad: "Post.Shape.dot(x:y:) is Any",
		good: "Post.Shape.dot(x:z:) is Any",
		before: "value:true",
		after: "diagnostic:missingMember",
		corrected: "value:true",
	},
	{ mode: "removed", member: "Post.Labels.length" },
	{ mode: "minimum", minimum: "5.9" },
	{
		mode: "example",
		bad: "Post.Labels.size",
		good: "Post.Labels.count",
		before: "value:4",
		after: "value:8",
		corrected: "value:4",
	},
	{
		mode: "example",
		bad: "Post.Labels.price(boxes: 2)",
		good: "Post.Labels.price(items: 2)",
		before: "value:10",
		after: "diagnostic:argumentLabel",
		corrected: "value:10",
	},
	{
		mode: "example",
		bad: "try Post.Labels.rate()",
		good: "Post.Labels.count",
		before: "value:4",
		after: "error:PriceError",
		corrected: "value:4",
	},
	{ mode: "removed", member: "Post.Labels.count" },
]

try {
	for (const file of [...swiftObserverFiles, "swiftHostilePackage.ts"])
		await Bun.write(join(folder, file), Bun.file(file))
	const before = await release(true)
	// Keep the sentinel exclusively on the host and require all positive compilation witnesses.
	Bun.env.ISOLATION_SENTINEL = "fixture"
	const hostile = await image("hostile", [
		"FROM " + before,
		"COPY --chmod=0555 swiftHostilePackage.ts /tools/",
		'ENTRYPOINT ["bun","--no-install","/tools/swiftHostilePackage.ts"]',
	])
	const report = docker(["run", ...offlineOptions("large"), hostile])
	if (report.trim().split("\n").length !== 5) throw Error("Missing hostile stage")
	console.log(report.trim())
	const after = await release(false)
	const members = ["Post.Letter", "Post.Parcel.address", "Post.Parcel.weight", "Post.Absent"]
	const oldNames = await observeSwiftMembers(before, members)
	const newNames = await observeSwiftMembers(after, members)
	if (
		oldNames.join() !== "value:true,value:true,value:true,value:false" ||
		newNames.join() !== "value:false,value:false,value:true,value:false"
	)
		throw Error("Unproved Swift references")
	console.log("Alias, removed and retained properties, and missing name confirmed")
	for (const [index, check] of changes.entries()) {
		const previousResult = await observePackageVersion(before, name, check, true, "swift")
		const currentResult = await observePackageVersion(after, name, check, false, "swift")
		const shouldPass = index !== changes.length - 1
		if (!previousResult.passed || currentResult.passed !== shouldPass)
			throw Error("Control " + index + " " + JSON.stringify({ previousResult, currentResult }))
		console.log(index, check.mode, shouldPass ? "proved" : "refused")
	}
} finally {
	if (images.length) docker(["image", "rm", ...images.reverse()])
	rmSync(folder, { recursive: true, force: true })
}
