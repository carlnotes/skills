# hono changes

### Change 33

`c.req` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for Handlers that treat c.req as a native Request object
- **Why** c.req instanceof Request evaluates to false inside the route handler
- **Fix** Use c.req.raw where the native Request is needed

### Change 34

`c.req.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Properties read from the result of c.req.json without an explicit type
- **Why** The body returned by c.req.json has the type unknown
- **Fix** Pass the expected body type explicitly to c.req.json

### Change 35

`c.req.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Property reads on the result of c.req.json without an explicit type
- **Why** The compiler rejects a property read on the untyped result of c.req.json.
- **Fix** Pass the expected body type explicitly to c.req.json.

### Change 36

`c.req.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for c.req.json called without an explicit type before body.name is read
- **Why** Reading body.name from the untyped c.req.json result fails strict type checking
- **Fix** Pass the expected body type explicitly to c.req.json

### Change 37

`c.req.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Code that mutates the result of c.req.json and calls c.req.json again
- **Why** A mutation of the parsed body is visible in the result of a later c.req.json call.
- **Fix** Copy the object returned by c.req.json before changing its properties.

### Change 38

`c.req.json` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Property access on the result of c.req.json without an explicit type
- **Why** The untyped result of c.req.json is unknown, so TypeScript rejects direct property access on it.
- **Fix** Pass the expected body type explicitly to c.req.json.

### Change 39

`c.req.queries` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Values read from c.req.queries without a key and used directly as arrays
- **Why** The value read from c.req.queries has a type that includes undefined
- **Fix** Handle an undefined value before using the result of c.req.queries as an array

### Change 40

`c.req.queries` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Values read from c.req.queries called without a key and assigned to a string array
- **Why** The tags value from c.req.queries may be undefined and cannot be assigned to the string array list
- **Fix** Provide an empty array fallback for tags before assigning it to list

### Change 41

`c.req.query` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Values read from c.req.query called without a key and assigned to a string
- **Why** The name value from c.req.query may be undefined and cannot be assigned to the string text
- **Fix** Provide an empty string fallback for name before assigning it to text

### Change 42

`c.req.query` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Values read from c.req.query without a key and used directly as strings
- **Why** The value read from c.req.query has a type that includes undefined
- **Fix** Handle an undefined value before using the result of c.req.query as a string

### Change 43

`checkOptionalParameter` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of checkOptionalParameter.
- **Why** checkOptionalParameter was removed.
- **Fix** No replacement offered by the source, internal router helper

### Change 44

`cloneRawRequest` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Code that reads the Content-Length header from the result of cloneRawRequest after the body was read as text
- **Why** The request returned by cloneRawRequest has no Content-Length header when the text body had a BOM.
- **Fix** Measure the body bytes of the request returned by cloneRawRequest instead of reading its Content-Length header.

### Change 45

`docType` applies to `>=4.0.0 <5.0.0`. Checked through `4.13.28`. Guide 2.

- Look for jsxRenderer called without a docType option
- **Why** The rendered response text starts with a doctype when docType is omitted.
- **Fix** Set docType to false in the jsxRenderer options to keep the output without a doctype.

### Change 46

`engines` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Node.js below 22.12.0.
- **Why** Node.js 22.12.0 is required.
- **Fix** Node.js 22.12.0 or later

### Change 47

`getColorEnabledAsync` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of getColorEnabledAsync.
- **Why** getColorEnabledAsync was removed.
- **Fix** getColorEnabled in hono/utils/color, passing the bindings on Cloudflare Workers

### Change 48

`getQueryStrings` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Uses of getQueryStrings.
- **Why** getQueryStrings was removed.
- **Fix** URL API

### Change 49

`getSignedCookie` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Signed cookies issued by v4 and read with getSignedCookie
- **Why** getSignedCookie does not verify a signed cookie issued by v4
- **Fix** Reissue existing signed cookies with setSignedCookie in v5

### Change 50

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Basic Auth Middleware options with a hashFunction that returns a number
- **Why** A Basic Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Basic Auth Middleware

### Change 51

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for A hashFunction with an object parameter passed to bearerAuth
- **Why** The bearerAuth hashFunction option rejects a function with an object parameter at type check
- **Fix** Declare the hash input parameter as string

### Change 52

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for basicAuth calls whose hashFunction option returns a number
- **Why** The basicAuth options type rejects a hashFunction that returns a number
- **Fix** Return a string from the hashFunction option of basicAuth

### Change 53

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Bearer Auth Middleware options with a hashFunction that returns a number
- **Why** A Bearer Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Bearer Auth Middleware

### Change 54

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for bearerAuth calls whose hashFunction option returns a number
- **Why** The bearerAuth options type rejects a hashFunction that returns a number
- **Fix** Return a string from the hashFunction option of bearerAuth

### Change 55

`hono/aws-lambda` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/aws-lambda.
- **Why** The hono/aws-lambda subpath no longer resolves.
- **Fix** @hono/aws-lambda

### Change 56

`hono/bun` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/bun.
- **Why** The hono/bun subpath no longer resolves.
- **Fix** @hono/bun

### Change 57

`hono/cloudflare-pages` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/cloudflare-pages.
- **Why** The hono/cloudflare-pages subpath no longer resolves.
- **Fix** hono on Cloudflare Workers with static assets

### Change 58

`hono/cloudflare-workers` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/cloudflare-workers.
- **Why** The hono/cloudflare-workers subpath no longer resolves.
- **Fix** @hono/cloudflare-workers

### Change 59

`hono/deno` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/deno.
- **Why** The hono/deno subpath no longer resolves.
- **Fix** @hono/deno

### Change 60

`hono/lambda-edge` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/lambda-edge.
- **Why** The hono/lambda-edge subpath no longer resolves.
- **Fix** @hono/lambda-edge

### Change 61

`hono/netlify` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/netlify.
- **Why** The hono/netlify subpath no longer resolves.
- **Fix** @hono/netlify

### Change 62

`hono/router/static-router` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for Imports of hono/router/static-router.
- **Why** The hono/router/static-router subpath no longer resolves.
- **Fix** Remove StaticRouter usage, no replacement is named in the source

### Change 63

`hono/service-worker` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/service-worker.
- **Why** The hono/service-worker subpath no longer resolves.
- **Fix** @hono/service-worker

### Change 64

`hono/vercel` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/vercel.
- **Why** The hono/vercel subpath no longer resolves.
- **Fix** @hono/vercel
