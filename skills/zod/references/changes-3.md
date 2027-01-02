# zod changes

### Change 65

`_def` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.typeName to identify a schema kind
- **Why** The typeName field under _def no longer identifies a string schema
- **Fix** Read the schema kind from _zod.def.type and update the expected value

### Change 66

`_def` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the element schema of an array from the type field under _def
- **Why** Parsing through the type field under _def of an array schema throws TypeError
- **Fix** Read the element schema from the element field under _zod.def

### Change 67

`base64url` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for base64url() schemas that receive padded strings
- **Why** base64url() throws a ZodError for a padded string.
- **Fix** Supply unpadded strings to z.base64url().

### Change 68

`code` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that matches the separate finite issue code from z.number().finite()
- **Why** The issue code for Infinity no longer matches the separate finite value
- **Fix** Match code against invalid_type for infinite number input

### Change 69

`code` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that matches issue code against the date-specific value for an invalid date
- **Why** The issue code for an invalid date no longer matches the date-specific value
- **Fix** Match the issue code against invalid_type for an invalid date

### Change 70

`create` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for String schemas built with the static z.ZodString.create() method
- **Why** Calling the static create method on ZodString throws a TypeError
- **Fix** Build the string schema with the standalone z.string() factory function

### Change 71

`ctx.path` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for superRefine callbacks that read ctx.path
- **Why** ctx.path is undefined inside a superRefine callback on a nested object field
- **Fix** Report the problem with ctx.addIssue and read the field path from the issues on the safeParse error

### Change 72

`ctx.path` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for superRefine callbacks that read ctx.path in TypeScript code
- **Why** Reading ctx.path in a superRefine callback is a compile error because the property is no longer available on ctx
- **Fix** Remove the ctx.path read from the superRefine callback and build the issue message without it

### Change 73

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas with checks where the .default() value does not satisfy those checks
- **Why** For undefined input, .default() returns its fallback value without applying the schema checks.
- **Fix** A schema declared with .prefault() in place of .default() applies its checks to the fallback value.

### Change 74

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas that call default after transform
- **Why** A missing input makes parse return the default value untransformed.
- **Fix** The fallback value reaches the transform when the schema calls prefault in place of default.

### Change 75

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Object schemas with an empty object passed to .default() whose fields declare their own defaults
- **Why** The object given to .default() is returned for undefined input without the defaults of its nested fields.
- **Fix** Replace the outer .default() with .prefault() so the fallback object is parsed and its field defaults are filled in.

### Change 76

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A schema that calls .default() after .transform() with a fallback of the input type
- **Why** The .default() method returns its fallback for undefined input without applying the transform.
- **Fix** Replacing .default() with .prefault() passes the fallback through the transform.

### Change 77

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for default() calls whose argument has the input type of a transformed schema
- **Why** The compiler rejects a default() argument that does not match the output type of the schema.
- **Fix** Pass the input-typed value to prefault().

### Change 78

`defaultError` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error maps passed to setErrorMap that read ctx.defaultError as the fallback message
- **Why** safeParse throws a TypeError when the global error map reads ctx.defaultError for a rejected input
- **Fix** Remove the ctx parameter from the error map and return undefined to yield to the next error map

### Change 79

`defaultError` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error maps passed to setErrorMap that read ctx.defaultError from a second parameter
- **Why** The compiler rejects an error map with a required ctx parameter when it is passed to setErrorMap
- **Fix** The error map can drop the ctx parameter and return its own message as a plain string

### Change 80

`email` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that reads validation on the issue for a failed email check
- **Why** The validation property of the issue no longer names the failed email check.
- **Fix** Read the format property of the issue.

### Change 81

`email` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that matches the issue code of a failed email check
- **Why** The issue code for a failed email check no longer matches the code used for invalid strings.
- **Fix** Match the invalid format code when handling a failed email check.

### Change 82

`enum` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that matches the issue code of a z.enum mismatch
- **Why** The issue code for a z.enum mismatch no longer matches the dedicated enum code.
- **Fix** Match the invalid value code when handling a z.enum mismatch.

### Change 83

`enum` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads members through Values on a z.enum schema
- **Why** Reading a member through Values on a z.enum schema throws a TypeError.
- **Fix** Read the member through the enum property of the schema.

### Change 84

`error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with a required_error option to customize the message for a missing value
- **Why** The required_error message is absent from the issue reported when the value is undefined
- **Fix** Replace required_error with an error function that returns the custom message when the issue input is undefined

### Change 85

`error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with the invalid_type_error option
- **Why** The custom message in invalid_type_error is absent from the issue reported for input of the wrong type
- **Fix** The custom message for input of the wrong type belongs in the error option of the schema

### Change 86

`error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with the errorMap option
- **Why** The message returned by the errorMap option of a schema is absent from the reported issue
- **Fix** The schema takes a function in the error option that returns the message as a string

### Change 87

`error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to safeParse with errorMap in the second argument
- **Why** The message returned by an errorMap passed to safeParse is absent from the reported issue
- **Fix** The second argument of safeParse takes a function in the error option that returns the message as a string

### Change 88

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Number schemas created with an errorMap option in TypeScript
- **Why** The compiler rejects errorMap as an unknown property in the number schema options
- **Fix** The schema option is now named error and its function can return the message as a plain string

### Change 89

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for safeParse calls that pass errorMap in the parse options
- **Why** The issue message no longer comes from the errorMap function passed to safeParse
- **Fix** The parse option is now named error and its function can return the message as a plain string

### Change 90

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with an errorMap option that returns an object with a message
- **Why** A schema created with the errorMap option no longer reports the custom message on a failed parse
- **Fix** The option is now named error and its function can return the message as a plain string

### Change 91

`errors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the errors property on the error from a failed safeParse
- **Why** Reading the length of errors on the error from a failed safeParse throws a TypeError.
- **Fix** Callers can read the issues property on the error from safeParse in place of errors.

### Change 92

`errors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the errors property on a Zod validation failure object
- **Why** The errors property no longer holds the issue array.
- **Fix** Read the issues property on the same object.

### Change 93

`formErrors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the formErrors property on a validation failure object
- **Why** The formErrors property is absent from the validation failure object.
- **Fix** Replace the formErrors read with a call to z.treeifyError and use the errors property of its result.

### Change 94

`fromJSONSchema` applies to `>=4.3.4 <5.0.0`. Checked through `4.6.7`. Guide 3.

- Look for fromJSONSchema called with a string schema that declares the time format
- **Why** fromJSONSchema returns a schema that accepts malformed text for a string field declared with the time format
- **Fix** The caller can define that field with z.iso.time, which rejects malformed text

### Change 95

`implement` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for implement called with an async callback on a z.function schema that has a promise output schema
- **Why** The function built by implement resolves to untrimmed text because the promise output schema is not applied to the async callback result
- **Fix** Define the async function with implementAsync and declare the input and output schemas in the z.function options object

### Change 96

`int` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().int() schemas that receive integers below MIN_SAFE_INTEGER
- **Why** z.number().int() throws ZodError when parsing an integer below MIN_SAFE_INTEGER
- **Fix** A z.number() schema with a refine check based on Number.isInteger accepts the large negative integer
