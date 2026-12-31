# zod changes

### Change 33

`ZodInvalidUnionDiscriminatorIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidUnionDiscriminatorIssue from zod
- **Why** The ZodInvalidUnionDiscriminatorIssue type import no longer compiles
- **Fix** Remove the type import and handle an Error where the discriminated union schema is created

### Change 34

`ZodInvalidUnionIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidUnionIssue from zod
- **Why** The ZodInvalidUnionIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueInvalidUnion

### Change 35

`ZodInvalidUnionIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads unionErrors from a ZodInvalidUnionIssue
- **Why** The unionErrors property of a ZodInvalidUnionIssue is no longer an array
- **Fix** Type the issue as z.core.$ZodIssueInvalidUnion and read its errors property, which holds an array in the new version

### Change 36

`ZodNotFiniteIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodNotFiniteIssue from zod
- **Why** The ZodNotFiniteIssue type import no longer compiles
- **Fix** Replace ZodNotFiniteIssue with the z.core.$ZodIssueBase type for shared issue fields

### Change 37

`ZodNotMultipleOfIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodNotMultipleOfIssue from zod
- **Why** The ZodNotMultipleOfIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueNotMultipleOf

### Change 38

`ZodObject.prototype.deepPartial` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodObject.prototype.deepPartial.
- **Why** ZodObject.prototype.deepPartial was removed.
- **Fix** No direct alternative in Zod 4

### Change 39

`ZodString.prototype.cidr` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodString.prototype.cidr.
- **Why** ZodString.prototype.cidr was removed.
- **Fix** Separate cidrv4 and cidrv6 methods

### Change 40

`ZodString.prototype.ip` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodString.prototype.ip.
- **Why** ZodString.prototype.ip was removed.
- **Fix** Separate .ipv4() and .ipv6() methods

### Change 41

`ZodTooBigIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodTooBigIssue from zod
- **Why** The ZodTooBigIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueTooBig

### Change 42

`ZodTooSmallIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodTooSmallIssue from zod
- **Why** The ZodTooSmallIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueTooSmall

### Change 43

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for ZodType annotations that pass a definition type as the second type argument
- **Why** The definition type in the second ZodType position becomes the schema input type and cannot be assigned to a string
- **Fix** Replace the definition type in the second ZodType position with the schema input type

### Change 44

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.ZodType annotations without generics whose parsed output is assigned to a specific type
- **Why** Parsed output from a z.ZodType annotation without generics has type unknown
- **Fix** Pass the expected output type as the first generic of z.ZodType

### Change 45

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for ZodType annotations that give only the Output generic while the code reads the schema input type
- **Why** The Input generic of ZodType defaults to unknown when only Output is given
- **Fix** Give ZodType an explicit Input generic as its second argument

### Change 46

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.ZodType annotations that list Output, Def and Input as three generics
- **Why** The z.ZodType annotation fails to compile when the input type is the third generic
- **Fix** Remove the Def generic and give the input type as the second generic of z.ZodType

### Change 47

`ZodTypeDef` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodTypeDef used as the second generic of ZodType
- **Why** The ZodTypeDef type import no longer compiles
- **Fix** Remove the ZodTypeDef import and drop the Def generic from ZodType annotations

### Change 48

`ZodUnrecognizedKeysIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodUnrecognizedKeysIssue from zod
- **Why** The ZodUnrecognizedKeysIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueUnrecognizedKeys

### Change 49

`_def` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Object schema code that calls _def.shape as a function
- **Why** Calling shape on the _def of an object schema throws TypeError
- **Fix** Object schema fields are read from the shape property under _zod.def without a function call

### Change 50

`_def` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.typeName to identify a schema kind
- **Why** The typeName field under _def no longer identifies a string schema
- **Fix** Read the schema kind from _zod.def.type and update the expected value

### Change 51

`base64url` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for base64url() schemas that receive padded strings
- **Why** base64url() throws a ZodError for a padded string.
- **Fix** Supply unpadded strings to z.base64url().

### Change 52

`code` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that matches the separate finite issue code from z.number().finite()
- **Why** The issue code for Infinity no longer matches the separate finite value
- **Fix** Match code against invalid_type for infinite number input

### Change 53

`code` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Error handling that matches issue code against the date-specific value for an invalid date
- **Why** The issue code for an invalid date no longer matches the date-specific value
- **Fix** Match the issue code against invalid_type for an invalid date

### Change 54

`create` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for String schemas built with the static z.ZodString.create() method
- **Why** Calling the static create method on ZodString throws a TypeError
- **Fix** Build the string schema with the standalone z.string() factory function

### Change 55

`ctx.path` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for superRefine callbacks that read ctx.path
- **Why** ctx.path is undefined inside a superRefine callback on a nested object field
- **Fix** Report the problem with ctx.addIssue and read the field path from the issues on the safeParse error

### Change 56

`ctx.path` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for superRefine callbacks that read ctx.path in TypeScript code
- **Why** Reading ctx.path in a superRefine callback is a compile error because the property is no longer available on ctx
- **Fix** Remove the ctx.path read from the superRefine callback and build the issue message without it

### Change 57

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A schema that calls .default() after .transform() with a fallback of the input type
- **Why** The .default() method returns its fallback for undefined input without applying the transform.
- **Fix** Replacing .default() with .prefault() passes the fallback through the transform.

### Change 58

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for default() calls whose argument has the input type of a transformed schema
- **Why** The compiler rejects a default() argument that does not match the output type of the schema.
- **Fix** Pass the input-typed value to prefault().

### Change 59

`error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with the invalid_type_error option
- **Why** The custom message in invalid_type_error is absent from the issue reported for input of the wrong type
- **Fix** The custom message for input of the wrong type belongs in the error option of the schema

### Change 60

`error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with the errorMap option
- **Why** The message returned by the errorMap option of a schema is absent from the reported issue
- **Fix** The schema takes a function in the error option that returns the message as a string

### Change 61

`error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Calls to safeParse with errorMap in the second argument
- **Why** The message returned by an errorMap passed to safeParse is absent from the reported issue
- **Fix** The second argument of safeParse takes a function in the error option that returns the message as a string

### Change 62

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Number schemas created with an errorMap option in TypeScript
- **Why** The compiler rejects errorMap as an unknown property in the number schema options
- **Fix** The schema option is now named error and its function can return the message as a plain string

### Change 63

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for safeParse calls that pass errorMap in the parse options
- **Why** The issue message no longer comes from the errorMap function passed to safeParse
- **Fix** The parse option is now named error and its function can return the message as a plain string

### Change 64

`errorMap` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas created with an errorMap option that returns an object with a message
- **Why** A schema created with the errorMap option no longer reports the custom message on a failed parse
- **Fix** The option is now named error and its function can return the message as a plain string
