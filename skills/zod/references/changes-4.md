# zod changes

### Change 97

`int` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().int() schemas that receive integers outside the safe integer range
- **Why** z.number().int() rejects an integer above the safe integer range
- **Fix** Use z.bigint() and supply bigint values for integers outside the safe range

### Change 98

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for safeParse calls on a z.intersection schema whose two sides produce conflicting outputs
- **Why** safeParse on the intersection throws an Error when the two outputs cannot merge
- **Fix** Change the schemas passed to z.intersection so both sides produce compatible outputs

### Change 99

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.intersection schemas whose two sides produce different output for the same input
- **Why** Parsing with z.intersection throws a regular Error when the two results cannot be merged
- **Fix** Give both sides of z.intersection compatible outputs and apply the transform to the merged result

### Change 100

`invalid_type` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive Infinity
- **Why** z.number() now reports an invalid_type issue for Infinity
- **Fix** Add z.literal(Infinity) to the number schema with or where infinite values are expected

### Change 101

`invalid_type_error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Number schemas created with an invalid_type_error option
- **Why** The invalid_type_error option no longer exists in the type of the number schema options
- **Fix** Replace invalid_type_error with an error function that returns the wrong type message when issue.input is defined

### Change 102

`invalid_type_error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with an invalid_type_error param
- **Why** The custom message in invalid_type_error is absent from the issue reported for input of the wrong type
- **Fix** Move the wrong type message into the error param

### Change 103

`ipv6` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for String schemas that validate IPv6 addresses carrying a zone identifier
- **Why** ipv6 rejects an address with a zone identifier that the earlier IPv6 validator accepted
- **Fix** Pass ipv6 the bare address without its zone identifier

### Change 104

`issues` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Handlers that compare the code property of z.discriminatedUnion issues with the dedicated discriminator code
- **Why** The issues from z.discriminatedUnion no longer carry the dedicated discriminator code when the discriminator value matches no option
- **Fix** The handler can match z.discriminatedUnion issues on the general invalid union code in the code property

### Change 105

`issues` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the unionErrors property on entries of issues from a failed z.union parse
- **Why** The unionErrors property on a z.union entry in issues is no longer an array
- **Fix** Code that reads z.union failures from issues needs the errors property of $ZodIssueInvalidUnion

### Change 106

`literal` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that matches the issue code of a z.literal mismatch
- **Why** The issue code for a z.literal mismatch no longer matches the dedicated literal code.
- **Fix** Match the invalid value code when handling a z.literal mismatch.

### Change 107

`literal` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.literal called with a symbol value
- **Why** The z.literal call with a symbol argument fails type checking.
- **Fix** Use z.symbol with a refine check for the expected symbol.

### Change 108

`message` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for issue.message used as an assignment target
- **Why** The message property of a ZodIssue is readonly and rejects assignment at compile time
- **Fix** Create a copy of the issue with the new message value

### Change 109

`nonempty` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Types inferred from nonempty that are assigned to a tuple with a required first element
- **Why** The type inferred from nonempty is a plain array and is not assignable to a tuple with a required first element.
- **Fix** Define the schema with z.tuple and a rest argument where the required first element matters in the type.

### Change 110

`nonstrict` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Object schemas that call nonstrict
- **Why** Calling nonstrict on an object schema throws a TypeError.
- **Fix** Use z.looseObject to keep unknown keys.

### Change 111

`nonstrict` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Object schemas that call .nonstrict()
- **Why** Calling nonstrict on an object schema throws a TypeError because the method was removed
- **Fix** The object schema can call strip in place of nonstrict

### Change 112

`onumber` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of onumber.
- **Why** onumber was removed.
- **Fix** An explicitly defined optional number schema

### Change 113

`optional` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Object schemas with a field that chains default and then optional
- **Why** The parsed object now contains the default value for an optional field whose key is missing from the input.
- **Fix** A field declared with optional and no default stays absent from the parsed object when its key is missing.

### Change 114

`ostring` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ostring.
- **Why** ostring was removed.
- **Fix** An explicit optional string schema

### Change 115

`parse` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to parse that pass an error map on a schema that already has its own schema-level error
- **Why** The issue message from parse now comes from the schema-level error instead of the error map passed to parse
- **Fix** The caller can leave out the schema-level error on schemas where the error map passed into parse needs to supply the message

### Change 116

`path` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that assigns the path of a ZodIssue to an array typed for strings and numbers
- **Why** Assigning the path of a ZodIssue to an array of strings and numbers fails to compile.
- **Fix** Type the receiving variable as an array of PropertyKey.

### Change 117

`path` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that assigns a new array to the path property of a ZodIssue
- **Why** Assigning to path on a ZodIssue fails to compile because the property is readonly
- **Fix** Build a new object from the issue with the changed path instead of assigning to the existing issue

### Change 118

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by z.preprocess that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by z.preprocess throws a TypeError
- **Fix** Read the target schema from the out property of the ZodPipe returned by z.preprocess

### Change 119

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.typeName on a z.preprocess result to identify the schema kind
- **Why** The _def.typeName property no longer identifies the kind of schema returned by z.preprocess.
- **Fix** The schema kind can be read from _def.type on the ZodPipe instance that z.preprocess returns.

### Change 120

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for An instanceof check against z.ZodEffects on a schema returned by z.preprocess
- **Why** The instanceof check against z.ZodEffects on the z.preprocess result throws a TypeError
- **Fix** The schema returned by z.preprocess is now a ZodPipe, so the instanceof check needs z.ZodPipe

### Change 121

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.schema on the schema returned by z.preprocess
- **Why** The _def.schema property on a z.preprocess result no longer holds the inner string schema.
- **Fix** Read the inner schema from _def.out on the ZodPipe returned by z.preprocess.

### Change 122

`preprocess` applies to `>=4.0.0 <4.4.2`. Checked through `4.4.1`. Guide 1.

- Look for z.preprocess results annotated with the ZodEffects type
- **Why** The ZodEffects type annotation on a z.preprocess result fails to compile
- **Fix** Annotate the z.preprocess result as a ZodPipe of ZodTransform and the target schema type

### Change 123

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.effect.type on the schema returned by z.preprocess
- **Why** Reading _def.effect.type on a z.preprocess result throws a TypeError.
- **Fix** Read the type of the input side through _def.in on the ZodPipe, where a preprocess step is reported as a transform.

### Change 124

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for sourceType called on a schema returned by z.preprocess
- **Why** The schema returned by z.preprocess is now a ZodPipe with no sourceType method, so the call throws a TypeError.
- **Fix** Read the out property of the ZodPipe returned by z.preprocess to reach the wrapped schema.

### Change 125

`process` applies to `>=4.6.0 <5.0.0`. Checked through `4.6.7`. Guide 6.

- Look for Uses of process.
- **Why** process was removed.
- **Fix** The renamed JSON Schema process helper; the release notes do not state its new name

### Change 126

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.record schema with enum keys that leave out some keys
- **Why** The type inferred from z.record with an enum key schema rejects an object with a missing key
- **Fix** Use z.partialRecord when the enum keys are optional

### Change 127

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record calls with a z.enum key schema that parse input with missing enum keys
- **Why** z.record rejects input that omits a key listed in its z.enum key schema
- **Fix** Use z.partialRecord for the schema when enum keys are optional

### Change 128

`refine` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for refine calls that pass a function as the second argument to build the message
- **Why** The refine call reports a default message when its second argument is a function
- **Fix** Give refine an options object whose error function builds the message from the issue input
