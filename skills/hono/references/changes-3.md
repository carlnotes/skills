# hono changes

### Change 65

`invalidAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Bearer Auth Middleware options that set invalidAuthenticationHeaderMessage
- **Why** Bearer Auth Middleware responds with its default text when the custom text is set through invalidAuthenticationHeaderMessage
- **Fix** Move the custom text into the message property of the invalidAuthenticationHeader option

### Change 66

`invalidAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The invalidAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the invalidAuthenticationHeaderMessage text
- **Fix** Set message inside the invalidAuthenticationHeader option

### Change 67

`invalidTokenMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The invalidTokenMessage option passed to bearerAuth
- **Why** The response body does not equal the invalidTokenMessage text
- **Fix** Set message inside the invalidToken option

### Change 68

`invalidTokenMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Bearer Auth Middleware options that include invalidTokenMessage
- **Why** The invalidTokenMessage option no longer sets the response text for a rejected request
- **Fix** Replace invalidTokenMessage with the invalidToken option and put the custom text in its message property

### Change 69

`invalidTokenMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Bearer Auth Middleware options that set invalidTokenMessage
- **Why** The invalidTokenMessage option no longer sets the response text of a rejected request
- **Fix** Replace invalidTokenMessage with the invalidToken option and put the custom text in its message property

### Change 70

`matchedRoutes` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Reads of c.req.matchedRoutes in a handler
- **Why** c.req.matchedRoutes is not an array in the handler
- **Fix** Call matchedRoutes from hono/route with the context

### Change 71

`noAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Bearer Auth Middleware options that include noAuthenticationHeaderMessage
- **Why** The noAuthenticationHeaderMessage option no longer changes the response text when the request has no authentication header
- **Fix** Move the custom text into the message property of the noAuthenticationHeader option

### Change 72

`noAuthenticationHeaderMessage` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for The noAuthenticationHeaderMessage option passed to bearerAuth
- **Why** The response body does not equal the noAuthenticationHeaderMessage text
- **Fix** Set message inside the noAuthenticationHeader option

### Change 73

`node10` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for TypeScript imports of hono/cookie under node10.
- **Why** The node10 configuration reports TS2307 for this import.
- **Fix** Use bundler module resolution with ES modules.

### Change 74

`node16` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for TypeScript imports of hono under node16.
- **Why** The node16 configuration reports TS1479 for this import.
- **Fix** Use nodenext for module and moduleResolution.

### Change 75

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Code outside the app that catches a non-Error value thrown from a handler
- **Why** A string thrown from a handler no longer propagates to the caller of the app
- **Fix** Handle the failure in onError and read the original value from err.cause

### Change 76

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for A catch block around app.request that expects a string thrown by a handler
- **Why** The string thrown by the handler no longer reaches the catch block around app.request
- **Fix** Register an onError handler and read the original string from err.cause

### Change 77

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for A cookie signed by serializeSigned under one cookie name and read by parseSigned under a different cookie name
- **Why** parseSigned does not verify a cookie that serializeSigned signed under a different cookie name
- **Fix** Use the same cookie name in serializeSigned and parseSigned

### Change 78

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for Signed cookie strings issued by serializeSigned in v4 and read with parseSigned
- **Why** parseSigned in v5 fails to verify a signed cookie string issued by serializeSigned in v4.
- **Fix** Reissue stored signed cookie strings with serializeSigned from v5.

### Change 79

`pathResolve` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for A pathResolve property in the serveStatic options object
- **Why** The pathResolve property is absent from the serveStatic options type
- **Fix** A serveStatic options object with getContent only

### Change 80

`pathResolve` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Serve Static Middleware options that include pathResolve
- **Why** The pathResolve option fails type checking as an unknown property
- **Fix** Remove pathResolve from the Serve Static Middleware options

### Change 81

`serveStatic` applies to `>=4.0.0 <4.12.19`. Checked through `4.12.18`. Guide 2.

- Look for serveStatic from hono/cloudflare-workers called with options that omit manifest
- **Why** The options object passed to serveStatic lacks the required manifest property
- **Fix** Add the manifest property to the options passed to serveStatic

### Change 82

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for timingSafeEqual calls that receive a boolean argument
- **Why** A boolean argument to timingSafeEqual fails type checking
- **Fix** Convert the value to a string before the timingSafeEqual call

### Change 83

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for timingSafeEqual calls that pass boolean values
- **Why** The timingSafeEqual parameter type rejects a boolean argument
- **Fix** Convert each boolean to a string before calling timingSafeEqual

### Change 84

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for timingSafeEqual calls that pass object values
- **Why** The timingSafeEqual parameter type rejects an object argument
- **Fix** Serialize each object to a string before calling timingSafeEqual

### Change 85

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Boolean arguments passed to timingSafeEqual
- **Why** timingSafeEqual rejects the boolean argument left at type check
- **Fix** Convert left to a string before calling timingSafeEqual

### Change 86

`validator` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for validator called with a callback as its first argument
- **Why** The route handler is not reached when validator receives only a callback
- **Fix** Pass the target name query as the first argument of validator and the validation callback as the second
