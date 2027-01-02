---
name: hono
description: Lists tested changes in the npm package hono, versions 2.1.0 to 2.7.8, 3.0.0 to 3.12.12, 4.0.0 to 4.13.28, 5.0.0 to 5.0.8, with fixes. Use when writing, reviewing or upgrading code that imports hono.
---

# hono

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/98ac307a-e563-4275-9156-da39d46626b2)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 82 of 157 listed changes. See the [official guide](https://github.com/honojs/hono/blob/62afa2ad9d617db720ba97a1bec20aa75116f615/docs/MIGRATION.md) (Guide 1) for details.

## Changes

- [`CommonJS`](references/changes-1.md#change-1) · The package entry point for hono now resolves to an ES module. · `>=5.0.0 <6.0.0`
- [`Hono`](references/changes-1.md#change-2) · The WorkerEnv type argument with a top-level KV property is rejected by the Hono constructor · `>=2.1.0 <3.0.0`
- [`Hono`](references/changes-1.md#change-3) · rejects Env when Bindings is declared as an interface · `>=3.0.0 <4.0.0`
- [`Hono.prototype.fire`](references/changes-1.md#change-4) · was removed. · `>=5.0.0 <6.0.0`
- [`Hono.prototype.mount`](references/changes-1.md#change-5) · was removed. · `>=5.0.0 <6.0.0`
- [`HonoRequest.prototype.routePath`](references/changes-1.md#change-6) · was removed. · `>=5.0.0 <6.0.0`
- [`JSX.IntrinsicElements`](references/changes-1.md#change-7) · The type of props.href includes a signal that has no startsWith property · `>=5.0.0 <6.0.0`
- [`PatternRouter`](references/changes-1.md#change-8) · returns a handler for a path with other text in place of the * at the end of a segment · `>=5.0.0 <6.0.0`
- [`PatternRouter`](references/changes-1.md#change-9) · returns a handler when the path has only the literal text of the wildcard segment · `>=5.0.0 <6.0.0`
- [`PatternRouter`](references/changes-1.md#change-10) · throws an Error when a route with an optional parameter after a wildcard is registered and matched · `>=5.0.0 <6.0.0`
- [`PropsWithChildren`](references/changes-1.md#change-11) · The props type of Layout declared with FC has no children property. · `>=4.0.0 <5.0.0`
- [`RegExpRouter`](references/changes-1.md#change-12) · throws an Error when /x*/y and /x/* are registered together on one instance · `>=5.0.0 <6.0.0`
- [`RegExpRouter`](references/changes-1.md#change-13) · throws an Error when a route with an optional parameter after a wildcard is registered and matched · `>=5.0.0 <6.0.0`
- [`RegExpRouter`](references/changes-1.md#change-14) · returns one handler for a path with nothing after x in the wildcard segment · `>=5.0.0 <6.0.0`
- [`RegExpRouter`](references/changes-1.md#change-15) · finds no handler for a path that relied on * in the middle of a segment · `>=5.0.0 <6.0.0`
- [`SSG_DISABLED_RESPONSE`](references/changes-1.md#change-16) · was removed. · `>=5.0.0 <6.0.0`
- [`SmartRouter`](references/changes-1.md#change-17) · A SmartRouter app with the route /files/*/:name? throws when it handles a request · `>=5.0.0 <6.0.0`
- [`TrieRouter`](references/changes-1.md#change-18) · returns a handler for a path with other text in place of the * at the end of a segment · `>=5.0.0 <6.0.0`
- [`TrieRouter`](references/changes-1.md#change-19) · throws an Error when a route with an optional parameter after a wildcard is registered and matched · `>=5.0.0 <6.0.0`
- [`TrieRouter`](references/changes-1.md#change-20) · returns a handler when the path has only the literal text of the wildcard segment · `>=5.0.0 <6.0.0`
- [`TrieRouter`](references/changes-1.md#change-21) · finds no handler when the segment in the * position is empty · `>=5.0.0 <6.0.0`
- [`UnOfficalStatusCode`](references/changes-1.md#change-22) · The module hono/utils/http-status has no exported member UnOfficalStatusCode · `>=5.0.0 <6.0.0`
- [`afterGenerateHook`](references/changes-1.md#change-23) · toSSG does not call an afterGenerateHook set directly in its options · `>=5.0.0 <6.0.0`
- [`afterGenerateHook`](references/changes-1.md#change-24) · The toSSG options type no longer has an afterGenerateHook property · `>=5.0.0 <6.0.0`
- [`afterResponseHook`](references/changes-1.md#change-25) · The toSSG options type no longer has an afterResponseHook property · `>=5.0.0 <6.0.0`
- [`afterResponseHook`](references/changes-1.md#change-26) · toSSG does not call an afterResponseHook set directly in its options · `>=5.0.0 <6.0.0`
- [`auth`](references/changes-1.md#change-27) · The rejection response from the nested auth call is lost when the outer handler does not return it · `>=2.3.0 <3.0.0`
- [`basicAuth`](references/changes-1.md#change-28) · The response status check for 401 returns false with the awaited basicAuth call · `>=2.3.0 <3.0.0`
- [`beforeRequestHook`](references/changes-1.md#change-29) · toSSG does not call a beforeRequestHook set directly in its options · `>=5.0.0 <6.0.0`
- [`beforeRequestHook`](references/changes-1.md#change-30) · The toSSG options type no longer has a beforeRequestHook property · `>=5.0.0 <6.0.0`
- [`c.json`](references/changes-1.md#change-31) · throws a TypeError when passed undefined · `>=5.0.0 <6.0.0`
- [`c.json`](references/changes-1.md#change-32) · throws a TypeError when its argument is a symbol · `>=5.0.0 <6.0.0`
- [`c.json`](references/changes-2.md#change-33) · throws a TypeError when its argument is a function · `>=5.0.0 <6.0.0`
- [`c.req`](references/changes-2.md#change-34) · instanceof Request evaluates to false inside the route handler · `>=3.0.0 <4.0.0`
- [`c.req.json`](references/changes-2.md#change-35) · A later c.req.json call returns the same object with the earlier edits still in it · `>=5.0.0 <6.0.0`
- [`c.req.json`](references/changes-2.md#change-36) · Reading body.name from the untyped c.req.json result fails strict type checking · `>=5.0.0 <6.0.0`
- [`c.req.queries`](references/changes-2.md#change-37) · The tags value from c.req.queries may be undefined and cannot be assigned to the string array list · `>=5.0.0 <6.0.0`
- [`c.req.query`](references/changes-2.md#change-38) · The name value from c.req.query may be undefined and cannot be assigned to the string text · `>=5.0.0 <6.0.0`
- [`checkOptionalParameter`](references/changes-2.md#change-39) · was removed. · `>=5.0.0 <6.0.0`
- [`cloneRawRequest`](references/changes-2.md#change-40) · The Content-Length header is missing from the cloneRawRequest result when a BOM was removed from the cached text · `>=5.0.0 <6.0.0`
- [`docType`](references/changes-2.md#change-41) · The rendered response text starts with a doctype when docType is omitted. · `>=4.0.0 <5.0.0`
- [`engines`](references/changes-2.md#change-42) · Node.js 22.12.0 is required. · `>=5.0.0 <6.0.0`
- [`getColorEnabledAsync`](references/changes-2.md#change-43) · was removed. · `>=5.0.0 <6.0.0`
- [`getQueryStrings`](references/changes-2.md#change-44) · was removed. · `>=5.0.0 <6.0.0`
- [`getSignedCookie`](references/changes-2.md#change-45) · in v5 does not verify a signed cookie issued by v4 · `>=5.0.0 <6.0.0`
- [`getSignedCookie`](references/changes-2.md#change-46) · does not return a value that was signed under a different cookie name · `>=5.0.0 <6.0.0`
- [`hashFunction`](references/changes-2.md#change-47) · A Basic Auth Middleware hashFunction that returns a number fails type checking · `>=5.0.0 <6.0.0`
- [`hashFunction`](references/changes-2.md#change-48) · A Basic Auth Middleware hashFunction with an object parameter fails to compile · `>=5.0.0 <6.0.0`
- [`hashFunction`](references/changes-2.md#change-49) · The bearerAuth hashFunction option rejects a function with an object parameter at type check · `>=5.0.0 <6.0.0`
- [`hashFunction`](references/changes-2.md#change-50) · A Bearer Auth Middleware hashFunction that returns a number fails type checking · `>=5.0.0 <6.0.0`
- [`hono/aws-lambda`](references/changes-2.md#change-51) · The hono/aws-lambda subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/bun`](references/changes-2.md#change-52) · The hono/bun subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/cloudflare-pages`](references/changes-2.md#change-53) · The hono/cloudflare-pages subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/cloudflare-workers`](references/changes-2.md#change-54) · The hono/cloudflare-workers subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/deno`](references/changes-2.md#change-55) · The hono/deno subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/lambda-edge`](references/changes-2.md#change-56) · The hono/lambda-edge subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/netlify`](references/changes-2.md#change-57) · The hono/netlify subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/router/static-router`](references/changes-2.md#change-58) · The hono/router/static-router subpath no longer resolves. · `>=3.0.0 <4.0.0`
- [`hono/serve-static`](references/changes-2.md#change-59) · The hono/serve-static subpath no longer resolves. · `>=3.0.0 <4.0.0`
- [`hono/service-worker`](references/changes-2.md#change-60) · The hono/service-worker subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/tiny`](references/changes-2.md#change-61) · Adding a route with a backreference in its parameter regex throws an error in hono/tiny · `>=5.0.2 <6.0.0`
- [`hono/tiny`](references/changes-2.md#change-62) · Adding a route with a named group in its parameter regex throws an Error in hono/tiny · `>=5.0.2 <6.0.0`
- [`hono/vercel`](references/changes-2.md#change-63) · The hono/vercel subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`invalidAuthenticationHeaderMessage`](references/changes-2.md#change-64) · The response body does not equal the invalidAuthenticationHeaderMessage text · `>=5.0.0 <6.0.0`
- [`invalidTokenMessage`](references/changes-3.md#change-65) · The invalidTokenMessage option no longer sets the response text of a rejected request · `>=5.0.0 <6.0.0`
- [`matchedRoutes`](references/changes-3.md#change-66) · c.req.matchedRoutes is not an array in the handler · `>=5.0.0 <6.0.0`
- [`noAuthenticationHeaderMessage`](references/changes-3.md#change-67) · The response body does not equal the noAuthenticationHeaderMessage text · `>=5.0.0 <6.0.0`
- [`node10`](references/changes-3.md#change-68) · The node10 configuration reports TS2307 for this import. · `>=5.0.0 <6.0.0`
- [`node16`](references/changes-3.md#change-69) · The node16 configuration reports TS1479 for this import. · `>=5.0.0 <6.0.0`
- [`onError`](references/changes-3.md#change-70) · The string thrown by the handler goes to onError and the middleware catch block around next does not receive it · `>=5.0.0 <6.0.0`
- [`onError`](references/changes-3.md#change-71) · A string thrown by middleware now goes to onError, so the catch block around app.request does not receive it · `>=5.0.0 <6.0.0`
- [`onError`](references/changes-3.md#change-72) · The string thrown by the handler no longer reaches the catch block around app.request · `>=5.0.0 <6.0.0`
- [`parseSigned`](references/changes-3.md#change-73) · does not verify a cookie that serializeSigned signed under a different cookie name · `>=5.0.0 <6.0.0`
- [`parseSigned`](references/changes-3.md#change-74) · does not verify a value that serializeSigned signed under a different cookie name · `>=5.0.0 <6.0.0`
- [`parseSigned`](references/changes-3.md#change-75) · in v5 does not return the value of a signed cookie string issued by v4 · `>=5.0.0 <6.0.0`
- [`pathResolve`](references/changes-3.md#change-76) · The pathResolve option fails type checking as an unknown property · `>=5.0.0 <6.0.0`
- [`router`](references/changes-3.md#change-77) · The app returns a not found status for a path with an empty segment in the * position · `>=5.0.0 <6.0.0`
- [`router`](references/changes-3.md#change-78) · LinearRouter finds no handler when the segment in the * position is empty · `>=5.0.0 <6.0.0`
- [`serveStatic`](references/changes-3.md#change-79) · The options object passed to serveStatic lacks the required manifest property · `>=4.0.0 <4.12.19`
- [`timingSafeEqual`](references/changes-3.md#change-80) · A boolean argument to timingSafeEqual fails type checking · `>=5.0.0 <6.0.0`
- [`timingSafeEqual`](references/changes-3.md#change-81) · rejects an object argument at type check · `>=5.0.0 <6.0.0`
- [`validator`](references/changes-3.md#change-82) · The route handler is not reached when validator receives only a callback · `>=3.0.0 <4.0.0`

## Other guides

[Guide 2](https://github.com/honojs/hono/blob/68b134ab1736c650e1124561d2a8a83f559968a4/docs/MIGRATION.md) · [Guide 3](https://github.com/honojs/hono/blob/e0073a74542142b9c104cafe10b10d7118cdf3bf/docs/MIGRATION.md) · [Guide 4](https://github.com/honojs/hono/releases/tag/v5.0.2)
