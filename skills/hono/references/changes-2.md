# hono changes

### Change 33

`getQueryStrings` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Uses of getQueryStrings.
- **Why** getQueryStrings was removed.
- **Fix** URL API

### Change 34

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Basic Auth Middleware options with a hashFunction that returns a number
- **Why** A Basic Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Basic Auth Middleware

### Change 35

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for A hashFunction with an object parameter passed to bearerAuth
- **Why** The bearerAuth hashFunction option rejects a function with an object parameter at type check
- **Fix** Declare the hash input parameter as string

### Change 36

`hashFunction` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Bearer Auth Middleware options with a hashFunction that returns a number
- **Why** A Bearer Auth Middleware hashFunction that returns a number fails type checking
- **Fix** Return a string from the hashFunction given to Bearer Auth Middleware

### Change 37

`hono/aws-lambda` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Imports of hono/aws-lambda.
- **Why** The hono/aws-lambda subpath no longer resolves.
- **Fix** @hono/aws-lambda

### Change 38

`hono/bun` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Imports of hono/bun.
- **Why** The hono/bun subpath no longer resolves.
- **Fix** @hono/bun

### Change 39

`hono/cloudflare-pages` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Imports of hono/cloudflare-pages.
- **Why** The hono/cloudflare-pages subpath no longer resolves.
- **Fix** hono on Cloudflare Workers with static assets

### Change 40

`hono/cloudflare-workers` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Imports of hono/cloudflare-workers.
- **Why** The hono/cloudflare-workers subpath no longer resolves.
- **Fix** @hono/cloudflare-workers

### Change 41

`hono/deno` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Imports of hono/deno.
- **Why** The hono/deno subpath no longer resolves.
- **Fix** @hono/deno

### Change 42

`hono/lambda-edge` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Imports of hono/lambda-edge.
- **Why** The hono/lambda-edge subpath no longer resolves.
- **Fix** @hono/lambda-edge

### Change 43

`hono/netlify` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Imports of hono/netlify.
- **Why** The hono/netlify subpath no longer resolves.
- **Fix** @hono/netlify

### Change 44

`hono/router/static-router` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 1.

- Look for Imports of hono/router/static-router.
- **Why** The hono/router/static-router subpath no longer resolves.
- **Fix** Remove StaticRouter usage, no replacement is named in the source

### Change 45

`hono/service-worker` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Imports of hono/service-worker.
- **Why** The hono/service-worker subpath no longer resolves.
- **Fix** @hono/service-worker

### Change 46

`hono/vercel` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Imports of hono/vercel.
- **Why** The hono/vercel subpath no longer resolves.
- **Fix** @hono/vercel

### Change 47

`invalidAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for The invalidAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the invalidAuthenticationHeaderMessage text
- **Fix** Set message inside the invalidAuthenticationHeader option

### Change 48

`invalidTokenMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for The invalidTokenMessage option passed to bearerAuth
- **Why** The response body does not equal the invalidTokenMessage text
- **Fix** Set message inside the invalidToken option

### Change 49

`invalidTokenMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Bearer Auth Middleware options that set invalidTokenMessage
- **Why** The invalidTokenMessage option no longer sets the response text of a rejected request
- **Fix** Replace invalidTokenMessage with the invalidToken option and put the custom text in its message property

### Change 50

`matchedRoutes` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Reads of c.req.matchedRoutes in a handler
- **Why** c.req.matchedRoutes is not an array in the handler
- **Fix** Call matchedRoutes from hono/route with the context

### Change 51

`noAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for The noAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the noAuthenticationHeaderMessage text
- **Fix** Set message inside the noAuthenticationHeader option

### Change 52

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for A catch block around app.request that expects a string thrown by a handler
- **Why** The string thrown by the handler no longer reaches the catch block around app.request
- **Fix** Register an onError handler and read the original string from err.cause

### Change 53

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for A cookie signed by serializeSigned under one cookie name and read by parseSigned under a different cookie name
- **Why** parseSigned does not verify a cookie that serializeSigned signed under a different cookie name
- **Fix** Use the same cookie name in serializeSigned and parseSigned

### Change 54

`pathResolve` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for A pathResolve property in the serveStatic options object
- **Why** The pathResolve property is absent from the serveStatic options type
- **Fix** A serveStatic options object with getContent only

### Change 55

`pathResolve` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Serve Static Middleware options that include pathResolve
- **Why** The pathResolve option fails type checking as an unknown property
- **Fix** Remove pathResolve from the Serve Static Middleware options

### Change 56

`serveStatic` applies to `>=4.0.0 <5.0.0`. Checked through `4.13.28`. Guide 1.

- Look for serveStatic from hono/cloudflare-workers called with options that omit manifest
- **Why** The options object passed to serveStatic lacks the required manifest property
- **Fix** Add the manifest property to the options passed to serveStatic

### Change 57

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for timingSafeEqual calls that receive a boolean argument
- **Why** A boolean argument to timingSafeEqual fails type checking
- **Fix** Convert the value to a string before the timingSafeEqual call

### Change 58

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.6`. Guide 1.

- Look for Boolean arguments passed to timingSafeEqual
- **Why** timingSafeEqual rejects the boolean argument left at type check
- **Fix** Convert left to a string before calling timingSafeEqual

### Change 59

`validator` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 1.

- Look for validator called with a callback as its first argument
- **Why** The route handler is not reached when validator receives only a callback
- **Fix** Pass the target name query as the first argument of validator and the validation callback as the second
