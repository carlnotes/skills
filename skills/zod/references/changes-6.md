# zod changes

### Change 161

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling around a z.function wrapper that checks for the dedicated return type issue code
- **Why** An invalid return value from the z.function callback no longer yields an issue with the dedicated return type code
- **Fix** The return schema belongs in the output option of z.function, and error handling can read the code of the underlying schema issue

### Change 162

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to z.function followed by returns
- **Why** Calling returns on the result of z.function throws a TypeError.
- **Fix** Pass the return schema in the output option of z.function.

### Change 163

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling around z.function that expects the dedicated issue code for rejected arguments
- **Why** A z.function wrapper called with a rejected argument no longer reports the dedicated arguments issue code
- **Fix** z.function takes argument schemas through its input option, and the error handler needs to match the issue code from the failed argument schema

### Change 164

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that checks the issue code after a z.function wrapper rejects an argument
- **Why** An argument rejected by a z.function wrapper no longer yields an issue with the dedicated arguments code.
- **Fix** The caller can define the schemas through the input and output options of z.function and have the error handler match the code of the argument issue itself.

### Change 165

`z.function` applies to `>=4.0.0 <4.1.0`. Checked through `4.0.17`. Guide 1.

- Look for Calls to parse on the result of z.function
- **Why** The result of z.function has no parse method, so the call throws a TypeError.
- **Fix** Define input and output in z.function and wrap the callback with implement.

### Change 166

`z.map` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.map rejects an object used as a key
- **Why** z.map reports a rejected object key under a wrapping key issue with a different top-level code
- **Fix** The key schema's own code is available from the nested issues list on the wrapping key issue

### Change 167

`z.map` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that reads the issue code for a rejected z.map value stored under an object key
- **Why** The top-level issue code for a rejected z.map value under an object key is invalid_element.
- **Fix** Read the value schema issue code from the nested issues array of the z.map issue.

### Change 168

`z.map` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.map rejects an entry value stored under an object key
- **Why** The top-level issue code for an entry value rejected by z.map under an object key now identifies the map element
- **Fix** Error handling can read the value schema's code from the nested issues of the top-level z.map issue

### Change 169

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive negative infinity
- **Why** z.number() throws a ZodError when it parses negative infinity.
- **Fix** Accept negative infinity explicitly with z.union of z.number() and z.literal.

### Change 170

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive positive infinity
- **Why** z.number() throws a ZodError when it parses positive infinity.
- **Fix** Accept positive infinity explicitly with z.union of z.number() and z.literal.

### Change 171

`z.object` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.object() schemas with fields that chain default() and optional(), where later code checks whether the key exists
- **Why** z.object() parsing now includes the key for a missing optional field that contains a default
- **Fix** An optional() field declared without default() keeps a missing key absent from the z.object() result

### Change 172

`z.record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record called with only a value schema in TypeScript code
- **Why** The z.record call with a single schema argument fails type checking
- **Fix** Pass a key schema as the first argument of z.record and the value schema as the second

### Change 173

`z.record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.record rejects a key
- **Why** z.record reports a rejected key under a dedicated key issue code in place of the code from the key schema
- **Fix** Error handling for z.record can take the key schema code from the nested issues of the key issue

### Change 174

`z.record` applies to `>=4.0.0 <4.4.0`. Checked through `4.3.6`. Guide 1.

- Look for z.record calls that pass only a value schema
- **Why** Parsing an object with a z.record schema built from a single argument throws a TypeError
- **Fix** Give z.record a key schema as the first argument and the value schema as the second argument

### Change 175

`z.string` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that reads received on an issue from a z.string schema
- **Why** The received property of the issue no longer names the type of the rejected input.
- **Fix** Set reportInput to true in the safeParse options and read the input property of the issue.

### Change 176

`z.undefined` applies to `>=4.4.0 <5.0.0`. Checked through `4.6.7`. Guide 4.

- Look for Object schemas with a z.undefined property that validate input where the key is absent
- **Why** An object schema with a z.undefined property rejects input that omits the key
- **Fix** Include the key in the input with an explicit undefined value

### Change 177

`z.unknown` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.object schema that leave out a z.unknown() field
- **Why** The inferred type now requires the key of a z.unknown() field
- **Fix** Include the z.unknown() key in each object typed from the schema
