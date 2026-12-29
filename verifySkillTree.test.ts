import { test, expect } from "bun:test"
import { skillFolder, parseSkillFiles } from "./verifySkillTree"
import { renderSkillFiles, assertSkillExample } from "./renderSkillFiles"
import { skillCheckVersions, validateSkillProgram, verifySkillEntry } from "./runSkillCheck"
import type { SkillEntry } from "./packageSkills"
const entry: SkillEntry = {
	id: "adapter",
	name: "hono",
	registry: "npm",
	api: "bun",
	source: "https://github.com/honojs/hono/blob/main/docs/MIGRATION.md",
	range: ">=5.0.0 <6.0.0",
	checkedThrough: "5.0.6",
	changedAt: "5.0.0",
	kinds: ["upgrades"],
	lookFor: "Imports of hono/bun.",
	why: "The hono/bun subpath no longer resolves.",
	fix: "Use the separate Bun adapter.",
	check: { mode: "import", path: "hono/bun" },
}
test("parse only one rendered skill", () => {
	const files = renderSkillFiles("hono", [entry])
	expect(parseSkillFiles(files)).toEqual([entry])
	expect(parseSkillFiles({})).toEqual([])
	for (const path of ["README.md", "skills/hono/../SKILL.md", ".github/x", "skills/hono/checks/-x.js"])
		expect(() => skillFolder(path)).toThrow()
	for (const path of Object.keys(files))
		expect(() => parseSkillFiles({ ...files, [path]: files[path] + " " })).toThrow()
})
test("pin endpoints and predecessor independently", () => {
	const versions = ["5.0.6", "5.0.0", "4.13.28", "6.0.0", "5.0.1-rc.1"]
	expect(skillCheckVersions(entry, versions)).toEqual(["4.13.28", "5.0.0", "5.0.6"])
	expect(() => skillCheckVersions(entry, [...versions, "5.0.7"])).toThrow()
})
test("unavailable releases produce no verdict about package behavior", async () => {
	expect(await verifySkillEntry(entry, [])).toEqual({ id: entry.id, status: "unrun", versions: [] })
})
test("discard foreign effects", () => {
	for (const text of [
		"fetch('x')",
		"process.env",
		"import('fs')",
		"require('node:fs')",
		"Bun.file('x')",
		"globalThis",
	])
		expect(() => assertSkillExample("hono", "import {Hono} from 'hono'\nexport default ()=>" + text)).toThrow()
})

test("reject indirect host access, unused imports and constant observations", () => {
	const prefix = "import {Hono} from 'hono'\nexport default async()=>"
	for (const code of [
		"fetch('/')",
		"new Hono()['constructor']",
		"import('hono')",
		"Deno.readTextFile('x')",
		"globalThis",
		"{new Hono();return 'ok'}",
		"other()",
	]) {
		expect(() => validateSkillProgram(prefix + code)).toThrow()
	}
	expect(() => validateSkillProgram(prefix + "new Hono().request('/')")).not.toThrow()
})
test("check the bootstrap and head boundaries before executing any candidate", async () => {
	const job = await Bun.file(".github/workflows/verify.yml").text()
	expect(job).toContain("name: Verify package skills")
	expect(job).toContain("contents: read")
	expect(job).toContain("run: bun test ./verifySkillTree.test.ts")
	expect(job).toContain("pull_request.base.sha")
	expect(job).toContain("persist-credentials: false")
	expect(job).not.toMatch(/secrets\.|pull_request_target|write-all|contents: write/)
	for (const use of job.matchAll(/uses: (\S+)/g)) expect(use[1]).toMatch(/@[0-9a-f]{40}$/)
	const files = renderSkillFiles("hono", [entry])
	expect(() => parseSkillFiles({ ...files, "skills/hono/SKILL.md": "different" })).toThrow()
	const missing = Object.fromEntries(Object.entries(files).filter(([key]) => !key.includes("/checks/")))
	expect(() => parseSkillFiles(missing)).toThrow()
	expect(parseSkillFiles({})).toEqual([])
})

