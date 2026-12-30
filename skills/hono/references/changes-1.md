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

`UnOfficalStatusCode` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Type imports of UnOfficalStatusCode from hono/utils/http-status
- **Why** The module hono/utils/http-status has no exported member UnOfficalStatusCode
- **Fix** Import UnofficialStatusCode from hono/utils/http-status

### Change 11

`UnOfficalStatusCode` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Type imports of UnOfficalStatusCode from hono/utils/http-status
- **Why** The UnOfficalStatusCode type import fails type checking
- **Fix** Import UnofficialStatusCode in place of UnOfficalStatusCode

### Change 12

`afterGenerateHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for toSSG options that set afterGenerateHook directly
- **Why** toSSG does not call an afterGenerateHook set directly in its options
- **Fix** Pass afterGenerateHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 13

`afterGenerateHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for The afterGenerateHook option passed directly to toSSG
- **Why** toSSG does not call the top level afterGenerateHook
- **Fix** Pass afterGenerateHook in an object inside plugins

### Change 14

`afterResponseHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for The afterResponseHook option passed directly to toSSG
- **Why** toSSG does not call the top level afterResponseHook
- **Fix** Pass afterResponseHook in an object inside plugins

### Change 15

`afterResponseHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for toSSG options that set afterResponseHook directly
- **Why** toSSG does not call an afterResponseHook set directly in its options
- **Fix** Pass afterResponseHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 16

`basicAuth` applies to `>=2.3.0 <3.0.0`. Checked through `2.7.8`. Guide 1.

- Look for A nested basicAuth middleware that is awaited inside a handler without returning its result
- **Why** The response status check for 401 returns false with the awaited basicAuth call
- **Fix** Return the result of the nested basicAuth middleware from the handler

### Change 17

`beforeRequestHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for toSSG options that set beforeRequestHook directly
- **Why** toSSG does not call a beforeRequestHook set directly in its options
- **Fix** Pass beforeRequestHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 18

`beforeRequestHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for The beforeRequestHook option passed directly to toSSG
- **Why** toSSG does not call the top level beforeRequestHook
- **Fix** Pass beforeRequestHook in an object inside plugins

### Change 19

`c.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for c.json called with undefined
- **Why** c.json throws a TypeError when passed undefined
- **Fix** Pass null to c.json as a JSON serializable value

### Change 20

`c.req` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 1.

- Look for Handlers that treat c.req as a native Request object
- **Why** c.req instanceof Request evaluates to false inside the route handler
- **Fix** Use c.req.raw where the native Request is needed

### Change 21

`c.req.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for c.req.json called without an explicit type before body.name is read
- **Why** Reading body.name from the untyped c.req.json result fails strict type checking
- **Fix** Pass the expected body type explicitly to c.req.json

### Change 22

`c.req.queries` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Values read from c.req.queries called without a key and assigned to a string array
- **Why** The tags value from c.req.queries may be undefined and cannot be assigned to the string array list
- **Fix** Provide an empty array fallback for tags before assigning it to list

### Change 23

`c.req.query` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Values read from c.req.query called without a key and assigned to a string
- **Why** The name value from c.req.query may be undefined and cannot be assigned to the string text
- **Fix** Provide an empty string fallback for name before assigning it to text

### Change 24

`checkOptionalParameter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Uses of checkOptionalParameter.
- **Why** checkOptionalParameter was removed.
- **Fix** No replacement offered by the source, internal router helper

### Change 25

`docType` applies to `>=4.0.0 <5.0.0`. Checked through `4.13.28`. Guide 1.

- Look for jsxRenderer called without a docType option
- **Why** The rendered response text starts with a doctype when docType is omitted.
- **Fix** Set docType to false in the jsxRenderer options to keep the output without a doctype.

### Change 26

`engines` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Node.js below 22.12.0.
- **Why** Node.js 22.12.0 is required.
- **Fix** Node.js 22.12.0 or later

### Change 27

`getColorEnabledAsync` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Uses of getColorEnabledAsync.
- **Why** getColorEnabledAsync was removed.
- **Fix** getColorEnabled in hono/utils/color, passing the bindings on Cloudflare Workers

### Change 28

`getQueryStrings` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Uses of getQueryStrings.
- **Why** getQueryStrings was removed.
- **Fix** URL API

### Change 29

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Basic Auth Middleware options with a hashFunction that returns a number
- **Why** A Basic Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Basic Auth Middleware

### Change 30

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for A hashFunction with an object parameter passed to bearerAuth
- **Why** The bearerAuth hashFunction option rejects a function with an object parameter at type check
- **Fix** Declare the hash input parameter as string

### Change 31

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Bearer Auth Middleware options with a hashFunction that returns a number
- **Why** A Bearer Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Bearer Auth Middleware

### Change 32

`hono/aws-lambda` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Imports of hono/aws-lambda.
- **Why** The hono/aws-lambda subpath no longer resolves.
- **Fix** @hono/aws-lambda
