# zod changes

### Change 65

`error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with a required_error option to customize the message for a missing value
- **Why** The required_error message is absent from the issue reported when the value is undefined
- **Fix** Replace required_error with an error function that returns the custom message when the issue input is undefined

### Change 66

`error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with the invalid_type_error option
- **Why** The custom message in invalid_type_error is absent from the issue reported for input of the wrong type
- **Fix** The custom message for input of the wrong type belongs in the error option of the schema

### Change 67

`error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with the errorMap option
- **Why** The message returned by the errorMap option of a schema is absent from the reported issue
- **Fix** The schema takes a function in the error option that returns the message as a string

### Change 68

`error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to safeParse with errorMap in the second argument
- **Why** The message returned by an errorMap passed to safeParse is absent from the reported issue
- **Fix** The second argument of safeParse takes a function in the error option that returns the message as a string

### Change 69

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Number schemas created with an errorMap option in TypeScript
- **Why** The compiler rejects errorMap as an unknown property in the number schema options
- **Fix** The schema option is now named error and its function can return the message as a plain string

### Change 70

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for safeParse calls that pass errorMap in the parse options
- **Why** The issue message no longer comes from the errorMap function passed to safeParse
- **Fix** The parse option is now named error and its function can return the message as a plain string

### Change 71

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with an errorMap option that returns an object with a message
- **Why** A schema created with the errorMap option no longer reports the custom message on a failed parse
- **Fix** The option is now named error and its function can return the message as a plain string

### Change 72

`errors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the errors property on a Zod validation failure object
- **Why** The errors property no longer holds the issue array.
- **Fix** Read the issues property on the same object.

### Change 73

`formErrors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the formErrors property on a validation failure object
- **Why** The formErrors property is absent from the validation failure object.
- **Fix** Replace the formErrors read with a call to z.treeifyError and use the errors property of its result.

### Change 74

`implement` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for implement called with an async callback on a z.function schema that has a promise output schema
- **Why** The function built by implement resolves to untrimmed text because the promise output schema is not applied to the async callback result
- **Fix** Define the async function with implementAsync and declare the input and output schemas in the z.function options object

### Change 75

`int` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().int() schemas that receive integers below MIN_SAFE_INTEGER
- **Why** z.number().int() throws ZodError when parsing an integer below MIN_SAFE_INTEGER
- **Fix** A z.number() schema with a refine check based on Number.isInteger accepts the large negative integer

### Change 76

`int` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().int() schemas that receive integers outside the safe integer range
- **Why** z.number().int() rejects an integer above the safe integer range
- **Fix** Use z.bigint() and supply bigint values for integers outside the safe range

### Change 77

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for safeParse calls on a z.intersection schema whose two sides produce conflicting outputs
- **Why** safeParse on the intersection throws an Error when the two outputs cannot merge
- **Fix** Change the schemas passed to z.intersection so both sides produce compatible outputs

### Change 78

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.intersection schemas whose two sides produce different output for the same input
- **Why** Parsing with z.intersection throws a regular Error when the two results cannot be merged
- **Fix** Give both sides of z.intersection compatible outputs and apply the transform to the merged result

### Change 79

`invalid_type` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive Infinity
- **Why** z.number() now reports an invalid_type issue for Infinity
- **Fix** Add z.literal(Infinity) to the number schema with or where infinite values are expected

### Change 80

`invalid_type_error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Number schemas created with an invalid_type_error option
- **Why** The invalid_type_error option no longer exists in the type of the number schema options
- **Fix** Replace invalid_type_error with an error function that returns the wrong type message when issue.input is defined

### Change 81

`invalid_type_error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with an invalid_type_error param
- **Why** The custom message in invalid_type_error is absent from the issue reported for input of the wrong type
- **Fix** Move the wrong type message into the error param

### Change 82

`ipv6` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for String schemas that validate IPv6 addresses carrying a zone identifier
- **Why** ipv6 rejects an address with a zone identifier that the earlier IPv6 validator accepted
- **Fix** Pass ipv6 the bare address without its zone identifier

### Change 83

`issues` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Handlers that compare the code property of z.discriminatedUnion issues with the dedicated discriminator code
- **Why** The issues from z.discriminatedUnion no longer carry the dedicated discriminator code when the discriminator value matches no option
- **Fix** The handler can match z.discriminatedUnion issues on the general invalid union code in the code property

### Change 84

`issues` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the unionErrors property on entries of issues from a failed z.union parse
- **Why** The unionErrors property on a z.union entry in issues is no longer an array
- **Fix** Code that reads z.union failures from issues needs the errors property of $ZodIssueInvalidUnion

### Change 85

`literal` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.literal called with a symbol value
- **Why** The z.literal call with a symbol argument fails type checking.
- **Fix** Use z.symbol with a refine check for the expected symbol.

### Change 86

`message` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for issue.message used as an assignment target
- **Why** The message property of a ZodIssue is readonly and rejects assignment at compile time
- **Fix** Create a copy of the issue with the new message value

### Change 87

`nonempty` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Types inferred from nonempty that are assigned to a tuple with a required first element
- **Why** The type inferred from nonempty is a plain array and is not assignable to a tuple with a required first element.
- **Fix** Define the schema with z.tuple and a rest argument where the required first element matters in the type.

### Change 88

`nonstrict` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Object schemas that call .nonstrict()
- **Why** Calling nonstrict on an object schema throws a TypeError because the method was removed
- **Fix** The object schema can call strip in place of nonstrict

### Change 89

`onumber` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of onumber.
- **Why** onumber was removed.
- **Fix** An explicitly defined optional number schema

### Change 90

`ostring` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ostring.
- **Why** ostring was removed.
- **Fix** An explicit optional string schema

### Change 91

`parse` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to parse that pass an error map on a schema that already has its own schema-level error
- **Why** The issue message from parse now comes from the schema-level error instead of the error map passed to parse
- **Fix** The caller can leave out the schema-level error on schemas where the error map passed into parse needs to supply the message

### Change 92

`path` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that assigns the path of a ZodIssue to an array typed for strings and numbers
- **Why** Assigning the path of a ZodIssue to an array of strings and numbers fails to compile.
- **Fix** Type the receiving variable as an array of PropertyKey.

### Change 93

`path` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that assigns a new array to the path property of a ZodIssue
- **Why** Assigning to path on a ZodIssue fails to compile because the property is readonly
- **Fix** Build a new object from the issue with the changed path instead of assigning to the existing issue

### Change 94

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by z.preprocess that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by z.preprocess throws a TypeError
- **Fix** Read the target schema from the out property of the ZodPipe returned by z.preprocess

### Change 95

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for An instanceof check against z.ZodEffects on a schema returned by z.preprocess
- **Why** The instanceof check against z.ZodEffects on the z.preprocess result throws a TypeError
- **Fix** The schema returned by z.preprocess is now a ZodPipe, so the instanceof check needs z.ZodPipe

### Change 96

`preprocess` applies to `>=4.0.0 <4.4.2`. Checked through `4.4.1`. Guide 1.

- Look for z.preprocess results annotated with the ZodEffects type
- **Why** The ZodEffects type annotation on a z.preprocess result fails to compile
- **Fix** Annotate the z.preprocess result as a ZodPipe of ZodTransform and the target schema type
