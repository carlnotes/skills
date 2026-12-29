import { verifySkillEntry, removeCheckImages } from "./runSkillCheck"
import type { SkillEntry, SkillCheck } from "./packageSkills"
const versions = ["4.13.28", "5.0.0", "5.0.6"]
const entries: SkillEntry[] = []
function addHonoCheck(api: string, check: SkillCheck, changed = true) {
	entries.push({
		id: api.toLowerCase(),
		api,
		name: "hono",
		registry: "npm",
		range: ">=5.0.0 <6.0.0",
		changedAt: changed ? "5.0.0" : null,
		checkedThrough: "5.0.6",
		kinds: ["upgrades"],
		source: "https://github.com/honojs/hono/blob/f2d18687692ee6300620f80f392f9eaea2c1ab29/docs/MIGRATION.md",
		lookFor: "Inspect " + api + " usage.",
		why:
			check.mode === "engines"
				? "Node.js 22.12.0 is required."
				: check.mode === "import"
					? "The " + check.path + " subpath no longer resolves."
					: check.mode === "export"
						? check.member + " was removed."
						: "Compare " + api + " at the two releases.",
		fix: "Use the compatible " + api + " form.",
		check,
	})
}
function addHonoRuntimeCheck(
	api: string,
	code: string,
	from: string,
	to: string,
	before: string,
	after: string,
	corrected: string,
	changed = true,
) {
	const bad = "import { Hono } from 'hono'\n" + code
	addHonoCheck(api, { mode: "runtime", bad, good: bad.replace(from, to), before, after, corrected }, changed)
}
addHonoCheck("bun", { mode: "import", path: "hono/bun" })
addHonoRuntimeCheck(
	"json",
	"export default async()=>{const app=new Hono(); app.get('/',c=>{try{return c.json(undefined)}catch(e){return c.text(e.name,{status:400})}});return (await app.request('/')).text()}",
	"undefined",
	"null",
	'value:""',
	'value:"TypeError"',
	'value:"null"',
)
addHonoRuntimeCheck(
	"cause",
	"export default async()=>{const app=new Hono();app.onError((e,c)=>c.text(String(e.cause)));app.get('/',()=>{throw 'test'});try{return await (await app.request('/')).text()}catch{return 'escaped'}}",
	"String(e.cause)",
	"e.cause==='test'?'handled':'other'",
	'value:"escaped"',
	'value:"test"',
	'value:"handled"',
)
addHonoRuntimeCheck(
	"cookie",
	"import {getSignedCookie,setSignedCookie} from 'hono/cookie'\nexport default async()=>{const app=new Hono();app.get('/',async c=>{await setSignedCookie(c,'a','value','fixture');return c.text('ok')});app.get('/read',async c=>c.text(String(await getSignedCookie(c,'fixture','b')==='value')));const pair=(await app.request('/')).headers.get('set-cookie').split(';')[0];return await (await app.request('/read',{headers:{cookie:pair.replace('a=','b=')}})).text()}",
	"setSignedCookie(c,'a'",
	"setSignedCookie(c,'b'",
	'value:"true"',
	'value:"false"',
	'value:"true"',
)
addHonoRuntimeCheck(
	"routePath",
	"import {routePath} from 'hono/route'\nexport default async()=>{const app=new Hono();let path;app.use('/api/*',async(c,next)=>{await next();path=routePath(c)});app.get('/api/x',c=>c.text('ok'));await app.request('/api/x');return path}",
	"routePath(c)",
	"routePath(c,-1)",
	'value:"/api/x"',
	'value:"/api/*"',
	'value:"/api/x"',
)
for (const member of ["mount", "fire"])
	addHonoCheck(member, { mode: "export", path: "hono", member: "Hono.prototype." + member })
addHonoCheck("HonoRequest", { mode: "export", path: "hono/request", member: "HonoRequest.prototype.routePath" })
addHonoRuntimeCheck(
	"files",
	"export default async()=>{const app=new Hono();app.get('/files/*/:name?',c=>c.text('ok'));return (await app.request('/files/x/y')).status}",
	"/:name?",
	"",
	"value:200",
	"error:Error",
	"value:200",
)
const bad =
	"import type { HonoRequest } from 'hono'\ndeclare const req: HonoRequest\nasync function read() {\n const body = await req.json()\n return body.name\n}"
addHonoCheck("request", {
	mode: "types",
	bad,
	good: bad.replace(
		"return body.name",
		"return typeof body === 'object' && body !== null && 'name' in body ? body.name : undefined",
	),
	diagnostic: 18046,
	line: 5,
	identifier: "body",
})
addHonoCheck("engines", { mode: "engines", minimum: "22.12.0" })
addHonoRuntimeCheck(
	"shared",
	"export default async()=>{const app=new Hono();app.post('/',async c=>{const shared=await c.req.json();return c.text(String(shared===await c.req.json()))});return (await app.request('/',{method:'POST',body:'{}'})).text()}",
	"shared===await c.req.json()",
	"shared!==null?'ok':'none'",
	'value:"false"',
	'value:"true"',
	'value:"ok"',
	false,
)
addHonoRuntimeCheck(
	"wildcard",
	"export default async()=>{const app=new Hono();app.get('/wildcard/*',c=>c.text('ok'));return (await app.request('/wildcard/a/b')).status}",
	"/wildcard/a/b",
	"/wildcard/a",
	"value:200",
	"value:404",
	"value:200",
	false,
)

// Measure these additional compatibility cases separately from the nine migration labels.
addHonoCheck("CommonJS", { mode: "commonjs", path: "hono" })
addHonoCheck("node10", {
	mode: "compiler",
	path: "hono/cookie",
	setting: "node10",
	replacement: "bundler",
	diagnostic: 2307,
})
addHonoCheck("node16", {
	mode: "compiler",
	path: "hono",
	setting: "node16",
	replacement: "nodenext",
	diagnostic: 1479,
})
addHonoCheck("getSignedCookie", {
	mode: "storedValue",
	write:
		"import {Hono} from 'hono'\nimport {setSignedCookie} from 'hono/cookie'\nexport default async()=>{const app=new Hono();app.get('/',async c=>{await setSignedCookie(c,'cart','item','fixture');return c.text('ok')});return (await app.request('/')).headers.get('set-cookie').split(';')[0]}",
	read: "import {Hono} from 'hono'\nimport {getSignedCookie} from 'hono/cookie'\nexport default async(cookie)=>{const app=new Hono();let valid=false;app.get('/',async c=>{valid=(await getSignedCookie(c,'fixture','cart'))==='item';return c.text('ok')});await app.request('/',{headers:{cookie:cookie}});return valid}",
})

try {
	for (const entry of entries) {
		let result
		try {
			result = await verifySkillEntry(entry, versions)
		} catch (e) {
			console.log(entry.api, String(e))
			process.exitCode = 1
			continue
		}
		console.log(JSON.stringify(result))
		if (result.status !== (["shared", "wildcard"].includes(entry.api) ? "failed" : "passed")) process.exitCode = 1
	}
} finally {
	await removeCheckImages()
}
