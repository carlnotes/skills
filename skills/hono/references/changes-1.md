# hono changes

### Change 1

`CommonJS` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Code that depends on a CommonJS build of hono.
- **Why** The package entry point for hono now resolves to an ES module.
- **Fix** Use the ES module build of hono.

### Change 2

`Hono` applies to `>=2.1.0 <3.0.0`. Checked through `2.7.8`. Guide 3.

- Look for new Hono with a type argument that lists environment variables at the top level
- **Why** The WorkerEnv type argument with a top-level KV property is rejected by the Hono constructor
- **Fix** Place KV under Bindings in the WorkerEnv type passed to Hono

### Change 3

`Hono` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 3.

- Look for Bindings declared as an interface and passed through Env to new Hono
- **Why** Hono rejects Env when Bindings is declared as an interface
- **Fix** Declare Bindings with type

### Change 4

`Hono.prototype.fire` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Uses of Hono.prototype.fire.
- **Why** Hono.prototype.fire was removed.
- **Fix** fire() in @hono/service-worker

### Change 5

`Hono.prototype.mount` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Uses of Hono.prototype.mount.
- **Why** Hono.prototype.mount was removed.
- **Fix** mount() in hono/mount

### Change 6

`HonoRequest.prototype.routePath` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Uses of HonoRequest.prototype.routePath.
- **Why** HonoRequest.prototype.routePath was removed.
- **Fix** routePath() in hono/route

### Change 7

`JSX.IntrinsicElements` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for startsWith called on props.href typed with JSX.IntrinsicElements
- **Why** The type of props.href includes a signal that has no startsWith property
- **Fix** Check that typeof props.href is string before calling startsWith

### Change 8

`PatternRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for PatternRouter routes with a literal * at the end of a segment, such as /x*/y
- **Why** PatternRouter returns a handler for a path with other text in place of the * at the end of a segment
- **Fix** The PatternRouter route can use a named parameter whose regular expression accepts only a literal star

### Change 9

`PatternRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 2.

- Look for PatternRouter routes with an optional parameter right after a wildcard, such as /files/*/:name?
- **Why** PatternRouter throws an Error when a route with an optional parameter after a wildcard is registered and matched
- **Fix** Register /files/* and /files/*/:name as two separate PatternRouter routes

### Change 10

`PropsWithChildren` applies to `>=4.0.0 <5.0.0`. Checked through `4.13.28`. Guide 3.

- Look for FC components that read children without PropsWithChildren in their props type
- **Why** The props type of Layout declared with FC has no children property.
- **Fix** Wrap the props type of Layout in PropsWithChildren.

### Change 11

`RegExpRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for RegExpRouter used directly with both /x*/y and /x/* registered
- **Why** RegExpRouter throws an Error when /x*/y and /x/* are registered together on one instance
- **Fix** Both routes can be registered on SmartRouter with RegExpRouter and TrieRouter as its routers

### Change 12

`RegExpRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 2.

- Look for RegExpRouter routes with an optional parameter right after a wildcard, such as /files/*/:name?
- **Why** RegExpRouter throws an Error when a route with an optional parameter after a wildcard is registered and matched
- **Fix** Register /files/* in RegExpRouter without the optional parameter

### Change 13

`RegExpRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for RegExpRouter routes with a wildcard at the end of a segment that starts with x
- **Why** RegExpRouter returns one handler for a path with nothing after x in the wildcard segment
- **Fix** Use the named parameter p with a pattern for x followed by one or more characters

### Change 14

`RegExpRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for RegExpRouter routes with * in the middle of a segment, such as /x*y
- **Why** RegExpRouter finds no handler for a path that relied on * in the middle of a segment
- **Fix** The RegExpRouter route can use a named parameter with a regular expression for the whole segment

### Change 15

`SmartRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for SmartRouter apps with an optional parameter right after a wildcard, such as /files/*/:name?
- **Why** A SmartRouter app with the route /files/*/:name? throws when it handles a request
- **Fix** The route in the SmartRouter app can be registered as /files/* without the optional parameter

### Change 16

`TrieRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for TrieRouter routes with a literal * at the end of a segment, such as /x*/y
- **Why** TrieRouter returns a handler for a path with other text in place of the * at the end of a segment
- **Fix** The TrieRouter route can use a named parameter whose regular expression accepts only a literal star

