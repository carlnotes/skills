# zod changes

### Change 65

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for instanceof checks against ZodEffects on schemas returned by .transform()
- **Why** The instanceof check against ZodEffects on a schema returned by .transform() throws a TypeError
- **Fix** Check schemas returned by .transform() against ZodPipe

### Change 66

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by transform that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by transform throws a TypeError
- **Fix** Read the source schema from the in property of the ZodPipe returned by transform

### Change 67

`uuid` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.string().uuid() schemas parsing identifiers with nonstandard variant bits
- **Why** z.string().uuid() throws a ZodError when parsing an identifier with nonstandard variant bits.
- **Fix** The schema can be changed to z.guid(), which accepts the UUID layout with nonstandard variant bits.

### Change 68

`z.any` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.object schema that leave out a z.any() field
- **Why** The inferred type now requires the key of a z.any() field
- **Fix** Include the z.any() key in each object typed from the schema

### Change 69

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that uses the z.input type of a z.coerce schema as a specific type
- **Why** The input type of a z.coerce.string() schema is unknown and cannot be assigned to string.
- **Fix** Parse the input with the schema and use the typed output.

### Change 70

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to z.function that pass a tuple of argument schemas and a return schema as positional arguments
- **Why** The positional argument schema given to z.function is not applied, so the callback receives the untrimmed argument.
- **Fix** Pass one object to z.function with the argument schemas under input and the return schema under output.

### Change 71

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to z.function with a return schema as the second positional argument
- **Why** The second positional schema given to z.function is ignored, so the wrapped function returns untrimmed text.
- **Fix** Pass the return schema as the output option of z.function.

### Change 72

`z.function` applies to `>=4.0.0 <4.1.0`. Checked through `4.0.17`. Guide 1.

- Look for Calls to parse on the result of z.function
- **Why** The result of z.function has no parse method, so the call throws a TypeError.
- **Fix** Define input and output in z.function and wrap the callback with implement.

### Change 73

`z.map` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.map rejects an object used as a key
- **Why** z.map reports a rejected object key under a wrapping key issue with a different top-level code
- **Fix** The key schema's own code is available from the nested issues list on the wrapping key issue

### Change 74

`z.map` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.map rejects an entry value stored under an object key
- **Why** The top-level issue code for an entry value rejected by z.map under an object key now identifies the map element
- **Fix** Error handling can read the value schema's code from the nested issues of the top-level z.map issue

### Change 75

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive negative infinity
- **Why** z.number() throws a ZodError when it parses negative infinity.
- **Fix** Accept negative infinity explicitly with z.union of z.number() and z.literal.

### Change 76

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive positive infinity
- **Why** z.number() throws a ZodError when it parses positive infinity.
- **Fix** Accept positive infinity explicitly with z.union of z.number() and z.literal.

### Change 77

`z.object` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.object() schemas with fields that chain default() and optional(), where later code checks whether the key exists
- **Why** z.object() parsing now includes the key for a missing optional field that contains a default
- **Fix** An optional() field declared without default() keeps a missing key absent from the z.object() result

### Change 78

`z.record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.record rejects a key
- **Why** z.record reports a rejected key under a dedicated key issue code in place of the code from the key schema
- **Fix** Error handling for z.record can take the key schema code from the nested issues of the key issue

### Change 79

`z.record` applies to `>=4.0.0 <4.4.0`. Checked through `4.3.6`. Guide 1.

- Look for z.record calls that pass only a value schema
- **Why** Parsing an object with a z.record schema built from a single argument throws a TypeError
- **Fix** Give z.record a key schema as the first argument and the value schema as the second argument

### Change 80

`z.unknown` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.object schema that leave out a z.unknown() field
- **Why** The inferred type now requires the key of a z.unknown() field
- **Fix** Include the z.unknown() key in each object typed from the schema
