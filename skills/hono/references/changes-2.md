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

`cloneRawRequest` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 2.

- Look for Code that reads the Content-Length header from a cloneRawRequest result after the body was read as text
- **Why** The cloneRawRequest result has no Content-Length header when a BOM body was first read as text
- **Fix** Measure the byte length of the cloned body where the code read the Content-Length header

### Change 36

`docType` applies to `>=4.0.0 <5.0.0`. Checked through `4.13.28`. Guide 3.

- Look for jsxRenderer called without a docType option
- **Why** The rendered response text starts with a doctype when docType is omitted.
- **Fix** Set docType to false in the jsxRenderer options to keep the output without a doctype.

### Change 37

`engines` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Node.js below 22.12.0.
- **Why** Node.js 22.12.0 is required.
- **Fix** Node.js 22.12.0 or later

### Change 38

`getColorEnabledAsync` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Uses of getColorEnabledAsync.
- **Why** getColorEnabledAsync was removed.
- **Fix** getColorEnabled in hono/utils/color, passing the bindings on Cloudflare Workers

### Change 39

`getQueryStrings` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Uses of getQueryStrings.
- **Why** getQueryStrings was removed.
- **Fix** URL API

### Change 40

`getSignedCookie` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for getSignedCookie reading browser cookies that setSignedCookie issued under v4
- **Why** getSignedCookie in v5 does not verify a signed cookie issued by v4
- **Fix** Treat the v4 cookie as missing and issue it again with setSignedCookie under v5

### Change 41

`getSignedCookie` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for getSignedCookie reading a signed value under a cookie name other than the one it was signed for
- **Why** getSignedCookie does not return a value that was signed under a different cookie name
- **Fix** Sign the value with serializeSigned under the same cookie name that getSignedCookie reads

### Change 42

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Basic Auth Middleware options with a hashFunction that returns a number
- **Why** A Basic Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Basic Auth Middleware

### Change 43

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for hashFunction with an object parameter in Basic Auth Middleware options
- **Why** A Basic Auth Middleware hashFunction with an object parameter fails to compile
- **Fix** The hashFunction parameter needs the string type

### Change 44

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for A hashFunction with an object parameter passed to bearerAuth
- **Why** The bearerAuth hashFunction option rejects a function with an object parameter at type check
- **Fix** Declare the hash input parameter as string

### Change 45

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Bearer Auth Middleware options with a hashFunction that returns a number
- **Why** A Bearer Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Bearer Auth Middleware

### Change 46

`hono/aws-lambda` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/aws-lambda.
- **Why** The hono/aws-lambda subpath no longer resolves.
- **Fix** @hono/aws-lambda

### Change 47

`hono/bun` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/bun.
- **Why** The hono/bun subpath no longer resolves.
- **Fix** @hono/bun

### Change 48

`hono/cloudflare-pages` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/cloudflare-pages.
- **Why** The hono/cloudflare-pages subpath no longer resolves.
- **Fix** hono on Cloudflare Workers with static assets

### Change 49

`hono/cloudflare-workers` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/cloudflare-workers.
- **Why** The hono/cloudflare-workers subpath no longer resolves.
- **Fix** @hono/cloudflare-workers

### Change 50

`hono/deno` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/deno.
- **Why** The hono/deno subpath no longer resolves.
- **Fix** @hono/deno

### Change 51

`hono/lambda-edge` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/lambda-edge.
- **Why** The hono/lambda-edge subpath no longer resolves.
- **Fix** @hono/lambda-edge

### Change 52

`hono/netlify` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/netlify.
- **Why** The hono/netlify subpath no longer resolves.
- **Fix** @hono/netlify

### Change 53

`hono/router/static-router` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 3.

- Look for Imports of hono/router/static-router.
- **Why** The hono/router/static-router subpath no longer resolves.
- **Fix** Remove StaticRouter usage, no replacement is named in the source

### Change 54

`hono/serve-static` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 3.

- Look for Imports of hono/serve-static.
- **Why** The hono/serve-static subpath no longer resolves.
- **Fix** serveStatic from the platform adapter, such as hono/cloudflare-workers or hono/bun

### Change 55

`hono/service-worker` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/service-worker.
- **Why** The hono/service-worker subpath no longer resolves.
- **Fix** @hono/service-worker

### Change 56

`hono/tiny` applies to `>=5.0.2 <6.0.0`. Checked through `5.0.8`. Guide 4.

- Look for Routes in a hono/tiny app whose parameter regex contains a backreference
- **Why** Adding a route with a backreference in its parameter regex throws UnsupportedPathError in hono/tiny
- **Fix** Write the parameter regex without a backreference

### Change 57

`hono/tiny` applies to `>=5.0.2 <6.0.0`. Checked through `5.0.8`. Guide 4.

- Look for Routes in a hono/tiny app whose parameter regex contains a named group
- **Why** Adding a route with a named group in its parameter regex throws UnsupportedPathError in hono/tiny
- **Fix** Write the parameter regex without a named group and read the value through the route parameter

### Change 58

`hono/vercel` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Imports of hono/vercel.
- **Why** The hono/vercel subpath no longer resolves.
- **Fix** @hono/vercel

### Change 59

`invalidAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for The invalidAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the invalidAuthenticationHeaderMessage text
- **Fix** Set message inside the invalidAuthenticationHeader option

### Change 60

`invalidTokenMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Bearer Auth Middleware options that set invalidTokenMessage
- **Why** The invalidTokenMessage option no longer sets the response text of a rejected request
- **Fix** Replace invalidTokenMessage with the invalidToken option and put the custom text in its message property

### Change 61

`matchedRoutes` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Reads of c.req.matchedRoutes in a handler
- **Why** c.req.matchedRoutes is not an array in the handler
- **Fix** Call matchedRoutes from hono/route with the context

### Change 62

`noAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for The noAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the noAuthenticationHeaderMessage text
- **Fix** Set message inside the noAuthenticationHeader option

### Change 63

`node10` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for TypeScript imports of hono/cookie under node10.
- **Why** The node10 configuration reports TS2307 for this import.
- **Fix** Use bundler module resolution with ES modules.

### Change 64

`node16` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for TypeScript imports of hono under node16.
- **Why** The node16 configuration reports TS1479 for this import.
- **Fix** Use nodenext for module and moduleResolution.
