# hono changes

### Change 33

`c.req.query` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Values read from c.req.query without a key and used directly as strings
- **Why** The value read from c.req.query has a type that includes undefined
- **Fix** Handle an undefined value before using the result of c.req.query as a string

### Change 34

`checkOptionalParameter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of checkOptionalParameter.
- **Why** checkOptionalParameter was removed.
- **Fix** No replacement offered by the source, internal router helper

### Change 35

`docType` applies to `>=4.0.0 <5.0.0`. Checked through `4.13.28`. Guide 2.

- Look for jsxRenderer called without a docType option
- **Why** The rendered response text starts with a doctype when docType is omitted.
- **Fix** Set docType to false in the jsxRenderer options to keep the output without a doctype.

### Change 36

`engines` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Node.js below 22.12.0.
- **Why** Node.js 22.12.0 is required.
- **Fix** Node.js 22.12.0 or later

### Change 37

`getColorEnabledAsync` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of getColorEnabledAsync.
- **Why** getColorEnabledAsync was removed.
- **Fix** getColorEnabled in hono/utils/color, passing the bindings on Cloudflare Workers

### Change 38

`getQueryStrings` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of getQueryStrings.
- **Why** getQueryStrings was removed.
- **Fix** URL API

### Change 39

`getSignedCookie` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Signed cookies issued by v4 and read with getSignedCookie
- **Why** getSignedCookie does not verify a signed cookie issued by v4
- **Fix** Reissue existing signed cookies with setSignedCookie in v5

### Change 40

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Basic Auth Middleware options with a hashFunction that returns a number
- **Why** A Basic Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Basic Auth Middleware

### Change 41

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for A hashFunction with an object parameter passed to bearerAuth
- **Why** The bearerAuth hashFunction option rejects a function with an object parameter at type check
- **Fix** Declare the hash input parameter as string

### Change 42

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for basicAuth calls whose hashFunction option returns a number
- **Why** The basicAuth options type rejects a hashFunction that returns a number
- **Fix** Return a string from the hashFunction option of basicAuth

### Change 43

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Bearer Auth Middleware options with a hashFunction that returns a number
- **Why** A Bearer Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Bearer Auth Middleware

### Change 44

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for bearerAuth calls whose hashFunction option returns a number
- **Why** The bearerAuth options type rejects a hashFunction that returns a number
- **Fix** Return a string from the hashFunction option of bearerAuth

### Change 45

`hono/aws-lambda` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/aws-lambda.
- **Why** The hono/aws-lambda subpath no longer resolves.
- **Fix** @hono/aws-lambda

### Change 46

`hono/bun` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/bun.
- **Why** The hono/bun subpath no longer resolves.
- **Fix** @hono/bun

### Change 47

`hono/cloudflare-pages` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/cloudflare-pages.
- **Why** The hono/cloudflare-pages subpath no longer resolves.
- **Fix** hono on Cloudflare Workers with static assets

### Change 48

`hono/cloudflare-workers` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/cloudflare-workers.
- **Why** The hono/cloudflare-workers subpath no longer resolves.
- **Fix** @hono/cloudflare-workers

### Change 49

`hono/deno` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/deno.
- **Why** The hono/deno subpath no longer resolves.
- **Fix** @hono/deno

### Change 50

`hono/lambda-edge` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/lambda-edge.
- **Why** The hono/lambda-edge subpath no longer resolves.
- **Fix** @hono/lambda-edge

### Change 51

`hono/netlify` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/netlify.
- **Why** The hono/netlify subpath no longer resolves.
- **Fix** @hono/netlify

### Change 52

`hono/router/static-router` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for Imports of hono/router/static-router.
- **Why** The hono/router/static-router subpath no longer resolves.
- **Fix** Remove StaticRouter usage, no replacement is named in the source

### Change 53

`hono/service-worker` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/service-worker.
- **Why** The hono/service-worker subpath no longer resolves.
- **Fix** @hono/service-worker

### Change 54

`hono/vercel` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/vercel.
- **Why** The hono/vercel subpath no longer resolves.
- **Fix** @hono/vercel

### Change 55

`invalidAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The invalidAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the invalidAuthenticationHeaderMessage text
- **Fix** Set message inside the invalidAuthenticationHeader option

### Change 56

`invalidTokenMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The invalidTokenMessage option passed to bearerAuth
- **Why** The response body does not equal the invalidTokenMessage text
- **Fix** Set message inside the invalidToken option

### Change 57

`invalidTokenMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Bearer Auth Middleware options that set invalidTokenMessage
- **Why** The invalidTokenMessage option no longer sets the response text of a rejected request
- **Fix** Replace invalidTokenMessage with the invalidToken option and put the custom text in its message property

### Change 58

`matchedRoutes` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Reads of c.req.matchedRoutes in a handler
- **Why** c.req.matchedRoutes is not an array in the handler
- **Fix** Call matchedRoutes from hono/route with the context

### Change 59

`noAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Bearer Auth Middleware options that include noAuthenticationHeaderMessage
- **Why** The noAuthenticationHeaderMessage option no longer changes the response text when the request has no authentication header
- **Fix** Move the custom text into the message property of the noAuthenticationHeader option

### Change 60

`noAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The noAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the noAuthenticationHeaderMessage text
- **Fix** Set message inside the noAuthenticationHeader option

### Change 61

`node10` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for TypeScript imports of hono/cookie under node10.
- **Why** The node10 configuration reports TS2307 for this import.
- **Fix** Use bundler module resolution with ES modules.

### Change 62

`node16` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for TypeScript imports of hono under node16.
- **Why** The node16 configuration reports TS1479 for this import.
- **Fix** Use nodenext for module and moduleResolution.

### Change 63

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Code outside the app that catches a non-Error value thrown from a handler
- **Why** A string thrown from a handler no longer propagates to the caller of the app
- **Fix** Handle the failure in onError and read the original value from err.cause

### Change 64

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for A catch block around app.request that expects a string thrown by a handler
- **Why** The string thrown by the handler no longer reaches the catch block around app.request
- **Fix** Register an onError handler and read the original string from err.cause
