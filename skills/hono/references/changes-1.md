# hono changes

### Change 1

`CommonJS` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Code that depends on a CommonJS build of hono.
- **Why** The package entry point for hono now resolves to an ES module.
- **Fix** Use the ES module build of hono.

### Change 2

`Hono` applies to `>=2.1.0 <3.0.0`. Checked through `2.7.8`. Guide 2.

- Look for new Hono with a type argument that lists environment variables at the top level
- **Why** The WorkerEnv type argument with a top-level KV property is rejected by the Hono constructor
- **Fix** Place KV under Bindings in the WorkerEnv type passed to Hono

### Change 3

`Hono` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Hono routes with an optional parameter right after a wildcard, such as /files/*/:name?
- **Why** A Hono app with this route throws when it handles a request
- **Fix** Register the Hono route as /files/* without the optional parameter

### Change 4

`Hono` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for Bindings declared as an interface and passed through Env to new Hono
- **Why** Hono rejects Env when Bindings is declared as an interface
- **Fix** Declare Bindings with type

### Change 5

`Hono.prototype.fire` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of Hono.prototype.fire.
- **Why** Hono.prototype.fire was removed.
- **Fix** fire() in @hono/service-worker

### Change 6

`Hono.prototype.mount` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of Hono.prototype.mount.
- **Why** Hono.prototype.mount was removed.
- **Fix** mount() in hono/mount

### Change 7

`HonoRequest.prototype.matchedRoutes` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of HonoRequest.prototype.matchedRoutes.
- **Why** HonoRequest.prototype.matchedRoutes was removed.
- **Fix** matchedRoutes() in hono/route

### Change 8

`HonoRequest.prototype.routePath` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of HonoRequest.prototype.routePath.
- **Why** HonoRequest.prototype.routePath was removed.
- **Fix** routePath() in hono/route

### Change 9

`JSX.IntrinsicElements` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for startsWith called on props.href typed with JSX.IntrinsicElements
- **Why** The type of props.href includes a signal that has no startsWith property
- **Fix** Check that typeof props.href is string before calling startsWith

### Change 10

`JSX.IntrinsicElements` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for String methods called on attributes from props typed with JSX.IntrinsicElements
- **Why** The attribute type in JSX.IntrinsicElements includes a signal that lacks the string method
- **Fix** Narrow the attribute to a string with typeof before calling a string method

### Change 11

`PropsWithChildren` applies to `>=4.0.0 <5.0.0`. Checked through `4.13.28`. Guide 2.

- Look for FC components that read children without PropsWithChildren in their props type
- **Why** The props type of Layout declared with FC has no children property.
- **Fix** Wrap the props type of Layout in PropsWithChildren.

### Change 12

`RegExpRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for RegExpRouter routes with a wildcard at the end of a segment that starts with x
- **Why** RegExpRouter returns one handler for a path with nothing after x in the wildcard segment
- **Fix** Use the named parameter p with a pattern for x followed by one or more characters

### Change 13

`TrieRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for TrieRouter route patterns with a * at the end of a middle segment
- **Why** A TrieRouter route with a * at the end of a middle segment now matches a request segment that has extra trailing characters
- **Fix** A TrieRouter route pattern written without the * in that segment excludes request segments that have extra trailing characters

### Change 14

`UnOfficalStatusCode` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Type imports of UnOfficalStatusCode from hono/utils/http-status
- **Why** The UnOfficalStatusCode type is no longer exported from hono/utils/http-status
- **Fix** Import the UnofficialStatusCode type instead

### Change 15

`UnOfficalStatusCode` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Type imports of UnOfficalStatusCode from hono/utils/http-status
- **Why** The module hono/utils/http-status has no exported member UnOfficalStatusCode
- **Fix** Import UnofficialStatusCode from hono/utils/http-status

### Change 16

`UnOfficalStatusCode` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Type imports of UnOfficalStatusCode from hono/utils/http-status
- **Why** The UnOfficalStatusCode type import fails type checking
- **Fix** Import UnofficialStatusCode in place of UnOfficalStatusCode

### Change 17

`afterGenerateHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for toSSG options that set afterGenerateHook directly
- **Why** toSSG does not call an afterGenerateHook set directly in its options
- **Fix** Pass afterGenerateHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 18

`afterGenerateHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The afterGenerateHook option passed directly to toSSG
- **Why** toSSG does not call the top level afterGenerateHook
- **Fix** Pass afterGenerateHook in an object inside plugins

### Change 19

`afterResponseHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The afterResponseHook option passed directly to toSSG
- **Why** toSSG does not call the top level afterResponseHook
- **Fix** Pass afterResponseHook in an object inside plugins

### Change 20

`afterResponseHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for toSSG options that set afterResponseHook directly
- **Why** toSSG does not call an afterResponseHook set directly in its options
- **Fix** Pass afterResponseHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 21

`basicAuth` applies to `>=2.3.0 <3.0.0`. Checked through `2.7.8`. Guide 2.

- Look for A nested basicAuth middleware that is awaited inside a handler without returning its result
- **Why** The response status check for 401 returns false with the awaited basicAuth call
- **Fix** Return the result of the nested basicAuth middleware from the handler

### Change 22

`beforeRequestHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for toSSG options that set beforeRequestHook directly
- **Why** toSSG does not call a beforeRequestHook set directly in its options
- **Fix** Pass beforeRequestHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 23

`beforeRequestHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The beforeRequestHook option passed directly to toSSG
- **Why** toSSG does not call the top level beforeRequestHook
- **Fix** Pass beforeRequestHook in an object inside plugins

### Change 24

`c.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Calls to c.json with a value that may be undefined
- **Why** c.json throws a TypeError when the value is undefined
- **Fix** Pass a JSON serializable value such as null to c.json

### Change 25

`c.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for c.json called with undefined
- **Why** c.json throws a TypeError when passed undefined
- **Fix** Pass null to c.json as a JSON serializable value

### Change 26

`c.req` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for Handlers that treat c.req as a native Request object
- **Why** c.req instanceof Request evaluates to false inside the route handler
- **Fix** Use c.req.raw where the native Request is needed

### Change 27

`c.req.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Properties read from the result of c.req.json without an explicit type
- **Why** The body returned by c.req.json has the type unknown
- **Fix** Pass the expected body type explicitly to c.req.json

### Change 28

`c.req.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for c.req.json called without an explicit type before body.name is read
- **Why** Reading body.name from the untyped c.req.json result fails strict type checking
- **Fix** Pass the expected body type explicitly to c.req.json

### Change 29

`c.req.queries` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Values read from c.req.queries without a key and used directly as arrays
- **Why** The value read from c.req.queries has a type that includes undefined
- **Fix** Handle an undefined value before using the result of c.req.queries as an array

### Change 30

`c.req.queries` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Values read from c.req.queries called without a key and assigned to a string array
- **Why** The tags value from c.req.queries may be undefined and cannot be assigned to the string array list
- **Fix** Provide an empty array fallback for tags before assigning it to list

### Change 31

`c.req.query` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Values read from c.req.query called without a key and assigned to a string
- **Why** The name value from c.req.query may be undefined and cannot be assigned to the string text
- **Fix** Provide an empty string fallback for name before assigning it to text

### Change 32

`c.req.query` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Values read from c.req.query without a key and used directly as strings
- **Why** The value read from c.req.query has a type that includes undefined
- **Fix** Handle an undefined value before using the result of c.req.query as a string
