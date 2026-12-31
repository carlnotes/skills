# hono changes

### Change 1

`CommonJS` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Code that depends on a CommonJS build of hono.
- **Why** The package entry point for hono now resolves to an ES module.
- **Fix** Use the ES module build of hono.

### Change 2

`Hono` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Hono routes with a wildcard in the middle of a segment, such as /x*y
- **Why** A Hono route with a wildcard in the middle of a segment returns not found for a path it used to match.
- **Fix** Use a named parameter with a regular expression for the segment.

### Change 3

`Hono` applies to `>=2.1.0 <3.0.0`. Checked through `2.7.8`. Guide 2.

- Look for new Hono with a type argument that lists environment variables at the top level
- **Why** The WorkerEnv type argument with a top-level KV property is rejected by the Hono constructor
- **Fix** Place KV under Bindings in the WorkerEnv type passed to Hono

### Change 4

`Hono` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Hono routes with an optional parameter right after a wildcard, such as /files/*/:name?
- **Why** A Hono app with this route throws when it handles a request
- **Fix** Register the Hono route as /files/* without the optional parameter

### Change 5

`Hono` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for Bindings declared as an interface and passed through Env to new Hono
- **Why** Hono rejects Env when Bindings is declared as an interface
- **Fix** Declare Bindings with type

### Change 6

`Hono` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Hono routes with * in the middle of a segment, such as /x*y
- **Why** A Hono route with * in the middle of a segment no longer matches a path with other text in that position.
- **Fix** Use a named parameter with a regular expression for the segment in the Hono route.

### Change 7

`Hono` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Hono routes with an optional parameter right after a wildcard, such as /files/*/:name?
- **Why** A Hono app with the route /files/*/:name? throws when it handles a matching request.
- **Fix** Register the Hono route as /files/* when the handler should match any depth.

### Change 8

`Hono.prototype.fire` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of Hono.prototype.fire.
- **Why** Hono.prototype.fire was removed.
- **Fix** fire() in @hono/service-worker

### Change 9

`Hono.prototype.mount` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of Hono.prototype.mount.
- **Why** Hono.prototype.mount was removed.
- **Fix** mount() in hono/mount

### Change 10

`HonoRequest.prototype.matchedRoutes` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of HonoRequest.prototype.matchedRoutes.
- **Why** HonoRequest.prototype.matchedRoutes was removed.
- **Fix** matchedRoutes() in hono/route

### Change 11

`HonoRequest.prototype.routePath` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of HonoRequest.prototype.routePath.
- **Why** HonoRequest.prototype.routePath was removed.
- **Fix** routePath() in hono/route

### Change 12

`JSX.IntrinsicElements` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for startsWith called on props.href typed with JSX.IntrinsicElements
- **Why** The type of props.href includes a signal that has no startsWith property
- **Fix** Check that typeof props.href is string before calling startsWith

### Change 13

`JSX.IntrinsicElements` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for String methods called on attributes from props typed with JSX.IntrinsicElements
- **Why** The attribute type in JSX.IntrinsicElements includes a signal that lacks the string method
- **Fix** Narrow the attribute to a string with typeof before calling a string method

### Change 14

`PatternRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for PatternRouter routes with a wildcard at the end of a segment, such as /x*/y
- **Why** The PatternRouter match now returns a handler when the wildcard segment contains extra characters.
- **Fix** The PatternRouter route can use a literal segment in place of the wildcard where only that exact segment should match.

### Change 15

`PropsWithChildren` applies to `>=4.0.0 <5.0.0`. Checked through `4.13.28`. Guide 2.

- Look for FC components that read children without PropsWithChildren in their props type
- **Why** The props type of Layout declared with FC has no children property.
- **Fix** Wrap the props type of Layout in PropsWithChildren.

### Change 16

`RegExpRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for A RegExpRouter instance that registers both /x*/y and /x/*
- **Why** RegExpRouter throws UnsupportedPathError when it matches a path with /x*/y and /x/* registered together.
- **Fix** Use TrieRouter for a route set that combines /x*/y and /x/*.

### Change 17

`RegExpRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for RegExpRouter routes with a wildcard at the end of a segment that starts with x
- **Why** RegExpRouter returns one handler for a path with nothing after x in the wildcard segment
- **Fix** Use the named parameter p with a pattern for x followed by one or more characters

### Change 18

`TrieRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for TrieRouter route patterns with a * at the end of a middle segment
- **Why** A TrieRouter route with a * at the end of a middle segment now matches a request segment that has extra trailing characters
- **Fix** A TrieRouter route pattern written without the * in that segment excludes request segments that have extra trailing characters

### Change 19

`UnOfficalStatusCode` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Type imports of UnOfficalStatusCode from hono/utils/http-status
- **Why** The UnOfficalStatusCode type is no longer exported from hono/utils/http-status
- **Fix** Import the UnofficialStatusCode type instead

### Change 20

`UnOfficalStatusCode` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Type imports of UnOfficalStatusCode from hono/utils/http-status
- **Why** The module hono/utils/http-status has no exported member UnOfficalStatusCode
- **Fix** Import UnofficialStatusCode from hono/utils/http-status

### Change 21

`UnOfficalStatusCode` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Type imports of UnOfficalStatusCode from hono/utils/http-status
- **Why** The UnOfficalStatusCode type import fails type checking
- **Fix** Import UnofficialStatusCode in place of UnOfficalStatusCode

### Change 22

`afterGenerateHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for toSSG options that set afterGenerateHook directly
- **Why** toSSG does not call an afterGenerateHook set directly in its options
- **Fix** Pass afterGenerateHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 23

`afterGenerateHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The afterGenerateHook option passed directly to toSSG
- **Why** toSSG does not call the top level afterGenerateHook
- **Fix** Pass afterGenerateHook in an object inside plugins

### Change 24

`afterResponseHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The afterResponseHook option passed directly to toSSG
- **Why** toSSG does not call the top level afterResponseHook
- **Fix** Pass afterResponseHook in an object inside plugins

### Change 25

`afterResponseHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for toSSG options that set afterResponseHook directly
- **Why** toSSG does not call an afterResponseHook set directly in its options
- **Fix** Pass afterResponseHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 26

`basicAuth` applies to `>=2.3.0 <3.0.0`. Checked through `2.7.8`. Guide 2.

- Look for A nested basicAuth middleware that is awaited inside a handler without returning its result
- **Why** The response status check for 401 returns false with the awaited basicAuth call
- **Fix** Return the result of the nested basicAuth middleware from the handler

### Change 27

`beforeRequestHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for toSSG options that set beforeRequestHook directly
- **Why** toSSG does not call a beforeRequestHook set directly in its options
- **Fix** Pass beforeRequestHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 28

`beforeRequestHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The beforeRequestHook option passed directly to toSSG
- **Why** toSSG does not call the top level beforeRequestHook
- **Fix** Pass beforeRequestHook in an object inside plugins

### Change 29

`c.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Calls to c.json with a value that may be undefined
- **Why** c.json throws a TypeError when the value is undefined
- **Fix** Pass a JSON serializable value such as null to c.json

### Change 30

`c.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for c.json called with undefined
- **Why** c.json throws a TypeError when passed undefined
- **Fix** Pass null to c.json as a JSON serializable value

### Change 31

`c.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for c.json calls that receive a symbol
- **Why** c.json raises a TypeError when its value is a symbol.
- **Fix** Pass a JSON serializable value such as a string to c.json.

### Change 32

`c.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for c.json calls that receive a function
- **Why** c.json raises a TypeError when its value is a function.
- **Fix** Pass a JSON serializable value such as null to c.json.
