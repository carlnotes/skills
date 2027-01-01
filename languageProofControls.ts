import { verifySkillEntry, removeCheckImages } from "./runSkillCheck"
import type { SkillEntry, SkillRegistry, SkillCheck } from "./packageSkills"
import { measuredSkillAdvice } from "./languageSkillChecks"
import { verifiedSkillEntry } from "./renderSkillFiles"
export const controlVersions = {
	pypi: ["3.26.1", "4.0.0"],
	go: ["v2.27.7", "v3.1.0"],
	cargo: ["0.7.15", "1.0.0"],
	maven: ["9.12.0", "10.0.0"],
	nuget: ["11.11.0", "12.0.0"],
	composer: ["2.6.0", "3.0.0"],
	rubygems: ["2.2.8", "3.0.0"],
}
export const controlPackages = {
	pypi: "marshmallow",
	go: "github.com/urfave/cli/v3",
	cargo: "winnow",
	maven: "org.apache.lucene:lucene-core",
	nuget: "fluentvalidation",
	composer: "doctrine/collections",
	rubygems: "rack",
}
const controlGuideUrls = {
	pypi: "https://marshmallow.readthedocs.io/en/stable/upgrading.html",
	go: "https://cli.urfave.org/migrate-v2-to-v3/",
	cargo: "https://github.com/winnow-rs/winnow/blob/main/CHANGELOG.md",
	maven: "https://lucene.apache.org/core/10_0_0/MIGRATE.html",
	nuget: "https://docs.fluentvalidation.net/en/latest/upgrading-to-12.html",
	composer: "https://github.com/doctrine/collections/blob/3.1.x/UPGRADE.md",
	rubygems: "https://raw.githubusercontent.com/rack/rack/main/UPGRADE-GUIDE.md",
}
export type ControlRegistry = Exclude<SkillRegistry, "npm" | "swift" | "cpp">
const proofCases: Record<ControlRegistry, (string | SkillCheck)[]> = {
	pypi: [
		"fields.Field.default",
		"fields.Field.missing",
		{
			mode: "example",
			bad: "pkg.Schema(context=None).many",
			good: "pkg.Schema().many",
			before: "value:false",
			after: "error:TypeError",
			corrected: "value:false",
		},
		"Schema",
	],
	go: ["App", "NewApp", "Context", "Command"],
	cargo: ["stream.BitOffsets", "combinator.permutation", "ascii.escaped_transform", "Parser"],
	maven: [
		"org.apache.lucene.search.IndexSearcher::doc",
		"org.apache.lucene.index.IndexReader::document",
		"org.apache.lucene.index.IndexReader::getTermVectors",
		"org.apache.lucene.index.IndexReader",
	],
	nuget: [
		"FluentValidation.CascadeMode::StopOnFirstFailure",
		"FluentValidation.AbstractValidator::Transform",
		"FluentValidation.AbstractValidator::TransformForEach",
		"FluentValidation.CascadeMode",
	],
	composer: [
		"Doctrine.Common.Collections.Criteria::ASC",
		"Doctrine.Common.Collections.Criteria::DESC",
		{
			mode: "example",
			bad: "Doctrine\\Common\\Collections\\Criteria::create()->setFirstResult(null)->getFirstResult()",
			good: "Doctrine\\Common\\Collections\\Criteria::create()->setFirstResult(0)->getFirstResult()",
			before: "value:null",
			after: "error:TypeError",
			corrected: "value:0",
		},
		"Doctrine.Common.Collections.Criteria",
	],
	rubygems: ["Rack::Server", "Rack::Handler", "Rack::Session", "Rack::Request"],
}
// Claim a change at one release that holds until the next major. A structural claim has fixed wording.
export function toControlEntry({
	version,
	api = "",
	...claim
}: Pick<SkillEntry, "registry" | "name" | "id" | "source" | "check"> & { version: string; api?: string }) {
	const next = (claim.registry === "go" ? "v" : "") + (Number(version.replace(/^v/, "").split(".")[0]) + 1) + ".0.0"
	const advice = measuredSkillAdvice(claim.check, claim.registry) ?? {
		api,
		lookFor: "Uses of " + api + ".",
		why: "Compare " + api + " at the two releases.",
		fix: "Use the compatible " + api + " form.",
	}
	return verifiedSkillEntry({
		...claim,
		...advice,
		range: ">=" + version + " <" + next,
		changedAt: version,
		checkedThrough: version,
		kinds: ["upgrades"],
	})
}
function proofControl(registry: ControlRegistry, index: number) {
	const item = proofCases[registry][index]!
	return toControlEntry({
		registry,
		name: controlPackages[registry],
		version: controlVersions[registry][1]!,
		id: registry + "-control-" + index,
		source: controlGuideUrls[registry],
		check: typeof item === "string" ? { mode: "removed", member: item } : item,
		api: registry === "pypi" ? "Schema" : "setFirstResult",
	})
}
export async function runLanguageControls(registries = Object.keys(proofCases) as ControlRegistry[]) {
	const work = registries.flatMap((registry) =>
		proofCases[registry].map((_, i) => ({ registry, i, entry: proofControl(registry, i) })),
	)
	if (Bun.argv.includes("--validate")) return
	async function measure() {
		while (work.length) {
			const { registry, i, entry } = work.shift()!
			const result = await verifySkillEntry(entry, controlVersions[registry])
			console.log(registry, i, result.status)
			if (result.status !== (i === 3 ? "failed" : "passed")) process.exitCode = 1
		}
	}
	try {
		await Promise.all([measure(), measure(), measure()])
	} finally {
		await removeCheckImages()
	}
}
if (import.meta.main) await runLanguageControls()
