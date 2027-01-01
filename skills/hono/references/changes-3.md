# hono changes

### Change 65

`serveStatic` applies to `>=4.0.0 <4.12.22`. Checked through `4.12.21`. Guide 2.

- Look for serveStatic from hono/cloudflare-workers called with options that omit manifest
- **Why** The options object passed to serveStatic lacks the required manifest property
- **Fix** Add the manifest property to the options passed to serveStatic

### Change 66

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 2.

- Look for timingSafeEqual calls that receive a boolean argument
- **Why** A boolean argument to timingSafeEqual fails type checking
- **Fix** Convert the value to a string before the timingSafeEqual call

### Change 67

`timingSafeEqual` applies to `>=5.0.0 <6.0.0`. Checked through `5.0.8`. Guide 1.

- Look for Calls to timingSafeEqual that pass an object
- **Why** timingSafeEqual rejects an object argument at type check
- **Fix** Convert each object to a string before it reaches timingSafeEqual

### Change 68

`validator` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for validator called with a callback as its first argument
- **Why** The route handler is not reached when validator receives only a callback
- **Fix** Pass the target name query as the first argument of validator and the validation callback as the second
