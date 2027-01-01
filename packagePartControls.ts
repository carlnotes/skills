import { toControlEntry } from "./languageProofControls"
import { offlineOptions } from "./offlineContainer"
import type { SkillCheck, SkillRegistry } from "./packageSkills"
import { getCheckImage, observePackageVersion, removeCheckImages, verifySkillEntry } from "./runSkillCheck"

type Outcome = "passed" | "failed" | "unrun"
type PartPackage = {
	registry: SkillRegistry
	name: string
	source: string
	// List the release before the change and the release that made it.
	versions: [string, string]
	claims: { api?: string; check: SkillCheck; expected: Outcome }[]
}
// Claim that a part of the package lost a name.
function removedName(packagePart: string, member: string, expected: Outcome) {
	return { check: { mode: "removed" as const, member, packagePart }, expected }
}
// Read the SQL client that a database of drizzle-orm offers. The database needs the package postgres.
function readClient(peerPackage: string): SkillCheck {
	const bad = [
		"import { drizzle } from 'drizzle-orm/postgres-js'",
		"import connect from '" + peerPackage + "'",
		"export default async () => typeof drizzle(connect('postgres://localhost:1/cups')).$client",
	].join("\n")
	return {
		mode: "runtime",
		peerPackage,
		bad,
		good: bad.replace("$client", "query"),
		before: 'value:"undefined"',
		after: 'value:"function"',
		corrected: 'value:"object"',
	}
}

// Cover packages that code imports under another name than their own, a package that needs a peer, and a release that
// pip can't install here.
const partPackages: PartPackage[] = [
	{
		registry: "go",
		name: "github.com/prometheus/client_golang",
		source: "https://github.com/prometheus/client_golang/releases/tag/v1.25.0",
		versions: ["v1.24.1", "v1.25.0"],
		claims: [
			removedName("api/prometheus/v1", "TSDBBlocksBlockMetadata", "passed"),
			removedName("api/prometheus/v1", "TSDBBlocksCompaction", "passed"),
			removedName("api/prometheus/v1", "TSDBBlocksStats", "passed"),
			removedName("api/prometheus/v1", "TSDBBlocksResult", "failed"),
		],
	},
	{
		registry: "go",
		name: "github.com/confluentinc/confluent-kafka-go/v2",
		source: "https://github.com/confluentinc/confluent-kafka-go/releases/tag/v2.15.0",
		versions: ["v2.14.2", "v2.15.0"],
		claims: [
			{
				api: "kafka.Error.IsTimeout",
				expected: "passed",
				check: {
					mode: "example",
					packagePart: "kafka",
					bad: 'pkg.NewError(pkg.ErrMsgTimedOut, "late", false).IsTimeout()',
					good: 'pkg.NewError(pkg.ErrMsgTimedOut, "late", false).IsFatal()',
					before: "value:false",
					after: "value:true",
					corrected: "value:false",
				},
			},
		],
	},
	{
		registry: "pypi",
		name: "protobuf",
		source: "https://protobuf.dev/news/v30/",
		versions: ["5.29.6", "6.30.0"],
		claims: [
			removedName("google.protobuf.message_factory", "MessageFactory.GetPrototype", "passed"),
			removedName("google.protobuf.message_factory", "MessageFactory", "failed"),
		],
	},
	{
		// The checks run on Python 3.13, and the second release needs a newer one. So only its minimum has a proof.
		registry: "pypi",
		name: "tdom",
		source: "https://github.com/t-strings/tdom/releases",
		versions: ["0.0.1", "0.0.5"],
		claims: [
			{ check: { mode: "minimum", minimum: "3.14" }, expected: "passed" },
			{ check: { mode: "removed", member: "example_function" }, expected: "unrun" },
		],
	},
	{
		registry: "rubygems",
		name: "net-ssh",
		source: "https://github.com/net-ssh/net-ssh/blob/v8.0.0/CHANGES.txt",
		versions: ["7.3.11", "8.0.0"],
		claims: [
			removedName("net/ssh", "Net::SSH::Transport::Session::CompatibleVerifier", "passed"),
			removedName("net/ssh", "Net::SSH::Transport::Session", "failed"),
		],
	},
	{
		registry: "cargo",
		name: "syn",
		source: "https://github.com/dtolnay/syn/releases/tag/2.0.0",
		versions: ["1.0.109", "2.0.0"],
		claims: [removedName("full", "ItemMacro2", "passed"), removedName("full", "ItemMacro", "failed")],
	},
	{
		registry: "nuget",
		name: "nunit",
		source: "https://docs.nunit.org/articles/nunit/release-notes/breaking-changes.html",
		versions: ["3.14.0", "4.0.0"],
		claims: [
			removedName("nunit.framework", "NUnit.Framework.CollectionAssert", "passed"),
			removedName("nunit.framework", "NUnit.Framework.Assert", "failed"),
			{ check: { mode: "minimum", minimum: "6.0" }, expected: "passed" },
		],
	},
	{
		registry: "npm",
		name: "drizzle-orm",
		source: "https://github.com/drizzle-team/drizzle-orm/releases/tag/0.34.0",
		versions: ["0.33.0", "0.34.0"],
		claims: [
			{ api: "drizzle", check: readClient("postgres"), expected: "passed" },
			// The release does not declare this peer.
			{ api: "drizzle", check: readClient("lodash"), expected: "unrun" },
		],
	},
]

