# hono changes

### Change 33

`getSignedCookie` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for getSignedCookie reading browser cookies that setSignedCookie issued under v4
- **Why** getSignedCookie in v5 does not verify a signed cookie issued by v4
- **Fix** Treat the v4 cookie as missing and issue it again with setSignedCookie under v5

### Change 34

`getSignedCookie` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for getSignedCookie reading a signed value under a cookie name other than the one it was signed for
- **Why** getSignedCookie does not return a value that was signed under a different cookie name
- **Fix** Sign the value with serializeSigned under the same cookie name that getSignedCookie reads

### Change 35

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Basic Auth Middleware options with a hashFunction that returns a number
- **Why** A Basic Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Basic Auth Middleware

### Change 36

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for hashFunction with an object parameter in Basic Auth Middleware options
- **Why** A Basic Auth Middleware hashFunction with an object parameter fails to compile
- **Fix** The hashFunction parameter needs the string type

### Change 37

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for A hashFunction with an object parameter passed to bearerAuth
- **Why** The bearerAuth hashFunction option rejects a function with an object parameter at type check
- **Fix** Declare the hash input parameter as string

### Change 38

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Bearer Auth Middleware options with a hashFunction that returns a number
- **Why** A Bearer Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Bearer Auth Middleware

### Change 39

`hono/aws-lambda` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/aws-lambda.
- **Why** The hono/aws-lambda subpath no longer resolves.
- **Fix** @hono/aws-lambda

### Change 40

`hono/bun` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/bun.
- **Why** The hono/bun subpath no longer resolves.
- **Fix** @hono/bun

### Change 41

`hono/cloudflare-pages` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/cloudflare-pages.
- **Why** The hono/cloudflare-pages subpath no longer resolves.
- **Fix** hono on Cloudflare Workers with static assets

### Change 42

`hono/cloudflare-workers` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/cloudflare-workers.
- **Why** The hono/cloudflare-workers subpath no longer resolves.
- **Fix** @hono/cloudflare-workers

### Change 43

`hono/deno` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/deno.
- **Why** The hono/deno subpath no longer resolves.
- **Fix** @hono/deno

### Change 44

`hono/lambda-edge` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/lambda-edge.
- **Why** The hono/lambda-edge subpath no longer resolves.
- **Fix** @hono/lambda-edge

### Change 45

`hono/netlify` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/netlify.
- **Why** The hono/netlify subpath no longer resolves.
- **Fix** @hono/netlify

### Change 46

`hono/router/static-router` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for Imports of hono/router/static-router.
- **Why** The hono/router/static-router subpath no longer resolves.
- **Fix** Remove StaticRouter usage, no replacement is named in the source

### Change 47

`hono/serve-static` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for Imports of hono/serve-static.
- **Why** The hono/serve-static subpath no longer resolves.
- **Fix** serveStatic from the platform adapter, such as hono/cloudflare-workers or hono/bun

### Change 48

`hono/service-worker` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/service-worker.
- **Why** The hono/service-worker subpath no longer resolves.
- **Fix** @hono/service-worker

### Change 49

`hono/vercel` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Imports of hono/vercel.
- **Why** The hono/vercel subpath no longer resolves.
- **Fix** @hono/vercel

### Change 50

`invalidAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The invalidAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the invalidAuthenticationHeaderMessage text
- **Fix** Set message inside the invalidAuthenticationHeader option

### Change 51

`invalidTokenMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Bearer Auth Middleware options that set invalidTokenMessage
- **Why** The invalidTokenMessage option no longer sets the response text of a rejected request
- **Fix** Replace invalidTokenMessage with the invalidToken option and put the custom text in its message property

### Change 52

`matchedRoutes` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Reads of c.req.matchedRoutes in a handler
- **Why** c.req.matchedRoutes is not an array in the handler
- **Fix** Call matchedRoutes from hono/route with the context

### Change 53

`noAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The noAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the noAuthenticationHeaderMessage text
- **Fix** Set message inside the noAuthenticationHeader option

### Change 54

`node10` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for TypeScript imports of hono/cookie under node10.
- **Why** The node10 configuration reports TS2307 for this import.
- **Fix** Use bundler module resolution with ES modules.

### Change 55

`node16` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for TypeScript imports of hono under node16.
- **Why** The node16 configuration reports TS1479 for this import.
- **Fix** Use nodenext for module and moduleResolution.

### Change 56

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Middleware that wraps next in a catch block to handle strings thrown by a handler
- **Why** The string thrown by the handler goes to onError and the middleware catch block around next does not receive it
- **Fix** Move the handling into app.onError and read the original thrown string from err.cause

### Change 57

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for A catch block around app.request that expects a string thrown by a handler
- **Why** The string thrown by the handler no longer reaches the catch block around app.request
- **Fix** Register an onError handler and read the original string from err.cause

### Change 58

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for A cookie signed by serializeSigned under one cookie name and read by parseSigned under a different cookie name
- **Why** parseSigned does not verify a cookie that serializeSigned signed under a different cookie name
- **Fix** Use the same cookie name in serializeSigned and parseSigned

### Change 59

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for A value signed by serializeSigned under one cookie name and read by parseSigned under another name
- **Why** parseSigned does not verify a value that serializeSigned signed under a different cookie name
- **Fix** The value needs to be signed by serializeSigned with the same cookie name that parseSigned reads

### Change 60

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for parseSigned reading signed cookie strings that serializeSigned produced in v4
- **Why** parseSigned in v5 does not return the value of a signed cookie string issued by v4
- **Fix** Signed cookie strings issued by v4 need to be reissued with serializeSigned in v5 before parseSigned can read them

### Change 61

`pathResolve` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Serve Static Middleware options that include pathResolve
- **Why** The pathResolve option fails type checking as an unknown property
- **Fix** Remove pathResolve from the Serve Static Middleware options

### Change 62

`serveStatic` applies to `>=4.0.0 <4.12.19`. Checked through `4.12.18`. Guide 2.

- Look for serveStatic from hono/cloudflare-workers called with options that omit manifest
- **Why** The options object passed to serveStatic lacks the required manifest property
- **Fix** Add the manifest property to the options passed to serveStatic

### Change 63

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for timingSafeEqual calls that receive a boolean argument
- **Why** A boolean argument to timingSafeEqual fails type checking
- **Fix** Convert the value to a string before the timingSafeEqual call

### Change 64

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Calls to timingSafeEqual that pass an object
- **Why** timingSafeEqual rejects an object argument at type check
- **Fix** Convert each object to a string before it reaches timingSafeEqual
