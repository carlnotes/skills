# hono changes

### Change 65

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for Middleware that wraps next in a catch block to handle strings thrown by a handler
- **Why** The string thrown by the handler goes to onError and the middleware catch block around next does not receive it
- **Fix** Move the handling into app.onError and read the original thrown string from err.cause

### Change 66

`onError` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for A catch block around app.request that expects a string thrown by a handler
- **Why** The string thrown by the handler no longer reaches the catch block around app.request
- **Fix** Register an onError handler and read the original string from err.cause

### Change 67

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for A cookie signed by serializeSigned under one cookie name and read by parseSigned under a different cookie name
- **Why** parseSigned does not verify a cookie that serializeSigned signed under a different cookie name
- **Fix** Use the same cookie name in serializeSigned and parseSigned

### Change 68

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for A value signed by serializeSigned under one cookie name and read by parseSigned under another name
- **Why** parseSigned does not verify a value that serializeSigned signed under a different cookie name
- **Fix** The value needs to be signed by serializeSigned with the same cookie name that parseSigned reads

### Change 69

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for parseSigned reading signed cookie strings that serializeSigned produced in v4
- **Why** parseSigned in v5 does not return the value of a signed cookie string issued by v4
- **Fix** Signed cookie strings issued by v4 need to be reissued with serializeSigned in v5 before parseSigned can read them

### Change 70

`pathResolve` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for Serve Static Middleware options that include pathResolve
- **Why** The pathResolve option fails type checking as an unknown property
- **Fix** Remove pathResolve from the Serve Static Middleware options

### Change 71

`serveStatic` applies to `>=4.0.0 <4.12.19`. Checked through `4.12.18`. Guide 3.

- Look for serveStatic from hono/cloudflare-workers called with options that omit manifest
- **Why** The options object passed to serveStatic lacks the required manifest property
- **Fix** Add the manifest property to the options passed to serveStatic

### Change 72

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 3.

- Look for timingSafeEqual calls that receive a boolean argument
- **Why** A boolean argument to timingSafeEqual fails type checking
- **Fix** Convert the value to a string before the timingSafeEqual call

### Change 73

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for Calls to timingSafeEqual that pass an object
- **Why** timingSafeEqual rejects an object argument at type check
- **Fix** Convert each object to a string before it reaches timingSafeEqual

### Change 74

`validator` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 3.

- Look for validator called with a callback as its first argument
- **Why** The route handler is not reached when validator receives only a callback
- **Fix** Pass the target name query as the first argument of validator and the validation callback as the second
