# zod changes

### Change 129

`refine` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to innerType on a schema returned by refine
- **Why** Calling innerType on a refined string schema throws a TypeError
- **Fix** Remove the innerType call and use the schema returned by refine directly, with its refinement still applied

### Change 130

`refine` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.schema on the schema returned by refine to reach the original schema
- **Why** The _def.schema property on a refined string schema no longer holds a ZodString
- **Fix** Use the refined schema directly, since refinements now live inside the schema itself

### Change 131

`refine` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.effect.type on a schema returned by refine
- **Why** Reading _def.effect.type on a refined string schema throws a TypeError
- **Fix** Read the refinement from the _def.checks array on the refined schema

### Change 132

`refine` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A refine call whose second argument is a function that builds the message from the value
- **Why** The refine type rejects a function in the second argument position
- **Fix** Pass an object with a message property as the second argument of refine

### Change 133

`refine` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to refine that pass a type predicate to narrow the parsed type
- **Why** The parsed value keeps the type of the schema before refine and cannot be assigned to the narrowed type.
- **Fix** Start from a schema that already has the wanted type before calling refine.

### Change 134

`refine` applies to `>=4.0.0 <4.3.0`. Checked through `4.2.1`. Guide 1.

- Look for A type predicate passed to refine on a z.unknown schema to narrow its output type
- **Why** refine no longer narrows the schema output type from a type predicate, so the parsed value stays unknown
- **Fix** Declare the schema with z.string so the parsed value has the string type

### Change 135

`registry` applies to `>=4.3.0 <5.0.0`. Checked through `4.6.7`. Guide 2.

- Look for Code that relies on add throwing for a duplicate id in a z.registry instance
- **Why** A z.registry instance accepts a second schema whose metadata id is already registered
- **Fix** Track the ids in your own code and check for a duplicate before adding a schema to the registry

### Change 136

`required_error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with a required_error param
- **Why** The custom message in required_error is absent from the issue reported for missing input
- **Fix** Move the missing input message into the error param and check for undefined issue.input

### Change 137

`required_error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Number schemas created with a required_error option
- **Why** The required_error option no longer exists in the type of the number schema options
- **Fix** Replace required_error with an error function that returns the missing input message when issue.input is undefined

### Change 138

`safe` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Number schemas that call safe and receive decimal numbers
- **Why** The safe method on a number schema no longer accepts a decimal number.
- **Fix** A number schema without the safe method accepts decimal numbers.

### Change 139

`safe` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().safe() schemas that receive floats
- **Why** z.number().safe() throws a ZodError when it parses a float.
- **Fix** Replace safe() with min and max bounds set to Number.MIN_SAFE_INTEGER and Number.MAX_SAFE_INTEGER.

### Change 140

`safeParse` applies to `>=4.5.0 <5.0.0`. Checked through `4.6.7`. Guide 5.

- Look for Code that reads the stack of the error from a failed safeParse result
- **Why** The error from a failed safeParse no longer holds a captured stack trace
- **Fix** The error thrown by parse still carries call frames, so code that needs them can catch that error

### Change 141

`transform` applies to `>=4.4.0 <5.0.0`. Checked through `4.6.7`. Guide 4.

- Look for Record schemas whose enum key schema has a transform, where later code reads the original key
- **Why** The parsed record no longer has a value under the original key because the key transform now runs
- **Fix** Read the parsed record with the key returned by the transform

### Change 142

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for instanceof checks against ZodEffects on schemas returned by .transform()
- **Why** The instanceof check against ZodEffects on a schema returned by .transform() throws a TypeError
- **Fix** Check schemas returned by .transform() against ZodPipe

### Change 143

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to sourceType on a schema returned by transform
- **Why** Calling sourceType on a transformed string schema throws a TypeError
- **Fix** Keep the source schema in its own variable before calling transform and use that variable in place of sourceType

### Change 144

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.typeName to recognize a schema returned by transform
- **Why** The _def.typeName comparison for the old effects class is false for a schema returned by transform
- **Fix** An instanceof check against ZodPipe recognizes the schema returned by transform

### Change 145

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for ZodEffects imported as a type to annotate a schema returned by transform
- **Why** The ZodEffects type import for a schema returned by transform fails to compile.
- **Fix** Annotate the schema returned by transform with ZodPipe and ZodTransform.

### Change 146

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.schema on the schema returned by transform to reach the input schema
- **Why** The _def.schema property on a transformed string schema no longer holds a ZodString
- **Fix** Read the in property of the schema returned by transform to reach the input schema

### Change 147

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by transform that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by transform throws a TypeError
- **Fix** Read the source schema from the in property of the ZodPipe returned by transform

### Change 148

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of _def.effect.type on the schema returned by transform
- **Why** Reading _def.effect.type on a transformed string schema throws a TypeError
- **Fix** Read _def.type on the schema returned by transform, which reports pipe

### Change 149

`type` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the type property on a too small issue from safeParse
- **Why** The type property of a too small issue no longer names the kind of data that failed
- **Fix** The kind of data is available in the origin property of $ZodIssueTooSmall

### Change 150

`uuid` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for String schemas that call uuid on identifiers with non-standard variant bits
- **Why** The uuid check rejects an identifier with non-standard variant bits.
- **Fix** The z.guid schema accepts an identifier with non-standard variant bits.

### Change 151

`uuid` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.string().uuid() schemas parsing identifiers with nonstandard variant bits
- **Why** z.string().uuid() throws a ZodError when parsing an identifier with nonstandard variant bits.
- **Fix** The schema can be changed to z.guid(), which accepts the UUID layout with nonstandard variant bits.

### Change 152

`z.any` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.object schema that leave out a z.any() field
- **Why** The inferred type now requires the key of a z.any() field
- **Fix** Include the z.any() key in each object typed from the schema

### Change 153

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that uses the z.input type of a z.coerce schema as a specific type
- **Why** The input type of a z.coerce.string() schema is unknown and cannot be assigned to string.
- **Fix** Parse the input with the schema and use the typed output.

### Change 154

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Object schemas with a z.coerce.boolean() field that parse input where the key can be missing
- **Why** Parsing an object without the key of a z.coerce.boolean() field throws a ZodError
- **Fix** A z.coerce.boolean() field with .default() declares the fallback for a missing key

### Change 155

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to z.function followed by args
- **Why** Calling args on the result of z.function throws a TypeError.
- **Fix** Pass the argument schemas in the input option of z.function.

### Change 156

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to z.function that pass a tuple of argument schemas and a return schema as positional arguments
- **Why** The positional argument schema given to z.function is not applied, so the callback receives the untrimmed argument.
- **Fix** Pass one object to z.function with the argument schemas under input and the return schema under output.

### Change 157

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.function() used as a field schema inside z.object()
- **Why** Parsing an object throws an Error when one of its fields is the result of z.function()
- **Fix** Declare the callback field with z.custom() and a check that the value is a function

### Change 158

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.infer applied to the result of z.function()
- **Why** The type inferred from the result of z.function() is unknown, so calling a value of that type does not compile
- **Fix** Infer the callback type from a z.custom() schema that declares the function type

### Change 159

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to z.function with a return schema as the second positional argument
- **Why** The second positional schema given to z.function is ignored, so the wrapped function returns untrimmed text.
- **Fix** Pass the return schema as the output option of z.function.

### Change 160

`z.function` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that expects the invalid_arguments code from a z.function wrapper with positional schemas
- **Why** A wrapper built by z.function with a positional argument schema runs its callback on an invalid argument.
- **Fix** Pass the schemas to z.function through the input and output options and expect the invalid_type issue code for an argument of the wrong type.