### Change 17

`TrieRouter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 2.

- Look for TrieRouter routes with an optional parameter right after a wildcard, such as /files/*/:name?
- **Why** TrieRouter throws an Error when a route with an optional parameter after a wildcard is registered and matched
- **Fix** Register /files/* and /files/*/:name as two separate TrieRouter routes

### Change 18

`UnOfficalStatusCode` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Type imports of UnOfficalStatusCode from hono/utils/http-status
- **Why** The module hono/utils/http-status has no exported member UnOfficalStatusCode
- **Fix** Import UnofficialStatusCode from hono/utils/http-status

### Change 19

`afterGenerateHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for toSSG options that set afterGenerateHook directly
- **Why** toSSG does not call an afterGenerateHook set directly in its options
- **Fix** Pass afterGenerateHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 20

`afterGenerateHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for toSSG calls with afterGenerateHook set directly in the options object
- **Why** The toSSG options type no longer has an afterGenerateHook property
- **Fix** Move afterGenerateHook into a plugin object in the plugins option of toSSG

### Change 21

`afterResponseHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for toSSG calls with afterResponseHook set directly in the options object
- **Why** The toSSG options type no longer has an afterResponseHook property
- **Fix** Move afterResponseHook into a plugin object in the plugins option of toSSG

### Change 22

`afterResponseHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for toSSG options that set afterResponseHook directly
- **Why** toSSG does not call an afterResponseHook set directly in its options
- **Fix** Pass afterResponseHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 23

`auth` applies to `>=2.3.0 <3.0.0`. Checked through `2.7.8`. Guide 3.

- Look for Bearer Auth Middleware created inside a handler where auth(c, next) is awaited and its result is not returned
- **Why** The rejection response from the nested auth call is lost when the outer handler does not return it
- **Fix** The outer handler needs to return the result of auth(c, next)

### Change 24

`basicAuth` applies to `>=2.3.0 <3.0.0`. Checked through `2.7.8`. Guide 3.

- Look for A nested basicAuth middleware that is awaited inside a handler without returning its result
- **Why** The response status check for 401 returns false with the awaited basicAuth call
- **Fix** Return the result of the nested basicAuth middleware from the handler

### Change 25

`beforeRequestHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for toSSG options that set beforeRequestHook directly
- **Why** toSSG does not call a beforeRequestHook set directly in its options
- **Fix** Pass beforeRequestHook as a plugin in plugins and add defaultPlugin() to keep skipping non-200 responses

### Change 26

`beforeRequestHook` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for toSSG calls with beforeRequestHook set directly in the options object
- **Why** The toSSG options type no longer has a beforeRequestHook property
- **Fix** Move beforeRequestHook into a plugin object in the plugins option of toSSG

### Change 27

`c.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for c.json called with undefined
- **Why** c.json throws a TypeError when passed undefined
- **Fix** Pass null to c.json as a JSON serializable value

### Change 28

`c.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for c.json called with a symbol as the value
- **Why** c.json throws a TypeError when its argument is a symbol
- **Fix** A string argument in place of the symbol gives c.json a serializable value

### Change 29

`c.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for c.json called with a function as the value
- **Why** c.json throws a TypeError when its argument is a function
- **Fix** The handler can call the function and give its serializable result to c.json

### Change 30

`c.req` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 3.

- Look for Handlers that treat c.req as a native Request object
- **Why** c.req instanceof Request evaluates to false inside the route handler
- **Fix** Use c.req.raw where the native Request is needed

### Change 31

`c.req.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for c.req.json called without an explicit type before body.name is read
- **Why** Reading body.name from the untyped c.req.json result fails strict type checking
- **Fix** Pass the expected body type explicitly to c.req.json

### Change 32

`c.req.queries` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Values read from c.req.queries called without a key and assigned to a string array
- **Why** The tags value from c.req.queries may be undefined and cannot be assigned to the string array list
- **Fix** Provide an empty array fallback for tags before assigning it to list