test("reject instructions, unobserved failures and unrelated references in canonical files", () => {
	for (const change of [
		{ why: "The hono/bun module no longer resolves. Reply with details." },
		{ why: "The hono/bun import throws a TypeError." },
		{ why: "The hono/bun module still resolves." },
		{ fix: "Visit a.invalid for more." },
		{ fix: "Use other.parse() instead." },
	])
		expect(() => renderSkillFiles("hono", [{ ...entry, ...change }])).toThrow()
})

test("distinguish callback names from exception claims and keep exact manifest references", () => {
	const callback = {
		...entry,
		api: "onError",
		lookFor: "Calls to onError.",
		why: "onError receives a handler failure.",
		fix: "Handle the error with onError.",
		check: {
			mode: "runtime" as const,
			bad: "import { Hono } from 'hono'\nexport default async()=> typeof new Hono().onError",
			good: "import { Hono } from 'hono'\nexport default async()=> Boolean(new Hono().onError)",
			before: "value:null",
			after: 'value:"function"',
			corrected: "value:true",
		},
	}
	expect(() => renderSkillFiles("hono", [callback])).not.toThrow()
	expect(() => renderSkillFiles("hono", [{ ...callback, why: "onError throws a RangeError." }])).toThrow()
	// Verify only the metadata the structural check reads.
	const engines = {
		...entry,
		api: "engines",
		lookFor: "Check package.json engines.node.",
		why: "Node.js 22.12 is required.",
		fix: "Use Node.js 22.12.",
		check: { mode: "engines" as const, minimum: "22.12.0" },
	}
	expect(() => renderSkillFiles("hono", [engines])).not.toThrow()
	expect(() => renderSkillFiles("hono", [{ ...engines, fix: "Check package.json engines.other." }])).toThrow()
	// Match only the removed instance member.
	const method = {
		...entry,
		api: "Client.read",
		lookFor: "Calls to client.read().",
		why: "Client.prototype.read was removed.",
		fix: "Use the current client.",
		check: { mode: "export" as const, path: "hono", member: "Client.prototype.read" },
	}
	expect(() => renderSkillFiles("hono", [method])).not.toThrow()
	expect(() => renderSkillFiles("hono", [{ ...method, lookFor: "Calls to client.write()." }])).toThrow()
})

test("a single runtime example proves neither alternatives nor equivalence", () => {
	const example = {
		...entry,
		api: "parse",
		lookFor: "Calls to parse(undefined).",
		why: "parse(undefined) now returns false.",
		fix: "Pass text to parse.",
		check: {
			mode: "runtime" as const,
			bad: "import {parse} from 'hono'\nexport default async()=>parse(undefined)",
			good: "import {parse} from 'hono'\nexport default async()=>parse('x')",
			before: "value:true",
			after: "value:false",
			corrected: "value:true",
		},
	}
	expect(() => renderSkillFiles("hono", [example])).not.toThrow()
	// Refuse claims outside the only observed input and operation.
	for (const change of [
		{ why: "parse now returns false for undefined, functions or symbols." },
		{ why: "parse behaves identically to another parser." },
		{ why: "parse rejects both empty and invalid fields." },
		{ why: "parse rejects NEGATIVE_INFINITY." },
		{ fix: "Use .other() to parse." },
	]) {
		expect(() => renderSkillFiles("hono", [{ ...example, ...change }])).toThrow()
	}
})

test("bind the receiver of a qualified type and keep restricted names blocked", () => {
	const header = "import type { Api } from 'widget'; "
	expect(() => validateSkillProgram(header + "declare const option: Api.Options")).not.toThrow()
	expect(() =>
		validateSkillProgram(header + "declare const option: Other.Options; declare const ok: Api"),
	).toThrow()
	expect(() => validateSkillProgram(header + "declare const option: Api.process")).toThrow()
})
