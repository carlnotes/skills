# hono changes

### Change 65

`parseSigned` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for A cookie signed by serializeSigned under one cookie name and read by parseSigned under a different cookie name
- **Why** parseSigned does not verify a cookie that serializeSigned signed under a different cookie name
- **Fix** Use the same cookie name in serializeSigned and parseSigned

### Change 66

`pathResolve` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for A pathResolve property in the serveStatic options object
- **Why** The pathResolve property is absent from the serveStatic options type
- **Fix** A serveStatic options object with getContent only

### Change 67

`pathResolve` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Serve Static Middleware options that include pathResolve
- **Why** The pathResolve option fails type checking as an unknown property
- **Fix** Remove pathResolve from the Serve Static Middleware options

### Change 68

`serveStatic` applies to `>=4.0.0 <4.12.19`. Checked through `4.12.18`. Guide 2.

- Look for serveStatic from hono/cloudflare-workers called with options that omit manifest
- **Why** The options object passed to serveStatic lacks the required manifest property
- **Fix** Add the manifest property to the options passed to serveStatic

### Change 69

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for timingSafeEqual calls that receive a boolean argument
- **Why** A boolean argument to timingSafeEqual fails type checking
- **Fix** Convert the value to a string before the timingSafeEqual call

### Change 70

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for timingSafeEqual calls that pass boolean values
- **Why** The timingSafeEqual parameter type rejects a boolean argument
- **Fix** Convert each boolean to a string before calling timingSafeEqual

### Change 71

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 1.

- Look for timingSafeEqual calls that pass object values
- **Why** The timingSafeEqual parameter type rejects an object argument
- **Fix** Serialize each object to a string before calling timingSafeEqual

### Change 72

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.7`. Guide 2.

- Look for Boolean arguments passed to timingSafeEqual
- **Why** timingSafeEqual rejects the boolean argument left at type check
- **Fix** Convert left to a string before calling timingSafeEqual

### Change 73

`validator` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for validator called with a callback as its first argument
- **Why** The route handler is not reached when validator receives only a callback
- **Fix** Pass the target name query as the first argument of validator and the validation callback as the second
