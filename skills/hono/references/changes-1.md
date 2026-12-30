# hono changes

### Change 1

`Hono` applies to `>=2.1.0 <3.0.0`. Checked through `2.7.8`. Guide 1.

- Look for new Hono with a type argument that lists environment variables at the top level
- **Why** The WorkerEnv type argument with a top-level KV property is rejected by the Hono constructor
- **Fix** Place KV under Bindings in the WorkerEnv type passed to Hono

### Change 2

`Hono` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 1.

- Look for Bindings declared as an interface and passed through Env to new Hono
- **Why** Hono rejects Env when Bindings is declared as an interface
- **Fix** Declare Bindings with type

### Change 3

`Hono.prototype.fire` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Uses of Hono.prototype.fire.
- **Why** Hono.prototype.fire was removed.
- **Fix** fire() in @hono/service-worker

### Change 4

`Hono.prototype.mount` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Uses of Hono.prototype.mount.
- **Why** Hono.prototype.mount was removed.
- **Fix** mount() in hono/mount

### Change 5

`HonoRequest.prototype.matchedRoutes` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Uses of HonoRequest.prototype.matchedRoutes.
- **Why** HonoRequest.prototype.matchedRoutes was removed.
- **Fix** matchedRoutes() in hono/route

### Change 6

`HonoRequest.prototype.routePath` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Uses of HonoRequest.prototype.routePath.
- **Why** HonoRequest.prototype.routePath was removed.
- **Fix** routePath() in hono/route

### Change 7

`JSX.IntrinsicElements` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for startsWith called on props.href typed with JSX.IntrinsicElements
- **Why** The type of props.href includes a signal that has no startsWith property
- **Fix** Check that typeof props.href is string before calling startsWith

### Change 8

`PropsWithChildren` applies to `>=4.0.0 <5.0.0`. Checked through `4.13.28`. Guide 1.

- Look for FC components that read children without PropsWithChildren in their props type
- **Why** The props type of Layout declared with FC has no children property.
- **Fix** Wrap the props type of Layout in PropsWithChildren.

### Change 9

`RegExpRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for RegExpRouter routes with a wildcard at the end of a segment that starts with x
- **Why** RegExpRouter returns one handler for a path with nothing after x in the wildcard segment
- **Fix** Use the named parameter p with a pattern for x followed by one or more characters

### Change 10

`SSG_DISABLED_RESPONSE` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Uses of SSG_DISABLED_RESPONSE.
- **Why** SSG_DISABLED_RESPONSE was removed.
- **Fix** X_HONO_DISABLE_SSG_HEADER_KEY in hono/ssg

### Change 11

`TrieRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for TrieRouter routes with a lone wildcard segment that receive an empty path segment
- **Why** TrieRouter returns no handler for the wildcard route when the middle path segment is empty
- **Fix** Pass TrieRouter a path with a nonempty middle segment

### Change 12

`UnOfficalStatusCode` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Type imports of UnOfficalStatusCode from hono/utils/http-status
- **Why** The module hono/utils/http-status has no exported member UnOfficalStatusCode
- **Fix** Import UnofficialStatusCode from hono/utils/http-status

### Change 13

`UnOfficalStatusCode` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Type imports of UnOfficalStatusCode from hono/utils/http-status
- **Why** The UnOfficalStatusCode type import fails type checking
- **Fix** Import UnofficialStatusCode in place of UnOfficalStatusCode

### Change 14

`afterGenerateHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for toSSG options that set afterGenerateHook directly
- **Why** toSSG does not call an afterGenerateHook set directly in its options
- **Fix** Pass afterGenerateHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 15

`afterGenerateHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for The afterGenerateHook option passed directly to toSSG
- **Why** toSSG does not call the top level afterGenerateHook
- **Fix** Pass afterGenerateHook in an object inside plugins

### Change 16

`afterResponseHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for The afterResponseHook option passed directly to toSSG
- **Why** toSSG does not call the top level afterResponseHook
- **Fix** Pass afterResponseHook in an object inside plugins

### Change 17

`afterResponseHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for toSSG options that set afterResponseHook directly
- **Why** toSSG does not call an afterResponseHook set directly in its options
- **Fix** Pass afterResponseHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 18

`basicAuth` applies to `>=2.3.0 <3.0.0`. Checked through `2.7.8`. Guide 1.

- Look for A nested basicAuth middleware that is awaited inside a handler without returning its result
- **Why** The response status check for 401 returns false with the awaited basicAuth call
- **Fix** Return the result of the nested basicAuth middleware from the handler

### Change 19

`beforeRequestHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for toSSG options that set beforeRequestHook directly
- **Why** toSSG does not call a beforeRequestHook set directly in its options
- **Fix** Pass beforeRequestHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 20

`beforeRequestHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for The beforeRequestHook option passed directly to toSSG
- **Why** toSSG does not call the top level beforeRequestHook
- **Fix** Pass beforeRequestHook in an object inside plugins

### Change 21

`c.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for c.json called with undefined
- **Why** c.json throws a TypeError when passed undefined
- **Fix** Pass null to c.json as a JSON serializable value

### Change 22

`c.req` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 1.

- Look for Handlers that treat c.req as a native Request object
- **Why** c.req instanceof Request evaluates to false inside the route handler
- **Fix** Use c.req.raw where the native Request is needed

### Change 23

`c.req.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for c.req.json called without an explicit type before body.name is read
- **Why** Reading body.name from the untyped c.req.json result fails strict type checking
- **Fix** Pass the expected body type explicitly to c.req.json

### Change 24

`c.req.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Handlers that call c.req.json twice and mutate one of the results
- **Why** Setting first.n to 2 makes second.n read 2
- **Fix** Parse the result of c.req.text with JSON.parse to get a separate object for second

### Change 25

`c.req.queries` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Values read from c.req.queries called without a key and assigned to a string array
- **Why** The tags value from c.req.queries may be undefined and cannot be assigned to the string array list
- **Fix** Provide an empty array fallback for tags before assigning it to list

### Change 26

`c.req.query` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Values read from c.req.query called without a key and assigned to a string
- **Why** The name value from c.req.query may be undefined and cannot be assigned to the string text
- **Fix** Provide an empty string fallback for name before assigning it to text

### Change 27

`checkOptionalParameter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Uses of checkOptionalParameter.
- **Why** checkOptionalParameter was removed.
- **Fix** No replacement offered by the source, internal router helper

### Change 28

`cloneRawRequest` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Code that reads the Content-Length header from a cloneRawRequest result after the body was read as text
- **Why** The Content-Length header of clone is null after c.req.text reads a body with a BOM
- **Fix** Measure the byteLength of the clone arrayBuffer instead of reading the Content-Length header

### Change 29

`cookie` applies to `>=2.0.0 <3.0.0`. Checked through `2.7.8`. Guide 1.

- Look for Uses of cookie.
- **Why** cookie was removed.
- **Fix** Default cookie functions on the request and context objects

### Change 30

`docType` applies to `>=4.0.0 <5.0.0`. Checked through `4.13.28`. Guide 1.

- Look for jsxRenderer called without a docType option
- **Why** The rendered response text starts with a doctype when docType is omitted.
- **Fix** Set docType to false in the jsxRenderer options to keep the output without a doctype.

### Change 31

`engines` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Node.js below 22.12.0.
- **Why** Node.js 22.12.0 is required.
- **Fix** Node.js 22.12.0 or later

### Change 32

`getColorEnabledAsync` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Uses of getColorEnabledAsync.
- **Why** getColorEnabledAsync was removed.
- **Fix** getColorEnabled in hono/utils/color, passing the bindings on Cloudflare Workers
