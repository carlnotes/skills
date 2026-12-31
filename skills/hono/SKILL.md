---
name: hono
description: Lists tested changes in the npm package hono, versions 2.1.0 to 2.7.8, 3.0.0 to 3.12.12, 4.0.0 to 4.13.28, 5.0.0 to 5.0.7, with fixes. Use when writing, reviewing or upgrading code that imports hono.
---

# hono

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/98ac307a-e563-4275-9156-da39d46626b2)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 86 of 122 listed changes. See the [official guide](https://github.com/honojs/hono/blob/62afa2ad9d617db720ba97a1bec20aa75116f615/docs/MIGRATION.md) (Guide 1) for details.

## Changes

- [`CommonJS`](references/changes-1.md#change-1) · The package entry point for hono now resolves to an ES module. · `>=5.0.0 <6.0.0`
- [`Hono`](references/changes-1.md#change-2) · A Hono route with a wildcard in the middle of a segment returns not found for a path it used to match. · `>=5.0.0 <6.0.0`
- [`Hono`](references/changes-1.md#change-3) · The WorkerEnv type argument with a top-level KV property is rejected by the Hono constructor · `>=2.1.0 <3.0.0`
- [`Hono`](references/changes-1.md#change-4) · A Hono app with this route throws when it handles a request · `>=5.0.0 <6.0.0`
- [`Hono`](references/changes-1.md#change-5) · rejects Env when Bindings is declared as an interface · `>=3.0.0 <4.0.0`
- [`Hono`](references/changes-1.md#change-6) · A Hono route with * in the middle of a segment no longer matches a path with other text in that position. · `>=5.0.0 <6.0.0`
- [`Hono`](references/changes-1.md#change-7) · A Hono app with the route /files/*/:name? throws when it handles a matching request. · `>=5.0.0 <6.0.0`
- [`Hono.prototype.fire`](references/changes-1.md#change-8) · was removed. · `>=5.0.0 <6.0.0`
- [`Hono.prototype.mount`](references/changes-1.md#change-9) · was removed. · `>=5.0.0 <6.0.0`
- [`HonoRequest.prototype.matchedRoutes`](references/changes-1.md#change-10) · was removed. · `>=5.0.0 <6.0.0`
- [`HonoRequest.prototype.routePath`](references/changes-1.md#change-11) · was removed. · `>=5.0.0 <6.0.0`
- [`JSX.IntrinsicElements`](references/changes-1.md#change-12) · The type of props.href includes a signal that has no startsWith property · `>=5.0.0 <6.0.0`
- [`JSX.IntrinsicElements`](references/changes-1.md#change-13) · The attribute type in JSX.IntrinsicElements includes a signal that lacks the string method · `>=5.0.0 <6.0.0`
- [`PatternRouter`](references/changes-1.md#change-14) · The PatternRouter match now returns a handler when the wildcard segment contains extra characters. · `>=5.0.0 <6.0.0`
- [`PropsWithChildren`](references/changes-1.md#change-15) · The props type of Layout declared with FC has no children property. · `>=4.0.0 <5.0.0`
- [`RegExpRouter`](references/changes-1.md#change-16) · throws UnsupportedPathError when it matches a path with /x*/y and /x/* registered together. · `>=5.0.0 <6.0.0`
- [`RegExpRouter`](references/changes-1.md#change-17) · returns one handler for a path with nothing after x in the wildcard segment · `>=5.0.0 <6.0.0`
- [`TrieRouter`](references/changes-1.md#change-18) · A TrieRouter route with a * at the end of a middle segment now matches a request segment that has extra trailing characters · `>=5.0.0 <6.0.0`
- [`UnOfficalStatusCode`](references/changes-1.md#change-19) · The UnOfficalStatusCode type is no longer exported from hono/utils/http-status · `>=5.0.0 <6.0.0`
- [`UnOfficalStatusCode`](references/changes-1.md#change-20) · The module hono/utils/http-status has no exported member UnOfficalStatusCode · `>=5.0.0 <6.0.0`
- [`UnOfficalStatusCode`](references/changes-1.md#change-21) · The UnOfficalStatusCode type import fails type checking · `>=5.0.0 <6.0.0`
- [`afterGenerateHook`](references/changes-1.md#change-22) · toSSG does not call an afterGenerateHook set directly in its options · `>=5.0.0 <6.0.0`
- [`afterGenerateHook`](references/changes-1.md#change-23) · toSSG does not call the top level afterGenerateHook · `>=5.0.0 <6.0.0`
- [`afterResponseHook`](references/changes-1.md#change-24) · toSSG does not call the top level afterResponseHook · `>=5.0.0 <6.0.0`
- [`afterResponseHook`](references/changes-1.md#change-25) · toSSG does not call an afterResponseHook set directly in its options · `>=5.0.0 <6.0.0`
- [`basicAuth`](references/changes-1.md#change-26) · The response status check for 401 returns false with the awaited basicAuth call · `>=2.3.0 <3.0.0`
- [`beforeRequestHook`](references/changes-1.md#change-27) · toSSG does not call a beforeRequestHook set directly in its options · `>=5.0.0 <6.0.0`
- [`beforeRequestHook`](references/changes-1.md#change-28) · toSSG does not call the top level beforeRequestHook · `>=5.0.0 <6.0.0`
- [`c.json`](references/changes-1.md#change-29) · throws a TypeError when the value is undefined · `>=5.0.0 <6.0.0`
- [`c.json`](references/changes-1.md#change-30) · throws a TypeError when passed undefined · `>=5.0.0 <6.0.0`
- [`c.json`](references/changes-1.md#change-31) · raises a TypeError when its value is a symbol. · `>=5.0.0 <6.0.0`
- [`c.json`](references/changes-1.md#change-32) · raises a TypeError when its value is a function. · `>=5.0.0 <6.0.0`
- [`c.req`](references/changes-2.md#change-33) · instanceof Request evaluates to false inside the route handler · `>=3.0.0 <4.0.0`
- [`c.req.json`](references/changes-2.md#change-34) · The body returned by c.req.json has the type unknown · `>=5.0.0 <6.0.0`
- [`c.req.json`](references/changes-2.md#change-35) · The compiler rejects a property read on the untyped result of c.req.json. · `>=5.0.0 <6.0.0`
- [`c.req.json`](references/changes-2.md#change-36) · Reading body.name from the untyped c.req.json result fails strict type checking · `>=5.0.0 <6.0.0`
- [`c.req.json`](references/changes-2.md#change-37) · A mutation of the parsed body is visible in the result of a later c.req.json call. · `>=5.0.0 <6.0.0`
- [`c.req.json`](references/changes-2.md#change-38) · The untyped result of c.req.json is unknown, so TypeScript rejects direct property access on it. · `>=5.0.0 <6.0.0`
- [`c.req.queries`](references/changes-2.md#change-39) · The value read from c.req.queries has a type that includes undefined · `>=5.0.0 <6.0.0`
- [`c.req.queries`](references/changes-2.md#change-40) · The tags value from c.req.queries may be undefined and cannot be assigned to the string array list · `>=5.0.0 <6.0.0`
- [`c.req.query`](references/changes-2.md#change-41) · The name value from c.req.query may be undefined and cannot be assigned to the string text · `>=5.0.0 <6.0.0`
- [`c.req.query`](references/changes-2.md#change-42) · The value read from c.req.query has a type that includes undefined · `>=5.0.0 <6.0.0`
- [`checkOptionalParameter`](references/changes-2.md#change-43) · was removed. · `>=5.0.0 <6.0.0`
- [`cloneRawRequest`](references/changes-2.md#change-44) · The request returned by cloneRawRequest has no Content-Length header when the text body had a BOM. · `>=5.0.0 <6.0.0`
- [`docType`](references/changes-2.md#change-45) · The rendered response text starts with a doctype when docType is omitted. · `>=4.0.0 <5.0.0`
- [`engines`](references/changes-2.md#change-46) · Node.js 22.12.0 is required. · `>=5.0.0 <6.0.0`
- [`getColorEnabledAsync`](references/changes-2.md#change-47) · was removed. · `>=5.0.0 <6.0.0`
- [`getQueryStrings`](references/changes-2.md#change-48) · was removed. · `>=5.0.0 <6.0.0`
- [`getSignedCookie`](references/changes-2.md#change-49) · does not verify a signed cookie issued by v4 · `>=5.0.0 <6.0.0`
- [`hashFunction`](references/changes-2.md#change-50) · A Basic Auth Middleware hashFunction that returns a number fails type checking · `>=5.0.0 <6.0.0`
- [`hashFunction`](references/changes-2.md#change-51) · The bearerAuth hashFunction option rejects a function with an object parameter at type check · `>=5.0.0 <6.0.0`
- [`hashFunction`](references/changes-2.md#change-52) · The basicAuth options type rejects a hashFunction that returns a number · `>=5.0.0 <6.0.0`
- [`hashFunction`](references/changes-2.md#change-53) · A Bearer Auth Middleware hashFunction that returns a number fails type checking · `>=5.0.0 <6.0.0`
- [`hashFunction`](references/changes-2.md#change-54) · The bearerAuth options type rejects a hashFunction that returns a number · `>=5.0.0 <6.0.0`
- [`hono/aws-lambda`](references/changes-2.md#change-55) · The hono/aws-lambda subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/bun`](references/changes-2.md#change-56) · The hono/bun subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/cloudflare-pages`](references/changes-2.md#change-57) · The hono/cloudflare-pages subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/cloudflare-workers`](references/changes-2.md#change-58) · The hono/cloudflare-workers subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/deno`](references/changes-2.md#change-59) · The hono/deno subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/lambda-edge`](references/changes-2.md#change-60) · The hono/lambda-edge subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/netlify`](references/changes-2.md#change-61) · The hono/netlify subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/router/static-router`](references/changes-2.md#change-62) · The hono/router/static-router subpath no longer resolves. · `>=3.0.0 <4.0.0`
- [`hono/service-worker`](references/changes-2.md#change-63) · The hono/service-worker subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`hono/vercel`](references/changes-2.md#change-64) · The hono/vercel subpath no longer resolves. · `>=5.0.0 <6.0.0`
- [`invalidAuthenticationHeaderMessage`](references/changes-3.md#change-65) · Bearer Auth Middleware responds with its default text when the custom text is set through invalidAuthenticationHeaderMessage · `>=5.0.0 <6.0.0`
- [`invalidAuthenticationHeaderMessage`](references/changes-3.md#change-66) · The response body does not equal the invalidAuthenticationHeaderMessage text · `>=5.0.0 <6.0.0`
- [`invalidTokenMessage`](references/changes-3.md#change-67) · The response body does not equal the invalidTokenMessage text · `>=5.0.0 <6.0.0`
- [`invalidTokenMessage`](references/changes-3.md#change-68) · The invalidTokenMessage option no longer sets the response text for a rejected request · `>=5.0.0 <6.0.0`
- [`invalidTokenMessage`](references/changes-3.md#change-69) · The invalidTokenMessage option no longer sets the response text of a rejected request · `>=5.0.0 <6.0.0`
- [`matchedRoutes`](references/changes-3.md#change-70) · c.req.matchedRoutes is not an array in the handler · `>=5.0.0 <6.0.0`
- [`noAuthenticationHeaderMessage`](references/changes-3.md#change-71) · The noAuthenticationHeaderMessage option no longer changes the response text when the request has no authentication header · `>=5.0.0 <6.0.0`
- [`noAuthenticationHeaderMessage`](references/changes-3.md#change-72) · The response body does not equal the noAuthenticationHeaderMessage text · `>=5.0.0 <6.0.0`
- [`node10`](references/changes-3.md#change-73) · The node10 configuration reports TS2307 for this import. · `>=5.0.0 <6.0.0`
- [`node16`](references/changes-3.md#change-74) · The node16 configuration reports TS1479 for this import. · `>=5.0.0 <6.0.0`
- [`onError`](references/changes-3.md#change-75) · A string thrown from a handler no longer propagates to the caller of the app · `>=5.0.0 <6.0.0`
- [`onError`](references/changes-3.md#change-76) · The string thrown by the handler no longer reaches the catch block around app.request · `>=5.0.0 <6.0.0`
- [`parseSigned`](references/changes-3.md#change-77) · does not verify a cookie that serializeSigned signed under a different cookie name · `>=5.0.0 <6.0.0`
- [`parseSigned`](references/changes-3.md#change-78) · in v5 fails to verify a signed cookie string issued by serializeSigned in v4. · `>=5.0.0 <6.0.0`
- [`pathResolve`](references/changes-3.md#change-79) · The pathResolve property is absent from the serveStatic options type · `>=5.0.0 <6.0.0`
- [`pathResolve`](references/changes-3.md#change-80) · The pathResolve option fails type checking as an unknown property · `>=5.0.0 <6.0.0`
- [`serveStatic`](references/changes-3.md#change-81) · The options object passed to serveStatic lacks the required manifest property · `>=4.0.0 <4.12.19`
- [`timingSafeEqual`](references/changes-3.md#change-82) · A boolean argument to timingSafeEqual fails type checking · `>=5.0.0 <6.0.0`
- [`timingSafeEqual`](references/changes-3.md#change-83) · The timingSafeEqual parameter type rejects a boolean argument · `>=5.0.0 <6.0.0`
- [`timingSafeEqual`](references/changes-3.md#change-84) · The timingSafeEqual parameter type rejects an object argument · `>=5.0.0 <6.0.0`
- [`timingSafeEqual`](references/changes-3.md#change-85) · rejects the boolean argument left at type check · `>=5.0.0 <6.0.0`
- [`validator`](references/changes-3.md#change-86) · The route handler is not reached when validator receives only a callback · `>=3.0.0 <4.0.0`

## Other guides

[Guide 2](https://github.com/honojs/hono/blob/e0073a74542142b9c104cafe10b10d7118cdf3bf/docs/MIGRATION.md)
