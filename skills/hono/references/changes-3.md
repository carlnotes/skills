# hono changes

### Change 65

`validator` applies to `>=3.0.0 <4.0.0`. Checked through `3.12.12`. Guide 2.

- Look for validator called with a callback as its first argument
- **Why** The route handler is not reached when validator receives only a callback
- **Fix** Pass the target name query as the first argument of validator and the validation callback as the second
