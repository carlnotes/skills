# zod changes

### Change 33

`code` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that matches the separate finite issue code from z.number().finite()
- **Why** The issue code for Infinity no longer matches the separate finite value
- **Fix** Match code against invalid_type for infinite number input

### Change 34

`code` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that matches issue code against the date-specific value for an invalid date
- **Why** The issue code for an invalid date no longer matches the date-specific value
- **Fix** Match the issue code against invalid_type for an invalid date

### Change 35

`create` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for String schemas built with the static z.ZodString.create() method
- **Why** Calling the static create method on ZodString throws a TypeError
- **Fix** Build the string schema with the standalone z.string() factory function

### Change 36

`ctx.path` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for superRefine callbacks that read ctx.path
- **Why** ctx.path is undefined inside a superRefine callback on a nested object field
- **Fix** Report the problem with ctx.addIssue and read the field path from the issues on the safeParse error

### Change 37

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A schema that calls .default() after .transform() with a fallback of the input type
- **Why** The .default() method returns its fallback for undefined input without applying the transform.
- **Fix** Replacing .default() with .prefault() passes the fallback through the transform.

### Change 38

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for default() calls whose argument has the input type of a transformed schema
- **Why** The compiler rejects a default() argument that does not match the output type of the schema.
- **Fix** Pass the input-typed value to prefault().

### Change 39

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Number schemas created with an errorMap option in TypeScript
- **Why** The compiler rejects errorMap as an unknown property in the number schema options
- **Fix** The schema option is now named error and its function can return the message as a plain string

### Change 40

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for safeParse calls that pass errorMap in the parse options
- **Why** The issue message no longer comes from the errorMap function passed to safeParse
- **Fix** The parse option is now named error and its function can return the message as a plain string

### Change 41

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with an errorMap option that returns an object with a message
- **Why** A schema created with the errorMap option no longer reports the custom message on a failed parse
- **Fix** The option is now named error and its function can return the message as a plain string

### Change 42

`errors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the errors property on a Zod validation failure object
- **Why** The errors property no longer holds the issue array.
- **Fix** Read the issues property on the same object.

### Change 43

`formErrors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the formErrors property on a validation failure object
- **Why** The formErrors property is absent from the validation failure object.
- **Fix** Replace the formErrors read with a call to z.treeifyError and use the errors property of its result.

### Change 44

`int` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().int() schemas that receive integers below MIN_SAFE_INTEGER
- **Why** z.number().int() throws ZodError when parsing an integer below MIN_SAFE_INTEGER
- **Fix** A z.number() schema with a refine check based on Number.isInteger accepts the large negative integer

### Change 45

`int` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().int() schemas that receive integers outside the safe integer range
- **Why** z.number().int() rejects an integer above the safe integer range
- **Fix** Use z.bigint() and supply bigint values for integers outside the safe range

### Change 46

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for safeParse calls on a z.intersection schema whose two sides produce conflicting outputs
- **Why** safeParse on the intersection throws an Error when the two outputs cannot merge
- **Fix** Change the schemas passed to z.intersection so both sides produce compatible outputs

### Change 47

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.intersection schemas whose two sides produce different output for the same input
- **Why** Parsing with z.intersection throws a regular Error when the two results cannot be merged
- **Fix** Give both sides of z.intersection compatible outputs and apply the transform to the merged result

### Change 48

`invalid_type` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive Infinity
- **Why** z.number() now reports an invalid_type issue for Infinity
- **Fix** Add z.literal(Infinity) to the number schema with or where infinite values are expected

### Change 49

`invalid_type_error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with an invalid_type_error param
- **Why** The custom message in invalid_type_error is absent from the issue reported for input of the wrong type
- **Fix** Move the wrong type message into the error param

### Change 50

`ipv6` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for String schemas that validate IPv6 addresses carrying a zone identifier
- **Why** ipv6 rejects an address with a zone identifier that the earlier IPv6 validator accepted
- **Fix** Pass ipv6 the bare address without its zone identifier

### Change 51

`literal` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.literal called with a symbol value
- **Why** The z.literal call with a symbol argument fails type checking.
- **Fix** Use z.symbol with a refine check for the expected symbol.

### Change 52

`nonempty` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Types inferred from nonempty that are assigned to a tuple with a required first element
- **Why** The type inferred from nonempty is a plain array and is not assignable to a tuple with a required first element.
- **Fix** Define the schema with z.tuple and a rest argument where the required first element matters in the type.

### Change 53

`nonstrict` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Object schemas that call .nonstrict()
- **Why** Calling nonstrict on an object schema throws a TypeError because the method was removed
- **Fix** The object schema can call strip in place of nonstrict

### Change 54

`onumber` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of onumber.
- **Why** onumber was removed.
- **Fix** An explicitly defined optional number schema

### Change 55

`ostring` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ostring.
- **Why** ostring was removed.
- **Fix** An explicit optional string schema

### Change 56

`parse` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to parse that pass an error map on a schema that already has its own schema-level error
- **Why** The issue message from parse now comes from the schema-level error instead of the error map passed to parse
- **Fix** The caller can leave out the schema-level error on schemas where the error map passed into parse needs to supply the message

### Change 57

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by z.preprocess that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by z.preprocess throws a TypeError
- **Fix** Read the target schema from the out property of the ZodPipe returned by z.preprocess

### Change 58

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for sourceType called on a schema returned by z.preprocess
- **Why** The schema returned by z.preprocess is now a ZodPipe with no sourceType method, so the call throws a TypeError.
- **Fix** Read the out property of the ZodPipe returned by z.preprocess to reach the wrapped schema.

### Change 59

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.record schema with enum keys that leave out some keys
- **Why** The type inferred from z.record with an enum key schema rejects an object with a missing key
- **Fix** Use z.partialRecord when the enum keys are optional

### Change 60

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record calls with a z.enum key schema that parse input with missing enum keys
- **Why** z.record rejects input that omits a key listed in its z.enum key schema
- **Fix** Use z.partialRecord for the schema when enum keys are optional

### Change 61

`refine` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for refine calls that pass a function as the second argument to build the message
- **Why** The refine call reports a default message when its second argument is a function
- **Fix** Give refine an options object whose error function builds the message from the issue input

### Change 62

`refine` applies to `>=4.0.0 <4.3.0`. Checked through `4.2.1`. Guide 1.

- Look for A type predicate passed to refine on a z.unknown schema to narrow its output type
- **Why** refine no longer narrows the schema output type from a type predicate, so the parsed value stays unknown
- **Fix** Declare the schema with z.string so the parsed value has the string type

### Change 63

`required_error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with a required_error param
- **Why** The custom message in required_error is absent from the issue reported for missing input
- **Fix** Move the missing input message into the error param and check for undefined issue.input

### Change 64

`safe` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().safe() schemas that receive floats
- **Why** z.number().safe() throws a ZodError when it parses a float.
- **Fix** Replace safe() with min and max bounds set to Number.MIN_SAFE_INTEGER and Number.MAX_SAFE_INTEGER.
