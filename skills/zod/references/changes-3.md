# zod changes

### Change 65

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for sourceType called on a schema returned by z.preprocess
- **Why** The schema returned by z.preprocess is now a ZodPipe with no sourceType method, so the call throws a TypeError.
- **Fix** Read the out property of the ZodPipe returned by z.preprocess to reach the wrapped schema.

### Change 66

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.record schema with enum keys that leave out some keys
- **Why** The type inferred from z.record with an enum key schema rejects an object with a missing key
- **Fix** Use z.partialRecord when the enum keys are optional

### Change 67

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record calls with a z.enum key schema that parse input with missing enum keys
- **Why** z.record rejects input that omits a key listed in its z.enum key schema
- **Fix** Use z.partialRecord for the schema when enum keys are optional

### Change 68

`refine` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for refine calls that pass a function as the second argument to build the message
- **Why** The refine call reports a default message when its second argument is a function
- **Fix** Give refine an options object whose error function builds the message from the issue input

### Change 69

`refine` applies to `>=4.0.0 <4.3.0`. Checked through `4.2.1`. Guide 1.

- Look for A type predicate passed to refine on a z.unknown schema to narrow its output type
- **Why** refine no longer narrows the schema output type from a type predicate, so the parsed value stays unknown
- **Fix** Declare the schema with z.string so the parsed value has the string type

### Change 70

`required_error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with a required_error param
- **Why** The custom message in required_error is absent from the issue reported for missing input
- **Fix** Move the missing input message into the error param and check for undefined issue.input

### Change 71

`safe` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().safe() schemas that receive floats
- **Why** z.number().safe() throws a ZodError when it parses a float.
- **Fix** Replace safe() with min and max bounds set to Number.MIN_SAFE_INTEGER and Number.MAX_SAFE_INTEGER.

### Change 72

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for instanceof checks against ZodEffects on schemas returned by .transform()
- **Why** The instanceof check against ZodEffects on a schema returned by .transform() throws a TypeError
- **Fix** Check schemas returned by .transform() against ZodPipe

### Change 73

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by transform that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by transform throws a TypeError
- **Fix** Read the source schema from the in property of the ZodPipe returned by transform

### Change 74

`type` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the type property on a too small issue from safeParse
- **Why** The type property of a too small issue no longer names the kind of data that failed
- **Fix** The kind of data is available in the origin property of $ZodIssueTooSmall

### Change 75

`uuid` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.string().uuid() schemas parsing identifiers with nonstandard variant bits
- **Why** z.string().uuid() throws a ZodError when parsing an identifier with nonstandard variant bits.
- **Fix** The schema can be changed to z.guid(), which accepts the UUID layout with nonstandard variant bits.

### Change 76

`z.any` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.object schema that leave out a z.any() field
- **Why** The inferred type now requires the key of a z.any() field
- **Fix** Include the z.any() key in each object typed from the schema

### Change 77

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that uses the z.input type of a z.coerce schema as a specific type
- **Why** The input type of a z.coerce.string() schema is unknown and cannot be assigned to string.
- **Fix** Parse the input with the schema and use the typed output.

### Change 78

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to z.function that pass a tuple of argument schemas and a return schema as positional arguments
- **Why** The positional argument schema given to z.function is not applied, so the callback receives the untrimmed argument.
- **Fix** Pass one object to z.function with the argument schemas under input and the return schema under output.

### Change 79

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to z.function with a return schema as the second positional argument
- **Why** The second positional schema given to z.function is ignored, so the wrapped function returns untrimmed text.
- **Fix** Pass the return schema as the output option of z.function.

### Change 80

`z.function` applies to `>=4.0.0 <4.1.0`. Checked through `4.0.17`. Guide 1.

- Look for Calls to parse on the result of z.function
- **Why** The result of z.function has no parse method, so the call throws a TypeError.
- **Fix** Define input and output in z.function and wrap the callback with implement.

### Change 81

`z.map` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.map rejects an object used as a key
- **Why** z.map reports a rejected object key under a wrapping key issue with a different top-level code
- **Fix** The key schema's own code is available from the nested issues list on the wrapping key issue

### Change 82

`z.map` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.map rejects an entry value stored under an object key
- **Why** The top-level issue code for an entry value rejected by z.map under an object key now identifies the map element
- **Fix** Error handling can read the value schema's code from the nested issues of the top-level z.map issue

### Change 83

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive negative infinity
- **Why** z.number() throws a ZodError when it parses negative infinity.
- **Fix** Accept negative infinity explicitly with z.union of z.number() and z.literal.

### Change 84

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive positive infinity
- **Why** z.number() throws a ZodError when it parses positive infinity.
- **Fix** Accept positive infinity explicitly with z.union of z.number() and z.literal.

### Change 85

`z.object` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.object() schemas with fields that chain default() and optional(), where later code checks whether the key exists
- **Why** z.object() parsing now includes the key for a missing optional field that contains a default
- **Fix** An optional() field declared without default() keeps a missing key absent from the z.object() result

### Change 86

`z.record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.record rejects a key
- **Why** z.record reports a rejected key under a dedicated key issue code in place of the code from the key schema
- **Fix** Error handling for z.record can take the key schema code from the nested issues of the key issue

### Change 87

`z.record` applies to `>=4.0.0 <4.4.0`. Checked through `4.3.6`. Guide 1.

- Look for z.record calls that pass only a value schema
- **Why** Parsing an object with a z.record schema built from a single argument throws a TypeError
- **Fix** Give z.record a key schema as the first argument and the value schema as the second argument

### Change 88

`z.unknown` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.object schema that leave out a z.unknown() field
- **Why** The inferred type now requires the key of a z.unknown() field
- **Fix** Include the z.unknown() key in each object typed from the schema
