# zod changes

### Change 1

`$ZodIssueInvalidStringFormat` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the validation property on a string format issue
- **Why** The validation property of a string format issue no longer names the failed format
- **Fix** The failed format name is in the format property of $ZodIssueInvalidStringFormat

### Change 2

`$ZodIssueInvalidType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads received on an invalid type issue from safeParse
- **Why** The received property of an invalid type issue no longer names the type of the rejected input
- **Fix** With the reportInput parse option enabled, the input property of $ZodIssueInvalidType holds the rejected value and its type can be read there

### Change 3

`$ZodIssueInvalidValue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the options property on issues from z.enum, now typed as $ZodIssueInvalidValue
- **Why** The options property on a z.enum issue is no longer an array
- **Fix** Code that reads the allowed values from a z.enum issue needs the values property of $ZodIssueInvalidValue

### Change 4

`$ZodIssueNotMultipleOf` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads multipleOf on a not multiple of issue
- **Why** The multipleOf property of the issue no longer holds the required divisor
- **Fix** The $ZodIssueNotMultipleOf type exposes the required divisor in its divisor property

### Change 5

`$ZodIssueTooBig` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads type on a too big issue
- **Why** The type property of a too big issue no longer names the kind of data that failed
- **Fix** The origin property of $ZodIssueTooBig holds the kind of data that failed

### Change 6

`Enum` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Member reads through the Enum property of a schema created with z.enum
- **Why** Reading a member through Enum on a ZodEnum schema throws a TypeError
- **Fix** The member read moves to the lowercase enum property of the schema

### Change 7

`Values` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Member reads through the Values property of a schema created with z.enum
- **Why** Reading a member through Values on a ZodEnum schema throws a TypeError
- **Fix** The member read moves to the lowercase enum property of the schema

### Change 8

`ZodBranded` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodBranded.
- **Why** ZodBranded was removed.
- **Fix** Branding applied directly to the inferred type through the unchanged user-facing API

### Change 9

`ZodCustomIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodCustomIssue from zod
- **Why** The ZodCustomIssue type import no longer compiles
- **Fix** Change the annotation to z.core.$ZodIssueCustom

### Change 10

`ZodEffects` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that checks a refined string schema with instanceof z.ZodEffects
- **Why** Checking a refined string schema with instanceof z.ZodEffects throws a TypeError
- **Fix** Check the refined string schema against z.ZodString

### Change 11

`ZodInvalidArgumentsIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidArgumentsIssue from zod
- **Why** The ZodInvalidArgumentsIssue type is no longer exported by zod
- **Fix** Type annotations that used ZodInvalidArgumentsIssue can change to the public z.core.$ZodIssue type

### Change 12

`ZodInvalidDateIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Named type imports of ZodInvalidDateIssue from zod
- **Why** The named type import of ZodInvalidDateIssue from zod no longer compiles
- **Fix** The issue annotation can use core.$ZodIssueInvalidType through the core export of zod

### Change 13

`ZodInvalidEnumValueIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidEnumValueIssue from zod
- **Why** The ZodInvalidEnumValueIssue type import no longer compiles
- **Fix** Change the annotation to z.core.$ZodIssueInvalidValue

### Change 14

`ZodInvalidEnumValueIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Enum error handling that matches the ZodInvalidEnumValueIssue code
- **Why** A failed enum parse no longer reports the ZodInvalidEnumValueIssue code
- **Fix** Match the code declared by z.core.$ZodIssueInvalidValue in enum error handling

### Change 15

`ZodInvalidIntersectionTypesIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidIntersectionTypesIssue from zod
- **Why** The ZodInvalidIntersectionTypesIssue type import no longer compiles
- **Fix** Remove ZodInvalidIntersectionTypesIssue and type shared issue fields with z.core.$ZodIssueBase

### Change 16

`ZodInvalidLiteralIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidLiteralIssue from zod
- **Why** The ZodInvalidLiteralIssue type import no longer compiles
- **Fix** Change the annotation to z.core.$ZodIssueInvalidValue

### Change 17

`ZodInvalidLiteralIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Literal error handling that matches the ZodInvalidLiteralIssue code
- **Why** A failed literal parse no longer reports the ZodInvalidLiteralIssue code
- **Fix** Match the code declared by z.core.$ZodIssueInvalidValue in literal error handling

### Change 18

`ZodInvalidReturnTypeIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Named type imports of ZodInvalidReturnTypeIssue
- **Why** The named type import of ZodInvalidReturnTypeIssue no longer compiles
- **Fix** The annotation can use the element type of the public issues property in place of ZodInvalidReturnTypeIssue

### Change 19

`ZodInvalidStringIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidStringIssue from zod
- **Why** The ZodInvalidStringIssue type import fails to compile because zod has no named export with that name
- **Fix** The issue annotation can use z.core.$ZodIssueInvalidStringFormat

### Change 20

`ZodInvalidTypeIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidTypeIssue from zod
- **Why** The ZodInvalidTypeIssue type import no longer compiles
- **Fix** The issue annotation can use z.core.$ZodIssueInvalidType

### Change 21

`ZodInvalidUnionDiscriminatorIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidUnionDiscriminatorIssue from zod
- **Why** The ZodInvalidUnionDiscriminatorIssue type import no longer compiles
- **Fix** Remove the type import and handle an Error where the discriminated union schema is created

### Change 22

`ZodInvalidUnionIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidUnionIssue from zod
- **Why** The ZodInvalidUnionIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueInvalidUnion

### Change 23

`ZodInvalidUnionIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads unionErrors from a ZodInvalidUnionIssue
- **Why** The unionErrors property of a ZodInvalidUnionIssue is no longer an array
- **Fix** Type the issue as z.core.$ZodIssueInvalidUnion and read its errors property, which holds an array in the new version

### Change 24

`ZodNotFiniteIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodNotFiniteIssue from zod
- **Why** The ZodNotFiniteIssue type import no longer compiles
- **Fix** Replace ZodNotFiniteIssue with the z.core.$ZodIssueBase type for shared issue fields

### Change 25

`ZodNotMultipleOfIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodNotMultipleOfIssue from zod
- **Why** The ZodNotMultipleOfIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueNotMultipleOf

### Change 26

`ZodObject.prototype.deepPartial` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodObject.prototype.deepPartial.
- **Why** ZodObject.prototype.deepPartial was removed.
- **Fix** No direct alternative in Zod 4

### Change 27

`ZodString.prototype.cidr` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodString.prototype.cidr.
- **Why** ZodString.prototype.cidr was removed.
- **Fix** Separate cidrv4 and cidrv6 methods

### Change 28

`ZodString.prototype.ip` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodString.prototype.ip.
- **Why** ZodString.prototype.ip was removed.
- **Fix** Separate .ipv4() and .ipv6() methods

### Change 29

`ZodTooBigIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodTooBigIssue from zod
- **Why** The ZodTooBigIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueTooBig

### Change 30

`ZodTooSmallIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodTooSmallIssue from zod
- **Why** The ZodTooSmallIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueTooSmall

### Change 31

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for ZodType annotations that pass a definition type as the second type argument
- **Why** The definition type in the second ZodType position becomes the schema input type and cannot be assigned to a string
- **Fix** Replace the definition type in the second ZodType position with the schema input type

### Change 32

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.ZodType annotations without generics whose parsed output is assigned to a specific type
- **Why** Parsed output from a z.ZodType annotation without generics has type unknown
- **Fix** Pass the expected output type as the first generic of z.ZodType
