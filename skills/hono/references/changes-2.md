# hono changes

### Change 33

`c.req.query` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Values read from c.req.query called without a key and assigned to a string
- **Why** The name value from c.req.query may be undefined and cannot be assigned to the string text
- **Fix** Provide an empty string fallback for name before assigning it to text

### Change 34

`checkOptionalParameter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Uses of checkOptionalParameter.
- **Why** checkOptionalParameter was removed.
- **Fix** No replacement offered by the source, internal router helper

### Change 35

`docType` applies to `>=4.0.0 <5.0.0`. Checked through `4.13.28`. Guide 3.

- Look for jsxRenderer called without a docType option
- **Why** The rendered response text starts with a doctype when docType is omitted.
- **Fix** Set docType to false in the jsxRenderer options to keep the output without a doctype.

### Change 36

`engines` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Node.js below 22.12.0.
- **Why** Node.js 22.12.0 is required.
- **Fix** Node.js 22.12.0 or later

### Change 37

`getColorEnabledAsync` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Uses of getColorEnabledAsync.
- **Why** getColorEnabledAsync was removed.
- **Fix** getColorEnabled in hono/utils/color, passing the bindings on Cloudflare Workers

### Change 38

`getQueryStrings` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Uses of getQueryStrings.
- **Why** getQueryStrings was removed.
- **Fix** URL API

### Change 39

`getSignedCookie` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for getSignedCookie reading browser cookies that setSignedCookie issued under v4
- **Why** getSignedCookie in v5 does not verify a signed cookie issued by v4
- **Fix** Treat the v4 cookie as missing and issue it again with setSignedCookie under v5

### Change 40

`getSignedCookie` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for getSignedCookie reading a signed value under a cookie name other than the one it was signed for
- **Why** getSignedCookie does not return a value that was signed under a different cookie name
- **Fix** Sign the value with serializeSigned under the same cookie name that getSignedCookie reads

### Change 41

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Basic Auth Middleware options with a hashFunction that returns a number
- **Why** A Basic Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Basic Auth Middleware

### Change 42

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for hashFunction with an object parameter in Basic Auth Middleware options
- **Why** A Basic Auth Middleware hashFunction with an object parameter fails to compile
- **Fix** The hashFunction parameter needs the string type

### Change 43

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for A hashFunction with an object parameter passed to bearerAuth
- **Why** The bearerAuth hashFunction option rejects a function with an object parameter at type check
- **Fix** Declare the hash input parameter as string

### Change 44

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Bearer Auth Middleware options with a hashFunction that returns a number
- **Why** A Bearer Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Bearer Auth Middleware

### Change 45

`hono/aws-lambda` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/aws-lambda.
- **Why** The hono/aws-lambda subpath no longer resolves.
- **Fix** @hono/aws-lambda

### Change 46

`hono/bun` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/bun.
- **Why** The hono/bun subpath no longer resolves.
- **Fix** @hono/bun

### Change 47

`hono/cloudflare-pages` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/cloudflare-pages.
- **Why** The hono/cloudflare-pages subpath no longer resolves.
- **Fix** hono on Cloudflare Workers with static assets

### Change 48

`hono/cloudflare-workers` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/cloudflare-workers.
- **Why** The hono/cloudflare-workers subpath no longer resolves.
- **Fix** @hono/cloudflare-workers

### Change 49

`hono/deno` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/deno.
- **Why** The hono/deno subpath no longer resolves.
- **Fix** @hono/deno

### Change 50

`hono/lambda-edge` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/lambda-edge.
- **Why** The hono/lambda-edge subpath no longer resolves.
- **Fix** @hono/lambda-edge

### Change 51

`hono/netlify` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/netlify.
- **Why** The hono/netlify subpath no longer resolves.
- **Fix** @hono/netlify

### Change 52

`hono/router/static-router` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 3.

- Look for Imports of hono/router/static-router.
- **Why** The hono/router/static-router subpath no longer resolves.
- **Fix** Remove StaticRouter usage, no replacement is named in the source

### Change 53

`hono/serve-static` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 3.

- Look for Imports of hono/serve-static.
- **Why** The hono/serve-static subpath no longer resolves.
- **Fix** serveStatic from the platform adapter, such as hono/cloudflare-workers or hono/bun

### Change 54

`hono/service-worker` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/service-worker.
- **Why** The hono/service-worker subpath no longer resolves.
- **Fix** @hono/service-worker

### Change 55

`hono/vercel` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/vercel.
- **Why** The hono/vercel subpath no longer resolves.
- **Fix** @hono/vercel

### Change 56

`invalidAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for The invalidAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the invalidAuthenticationHeaderMessage text
- **Fix** Set message inside the invalidAuthenticationHeader option

### Change 57

`invalidTokenMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Bearer Auth Middleware options that set invalidTokenMessage
- **Why** The invalidTokenMessage option no longer sets the response text of a rejected request
- **Fix** Replace invalidTokenMessage with the invalidToken option and put the custom text in its message property

### Change 58

`matchedRoutes` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Reads of c.req.matchedRoutes in a handler
- **Why** c.req.matchedRoutes is not an array in the handler
- **Fix** Call matchedRoutes from hono/route with the context

### Change 59

`noAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for The noAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the noAuthenticationHeaderMessage text
- **Fix** Set message inside the noAuthenticationHeader option

### Change 60

`node10` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for TypeScript imports of hono/cookie under node10.
- **Why** The node10 configuration reports TS2307 for this import.
- **Fix** Use bundler module resolution with ES modules.

### Change 61

`node16` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for TypeScript imports of hono under node16.
- **Why** The node16 configuration reports TS1479 for this import.
- **Fix** Use nodenext for module and moduleResolution.

### Change 62

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for Middleware that wraps next in a catch block to handle strings thrown by a handler
- **Why** The string thrown by the handler goes to onError and the middleware catch block around next does not receive it
- **Fix** Move the handling into app.onError and read the original thrown string from err.cause

### Change 63

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 2.

- Look for Middleware registered with app.use that throws a string, with a catch block around app.request reading it
- **Why** A string thrown by middleware now goes to onError, so the catch block around app.request does not receive it
- **Fix** Move the handling of the thrown string into app.onError, where err.cause holds the original value

### Change 64

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for A catch block around app.request that expects a string thrown by a handler
- **Why** The string thrown by the handler no longer reaches the catch block around app.request
- **Fix** Register an onError handler and read the original string from err.cause