// Cover Go calls that return an error beside their value, at one release. None of them needs a server.
type GoCall = { bad: string; good: string; after: string; corrected: string; expected: Outcome }
const goCalls: { name: string; version: string; packagePart?: string; calls: GoCall[] }[] = [
	{
		name: "github.com/prometheus/client_golang",
		version: "v1.25.0",
		packagePart: "api",
		calls: [
			{
				bad: 'pkg.NewClient(pkg.Config{Address: ":bad"})',
				good: 'pkg.NewClient(pkg.Config{Address: "http://localhost:1"})',
				after: 'value:{"error":true,"message":"parse \\":bad\\": missing protocol scheme","value":null}',
				corrected: 'value:{"error":false,"value":{"type":"*api.httpClient"}}',
				expected: "passed",
			},
			// Go's parser refuses a second statement and every package but the checked one. Nothing of them is built.
			...[
				"pkg.NewClient(pkg.Config{}); pkg.Config{}",
				"pkg.NewClient(os.Args[0])",
				"pkg.NewClient(net.Dialer{})",
			].map((bad) => ({
				bad,
				good: 'pkg.Config{Address: "a"}.Address',
				after: "value:1",
				corrected: 'value:"a"',
				expected: "unrun" as const,
			})),
		],
	},
	{
		name: "github.com/confluentinc/confluent-kafka-go/v2",
		version: "v2.15.0",
		packagePart: "kafka",
		calls: [
			{
				bad: 'pkg.NewProducer(&pkg.ConfigMap{"no.such.setting": 1})',
				good: 'pkg.NewProducer(&pkg.ConfigMap{"bootstrap.servers": "localhost:1"})',
				after:
					'value:{"error":true,"message":"No such configuration property: \\"no.such.setting\\"","value":null}',
				corrected: 'value:{"error":false,"value":{"type":"*kafka.Producer"}}',
				expected: "passed",
			},
			// This call returns two values beside its error, and no helper takes them.
			{
				bad: 'new(pkg.Consumer).QueryWatermarkOffsets("cups", 0, 1)',
				good: "new(pkg.Consumer).IsClosed()",
				after: 'value:{"error":true,"message":"Local: Erroneous state","value":0}',
				corrected: "value:true",
				expected: "unrun",
			},
		],
	},
	{
		name: "github.com/redis/go-redis/v9",
		version: "v9.24.1",
		// The second claim names an error that the call does not return.
		calls: (["http", "https"] as const).map((scheme) => ({
			bad: 'pkg.ParseURL("http://localhost")',
			good: 'pkg.ParseURL("redis://localhost:6379/3")',
			after: 'value:{"error":true,"message":"redis: invalid URL scheme: ' + scheme + '","value":null}',
			corrected: 'value:{"error":false,"value":{"type":"*redis.Options"}}',
			expected: scheme === "http" ? "passed" : "failed",
		})),
	},
]

function report(label: string, status: Outcome, expected: Outcome) {
	console.log(label, status, status === expected ? "" : "but expected " + expected)
	if (status !== expected) process.exitCode = 1
}
async function checkGoCalls() {
	for (const { name, version, packagePart, calls } of goCalls) {
		const image = await getCheckImage({ registry: "go", name, version, packagePart })
		for (const { expected, ...call } of calls) {
			const check = { mode: "example" as const, before: call.corrected, packagePart, ...call }
			const status = await observePackageVersion(image, name, check, false).then(
				({ passed }) => (passed ? "passed" : "failed"),
				() => "unrun" as const,
			)
			report("go " + call.bad, status, expected)
		}
	}
}
// Go's parser in the image decides the same list of expressions as the parser of the app.
async function checkGoExpressions() {
	const {
		accepted,
		refused,
	}: Record<string, Record<string, string>> = await Bun.file(new URL("./goExamples.json", import.meta.url)).json()
	const expressions = [...Object.values(accepted!), ...Object.values(refused!)]
	const image = await getCheckImage({ registry: "go", name: "github.com/redis/go-redis/v9", version: "v9.24.1" })
	const parser = Bun.spawn(
		["docker", "run", ...offlineOptions("medium"), "--entrypoint=/tools/goExpressions", image],
		{
			stdin: new TextEncoder().encode(JSON.stringify(expressions)),
			stdout: "pipe",
		},
	)
	const decisions: boolean[] = JSON.parse(await new Response(parser.stdout).text())
	const acceptedCount = Object.keys(accepted!).length
	const wrong = expressions.filter((_, i) => decisions[i] !== i < acceptedCount)
	for (const expression of wrong) console.log("go decided wrong:", expression)
	report("go expressions: " + expressions.length, wrong.length ? "failed" : "passed", "passed")
}

// Build every entry first, so a claim that the rules refuse stops the run before Docker starts.
const entries = partPackages.flatMap(({ versions, claims, ...checkedPackage }) =>
	claims.map(({ expected, ...claim }, i) => ({
		entry: toControlEntry({
			...checkedPackage,
			...claim,
			version: versions[1],
			id: checkedPackage.registry + "-part-" + i,
		}),
		versions,
		expected,
	})),
)
if (!Bun.argv.includes("--validate"))
	try {
		for (const { entry, versions, expected } of entries) {
			const { status } = await verifySkillEntry(entry, versions)
			report([entry.registry, entry.name, entry.api].join(" "), status as Outcome, expected)
		}
		await checkGoCalls()
		await checkGoExpressions()
	} finally {
		await removeCheckImages()
	}
