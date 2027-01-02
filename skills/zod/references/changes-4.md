# zod changes

### Change 97

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for sourceType called on a schema returned by z.preprocess
- **Why** The schema returned by z.preprocess is now a ZodPipe with no sourceType method, so the call throws a TypeError.
- **Fix** Read the out property of the ZodPipe returned by z.preprocess to reach the wrapped schema.

### Change 98

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.record schema with enum keys that leave out some keys
- **Why** The type inferred from z.record with an enum key schema rejects an object with a missing key
- **Fix** Use z.partialRecord when the enum keys are optional

### Change 99

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record calls with a z.enum key schema that parse input with missing enum keys
- **Why** z.record rejects input that omits a key listed in its z.enum key schema
- **Fix** Use z.partialRecord for the schema when enum keys are optional

### Change 100

`refine` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for refine calls that pass a function as the second argument to build the message
- **Why** The refine call reports a default message when its second argument is a function
- **Fix** Give refine an options object whose error function builds the message from the issue input

### Change 101

`refine` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to innerType on a schema returned by refine
- **Why** Calling innerType on a refined string schema throws a TypeError
- **Fix** Remove the innerType call and use the schema returned by refine directly, with its refinement still applied

### Change 102

`refine` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.schema on the schema returned by refine to reach the original schema
- **Why** The _def.schema property on a refined string schema no longer holds a ZodString
- **Fix** Use the refined schema directly, since refinements now live inside the schema itself

### Change 103

`refine` applies to `>=4.0.0 <4.3.0`. Checked through `4.2.1`. Guide 1.

- Look for A type predicate passed to refine on a z.unknown schema to narrow its output type
- **Why** refine no longer narrows the schema output type from a type predicate, so the parsed value stays unknown
- **Fix** Declare the schema with z.string so the parsed value has the string type

### Change 104

`required_error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with a required_error param
- **Why** The custom message in required_error is absent from the issue reported for missing input
- **Fix** Move the missing input message into the error param and check for undefined issue.input

### Change 105

`required_error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Number schemas created with a required_error option
- **Why** The required_error option no longer exists in the type of the number schema options
- **Fix** Replace required_error with an error function that returns the missing input message when issue.input is undefined

### Change 106

`safe` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().safe() schemas that receive floats
- **Why** z.number().safe() throws a ZodError when it parses a float.
- **Fix** Replace safe() with min and max bounds set to Number.MIN_SAFE_INTEGER and Number.MAX_SAFE_INTEGER.

### Change 107

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for instanceof checks against ZodEffects on schemas returned by .transform()
- **Why** The instanceof check against ZodEffects on a schema returned by .transform() throws a TypeError
- **Fix** Check schemas returned by .transform() against ZodPipe

### Change 108

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to sourceType on a schema returned by transform
- **Why** Calling sourceType on a transformed string schema throws a TypeError
- **Fix** Keep the source schema in its own variable before calling transform and use that variable in place of sourceType

### Change 109

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for ZodEffects imported as a type to annotate a schema returned by transform
- **Why** The ZodEffects type import for a schema returned by transform fails to compile.
- **Fix** Annotate the schema returned by transform with ZodPipe and ZodTransform.

### Change 110

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.schema on the schema returned by transform to reach the input schema
- **Why** The _def.schema property on a transformed string schema no longer holds a ZodString
- **Fix** Read the in property of the schema returned by transform to reach the input schema

### Change 111

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by transform that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by transform throws a TypeError
- **Fix** Read the source schema from the in property of the ZodPipe returned by transform

### Change 112

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of _def.effect.type on the schema returned by transform
- **Why** Reading _def.effect.type on a transformed string schema throws a TypeError
- **Fix** Read _def.type on the schema returned by transform, which reports pipe

### Change 113

`type` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the type property on a too small issue from safeParse
- **Why** The type property of a too small issue no longer names the kind of data that failed
- **Fix** The kind of data is available in the origin property of $ZodIssueTooSmall

### Change 114

`uuid` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.string().uuid() schemas parsing identifiers with nonstandard variant bits
- **Why** z.string().uuid() throws a ZodError when parsing an identifier with nonstandard variant bits.
- **Fix** The schema can be changed to z.guid(), which accepts the UUID layout with nonstandard variant bits.

### Change 115

`z.any` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.object schema that leave out a z.any() field
- **Why** The inferred type now requires the key of a z.any() field
- **Fix** Include the z.any() key in each object typed from the schema

### Change 116

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that uses the z.input type of a z.coerce schema as a specific type
- **Why** The input type of a z.coerce.string() schema is unknown and cannot be assigned to string.
- **Fix** Parse the input with the schema and use the typed output.

### Change 117

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Object schemas with a z.coerce.boolean() field that parse input where the key can be missing
- **Why** Parsing an object without the key of a z.coerce.boolean() field throws a ZodError
- **Fix** A z.coerce.boolean() field with .default() declares the fallback for a missing key

### Change 118

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to z.function that pass a tuple of argument schemas and a return schema as positional arguments
- **Why** The positional argument schema given to z.function is not applied, so the callback receives the untrimmed argument.
- **Fix** Pass one object to z.function with the argument schemas under input and the return schema under output.

### Change 119

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to z.function with a return schema as the second positional argument
- **Why** The second positional schema given to z.function is ignored, so the wrapped function returns untrimmed text.
- **Fix** Pass the return schema as the output option of z.function.

### Change 120

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that expects the invalid_arguments code from a z.function wrapper with positional schemas
- **Why** A wrapper built by z.function with a positional argument schema runs its callback on an invalid argument.
- **Fix** Pass the schemas to z.function through the input and output options and expect the invalid_type issue code for an argument of the wrong type.

### Change 121

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling around a z.function wrapper that checks for the dedicated return type issue code
- **Why** An invalid return value from the z.function callback no longer yields an issue with the dedicated return type code
- **Fix** The return schema belongs in the output option of z.function, and error handling can read the code of the underlying schema issue

### Change 122

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling around z.function that expects the dedicated issue code for rejected arguments
- **Why** A z.function wrapper called with a rejected argument no longer reports the dedicated arguments issue code
- **Fix** z.function takes argument schemas through its input option, and the error handler needs to match the issue code from the failed argument schema

### Change 123

`z.function` applies to `>=4.0.0 <4.1.0`. Checked through `4.0.17`. Guide 1.

- Look for Calls to parse on the result of z.function
- **Why** The result of z.function has no parse method, so the call throws a TypeError.
- **Fix** Define input and output in z.function and wrap the callback with implement.

### Change 124

`z.map` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.map rejects an object used as a key
- **Why** z.map reports a rejected object key under a wrapping key issue with a different top-level code
- **Fix** The key schema's own code is available from the nested issues list on the wrapping key issue

### Change 125

`z.map` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that reads the issue code for a rejected z.map value stored under an object key
- **Why** The top-level issue code for a rejected z.map value under an object key is invalid_element.
- **Fix** Read the value schema issue code from the nested issues array of the z.map issue.

### Change 126

`z.map` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.map rejects an entry value stored under an object key
- **Why** The top-level issue code for an entry value rejected by z.map under an object key now identifies the map element
- **Fix** Error handling can read the value schema's code from the nested issues of the top-level z.map issue

### Change 127

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive negative infinity
- **Why** z.number() throws a ZodError when it parses negative infinity.
- **Fix** Accept negative infinity explicitly with z.union of z.number() and z.literal.

### Change 128

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive positive infinity
- **Why** z.number() throws a ZodError when it parses positive infinity.
- **Fix** Accept positive infinity explicitly with z.union of z.number() and z.literal.
