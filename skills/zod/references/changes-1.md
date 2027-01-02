# zod changes

### Change 1

`$ZodIssueInvalidStringFormat` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the validation property on a string format issue
- **Why** The validation property of a string format issue no longer names the failed format
- **Fix** The failed format name is in the format property of $ZodIssueInvalidStringFormat

### Change 2

`$ZodIssueInvalidStringFormat` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidStringIssue
- **Why** The ZodInvalidStringIssue type import no longer compiles
- **Fix** The issue annotation can use z.core.$ZodIssueInvalidStringFormat

### Change 3

`$ZodIssueInvalidType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidTypeIssue
- **Why** The ZodInvalidTypeIssue type import no longer compiles
- **Fix** The issue annotation can use z.core.$ZodIssueInvalidType

### Change 4

`$ZodIssueInvalidType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads received on an invalid type issue from safeParse
- **Why** The received property of an invalid type issue no longer names the type of the rejected input
- **Fix** With the reportInput parse option enabled, the input property of $ZodIssueInvalidType holds the rejected value and its type can be read there

### Change 5

`$ZodIssueInvalidValue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the expected property from the issue of a failed z.literal parse
- **Why** The expected property on a failed z.literal issue no longer holds the schema literal
- **Fix** The literal is available in the values array of the $ZodIssueInvalidValue issue

### Change 6

`$ZodIssueInvalidValue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the options property on issues from z.enum, now typed as $ZodIssueInvalidValue
- **Why** The options property on a z.enum issue is no longer an array
- **Fix** Code that reads the allowed values from a z.enum issue needs the values property of $ZodIssueInvalidValue

### Change 7

`$ZodIssueNotMultipleOf` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads multipleOf on a not multiple of issue
- **Why** The multipleOf property of the issue no longer holds the required divisor
- **Fix** The $ZodIssueNotMultipleOf type exposes the required divisor in its divisor property

### Change 8

`$ZodIssueNotMultipleOf` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodNotMultipleOfIssue
- **Why** The ZodNotMultipleOfIssue type import no longer compiles
- **Fix** The issue annotation can use z.core.$ZodIssueNotMultipleOf

### Change 9

`$ZodIssueTooBig` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodTooBigIssue
- **Why** The ZodTooBigIssue type import no longer compiles
- **Fix** The issue annotation can use z.core.$ZodIssueTooBig

### Change 10

`$ZodIssueTooBig` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads type on a too big issue
- **Why** The type property of a too big issue no longer names the kind of data that failed
- **Fix** The origin property of $ZodIssueTooBig holds the kind of data that failed

### Change 11

`$ZodIssueTooSmall` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodTooSmallIssue
- **Why** The ZodTooSmallIssue type import no longer compiles
- **Fix** The issue annotation can use z.core.$ZodIssueTooSmall

### Change 12

`$ZodIssueUnrecognizedKeys` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodUnrecognizedKeysIssue
- **Why** The ZodUnrecognizedKeysIssue type import no longer compiles
- **Fix** The issue annotation can use z.core.$ZodIssueUnrecognizedKeys

### Change 13

`Enum` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Member reads through the Enum property of a schema created with z.enum
- **Why** Reading a member through Enum on a ZodEnum schema throws a TypeError
- **Fix** The member read moves to the lowercase enum property of the schema

### Change 14

`Error` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.intersection schemas whose two results cannot be merged, parsed with safeParse
- **Why** safeParse on a z.intersection with unmergeable results throws a regular Error
- **Fix** Catch the regular Error around safeParse where the results of z.intersection may not merge

### Change 15

`Values` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Member reads through the Values property of a schema created with z.enum
- **Why** Reading a member through Values on a ZodEnum schema throws a TypeError
- **Fix** The member read moves to the lowercase enum property of the schema

### Change 16

`ZodBranded` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodBranded.
- **Why** ZodBranded was removed.
- **Fix** Branding applied directly to the inferred type through the unchanged user-facing API

### Change 17

`ZodCustomIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodCustomIssue from zod
- **Why** The ZodCustomIssue type import no longer compiles
- **Fix** Change the annotation to z.core.$ZodIssueCustom

### Change 18

`ZodEffects` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that checks a refined string schema with instanceof z.ZodEffects
- **Why** Checking a refined string schema with instanceof z.ZodEffects throws a TypeError
- **Fix** Check the refined string schema against z.ZodString

### Change 19

`ZodEffects` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Checks that compare _def.typeName with ZodEffects on a refined string schema
- **Why** The _def.typeName comparison with ZodEffects is false for a refined string schema
- **Fix** Check the refined string schema with instanceof z.ZodString

### Change 20

`ZodEffects` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodEffects used to annotate refined schemas
- **Why** The ZodEffects type import fails to compile because zod no longer exports that name
- **Fix** The refined string schema can be annotated as ZodString, since the refinement now lives inside the schema

### Change 21

`ZodInvalidArgumentsIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidArgumentsIssue from zod
- **Why** The ZodInvalidArgumentsIssue type is no longer exported by zod
- **Fix** Type annotations that used ZodInvalidArgumentsIssue can change to the public z.core.$ZodIssue type

### Change 22

`ZodInvalidDateIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Named type imports of ZodInvalidDateIssue from zod
- **Why** The named type import of ZodInvalidDateIssue from zod no longer compiles
- **Fix** The issue annotation can use core.$ZodIssueInvalidType through the core export of zod

### Change 23

`ZodInvalidDateIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidDateIssue from zod
- **Why** The ZodInvalidDateIssue type import fails to compile because zod no longer exports that name.
- **Fix** Type the issue as z.core.$ZodIssueInvalidType.

### Change 24

`ZodInvalidEnumValueIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidEnumValueIssue from zod
- **Why** The ZodInvalidEnumValueIssue type import no longer compiles
- **Fix** Change the annotation to z.core.$ZodIssueInvalidValue

### Change 25

`ZodInvalidEnumValueIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Enum error handling that matches the ZodInvalidEnumValueIssue code
- **Why** A failed enum parse no longer reports the ZodInvalidEnumValueIssue code
- **Fix** Match the code declared by z.core.$ZodIssueInvalidValue in enum error handling

### Change 26

`ZodInvalidIntersectionTypesIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidIntersectionTypesIssue from zod
- **Why** The ZodInvalidIntersectionTypesIssue type import no longer compiles
- **Fix** Remove ZodInvalidIntersectionTypesIssue and type shared issue fields with z.core.$ZodIssueBase

### Change 27

`ZodInvalidLiteralIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidLiteralIssue from zod
- **Why** The ZodInvalidLiteralIssue type import no longer compiles
- **Fix** Change the annotation to z.core.$ZodIssueInvalidValue

### Change 28

`ZodInvalidLiteralIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Literal error handling that matches the ZodInvalidLiteralIssue code
- **Why** A failed literal parse no longer reports the ZodInvalidLiteralIssue code
- **Fix** Match the code declared by z.core.$ZodIssueInvalidValue in literal error handling

### Change 29

`ZodInvalidLiteralIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the expected property on an issue typed as ZodInvalidLiteralIssue
- **Why** The expected property read through ZodInvalidLiteralIssue no longer holds the literal after a failed literal parse
- **Fix** Type the issue as z.core.$ZodIssueInvalidValue and read the allowed literal from its values array

### Change 30

`ZodInvalidReturnTypeIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Named type imports of ZodInvalidReturnTypeIssue
- **Why** The named type import of ZodInvalidReturnTypeIssue no longer compiles
- **Fix** The annotation can use the element type of the public issues property in place of ZodInvalidReturnTypeIssue

### Change 31

`ZodInvalidStringIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidStringIssue from zod
- **Why** The ZodInvalidStringIssue type import fails to compile because zod no longer exports that name.
- **Fix** Type the issue as z.core.$ZodIssueInvalidStringFormat.

### Change 32

`ZodInvalidStringIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Issues typed as ZodInvalidStringIssue whose code property is compared with the old string format code
- **Why** The code property of an issue typed as ZodInvalidStringIssue no longer matches the old string format code
- **Fix** Type the issue as z.core.$ZodIssueInvalidStringFormat and compare its code property with the new string format code
