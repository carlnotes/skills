# hono changes

### Change 65

`invalidTokenMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Bearer Auth Middleware options that set invalidTokenMessage
- **Why** The invalidTokenMessage option no longer sets the response text of a rejected request
- **Fix** Replace invalidTokenMessage with the invalidToken option and put the custom text in its message property

### Change 66

`matchedRoutes` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Reads of c.req.matchedRoutes in a handler
- **Why** c.req.matchedRoutes is not an array in the handler
- **Fix** Call matchedRoutes from hono/route with the context

### Change 67

`noAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for The noAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the noAuthenticationHeaderMessage text
- **Fix** Set message inside the noAuthenticationHeader option

### Change 68

`node10` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for TypeScript imports of hono/cookie under node10.
- **Why** The node10 configuration reports TS2307 for this import.
- **Fix** Use bundler module resolution with ES modules.

### Change 69

`node16` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for TypeScript imports of hono under node16.
- **Why** The node16 configuration reports TS1479 for this import.
- **Fix** Use nodenext for module and moduleResolution.

### Change 70

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for Middleware that wraps next in a catch block to handle strings thrown by a handler
- **Why** The string thrown by the handler goes to onError and the middleware catch block around next does not receive it
- **Fix** Move the handling into app.onError and read the original thrown string from err.cause

### Change 71

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 2.

- Look for Middleware registered with app.use that throws a string, with a catch block around app.request reading it
- **Why** A string thrown by middleware now goes to onError, so the catch block around app.request does not receive it
- **Fix** Move the handling of the thrown string into app.onError, where err.cause holds the original value

### Change 72

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for A catch block around app.request that expects a string thrown by a handler
- **Why** The string thrown by the handler no longer reaches the catch block around app.request
- **Fix** Register an onError handler and read the original string from err.cause

### Change 73

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for A cookie signed by serializeSigned under one cookie name and read by parseSigned under a different cookie name
- **Why** parseSigned does not verify a cookie that serializeSigned signed under a different cookie name
- **Fix** Use the same cookie name in serializeSigned and parseSigned

### Change 74

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for A value signed by serializeSigned under one cookie name and read by parseSigned under another name
- **Why** parseSigned does not verify a value that serializeSigned signed under a different cookie name
- **Fix** The value needs to be signed by serializeSigned with the same cookie name that parseSigned reads

### Change 75

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for parseSigned reading signed cookie strings that serializeSigned produced in v4
- **Why** parseSigned in v5 does not return the value of a signed cookie string issued by v4
- **Fix** Signed cookie strings issued by v4 need to be reissued with serializeSigned in v5 before parseSigned can read them

### Change 76

`pathResolve` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Serve Static Middleware options that include pathResolve
- **Why** The pathResolve option fails type checking as an unknown property
- **Fix** Remove pathResolve from the Serve Static Middleware options

### Change 77

`router` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 2.

- Look for Hono apps whose router option is a LinearRouter and whose routes have a middle segment that is only *
- **Why** The app returns a not found status for a path with an empty segment in the * position
- **Fix** Register a separate route for the path with the empty segment on the app that sets the router option

### Change 78

`router` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 2.

- Look for A LinearRouter route with a segment that is only * and a request path whose segment in that position is empty
- **Why** LinearRouter finds no handler when the segment in the * position is empty
- **Fix** Register a separate route for the path with the empty segment, because a * segment now needs a non-empty segment

### Change 79

`serveStatic` applies to `>=4.0.0 <4.12.19`. Checked through `4.12.18`. Guide 3.

- Look for serveStatic from hono/cloudflare-workers called with options that omit manifest
- **Why** The options object passed to serveStatic lacks the required manifest property
- **Fix** Add the manifest property to the options passed to serveStatic

### Change 80

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for timingSafeEqual calls that receive a boolean argument
- **Why** A boolean argument to timingSafeEqual fails type checking
- **Fix** Convert the value to a string before the timingSafeEqual call

### Change 81

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for Calls to timingSafeEqual that pass an object
- **Why** timingSafeEqual rejects an object argument at type check
- **Fix** Convert each object to a string before it reaches timingSafeEqual

### Change 82

`validator` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 3.

- Look for validator called with a callback as its first argument
- **Why** The route handler is not reached when validator receives only a callback
- **Fix** Pass the target name query as the first argument of validator and the validation callback as the second
