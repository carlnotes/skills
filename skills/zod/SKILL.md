---
name: zod
description: Lists tested changes in the npm package zod, versions 4.0.0 to 4.6.7, with fixes. Use when writing, reviewing or upgrading code that imports zod.
---

# zod

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/2c93183d-546d-4e1c-976b-4d455e9abb85)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 37 of 98 listed changes. See the [official guide](https://zod.dev/v4/changelog) (Guide 1) for details.

## Changes

- [`ZodEffects`](#change-1) · `>=4.0.0 <5.0.0`
- [`ZodEffects`](#change-2) · `>=4.0.0 <5.0.0`
- [`ZodEffects`](#change-3) · `>=4.0.0 <5.0.0`
- [`ZodEffects`](#change-4) · `>=4.0.0 <5.0.0`
- [`ZodString.prototype.cidr`](#change-5) · `>=4.0.0 <5.0.0`
- [`ZodString.prototype.ip`](#change-6) · `>=4.0.0 <5.0.0`
- [`ZodType`](#change-7) · `>=4.0.0 <5.0.0`
- [`ZodType`](#change-8) · `>=4.0.0 <5.0.0`
- [`ZodType`](#change-9) · `>=4.0.0 <5.0.0`
- [`ZodType`](#change-10) · `>=4.0.0 <5.0.0`
- [`ZodType`](#change-11) · `>=4.0.0 <5.0.0`
- [`ZodTypeDef`](#change-12) · `>=4.0.0 <5.0.0`
- [`_def`](#change-13) · `>=4.0.0 <5.0.0`
- [`base64url`](#change-14) · `>=4.0.0 <5.0.0`
- [`default`](#change-15) · `>=4.0.0 <5.0.0`
- [`default`](#change-16) · `>=4.0.0 <5.0.0`
- [`default`](#change-17) · `>=4.0.0 <5.0.0`
- [`default`](#change-18) · `>=4.0.0 <5.0.0`
- [`errors`](#change-19) · `>=4.0.0 <5.0.0`
- [`formErrors`](#change-20) · `>=4.0.0 <5.0.0`
- [`int`](#change-21) · `>=4.0.0 <5.0.0`
- [`intersection`](#change-22) · `>=4.0.0 <5.0.0`
- [`intersection`](#change-23) · `>=4.0.0 <5.0.0`
- [`preprocess`](#change-24) · `>=4.0.0 <5.0.0`
- [`preprocess`](#change-25) · `>=4.0.0 <5.0.0`
- [`record`](#change-26) · `>=4.0.0 <5.0.0`
- [`record`](#change-27) · `>=4.0.0 <5.0.0`
- [`record`](#change-28) · `>=4.0.0 <5.0.0`
- [`safe`](#change-29) · `>=4.0.0 <5.0.0`
- [`transform`](#change-30) · `>=4.0.0 <5.0.0`
- [`transform`](#change-31) · `>=4.0.0 <5.0.0`
- [`uuid`](#change-32) · `>=4.0.0 <5.0.0`
- [`z.coerce`](#change-33) · `>=4.0.0 <5.0.0`
- [`z.coerce`](#change-34) · `>=4.0.0 <5.0.0`
- [`z.number`](#change-35) · `>=4.0.0 <5.0.0`
- [`z.number`](#change-36) · `>=4.0.0 <5.0.0`
- [`z.object`](#change-37) · `>=4.0.0 <5.0.0`

### Change 1

`ZodEffects` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for instanceof checks against ZodEffects that unwrap a refined schema with innerType
- **Why** An instanceof check against ZodEffects on a refined string schema throws a TypeError
- **Fix** Remove the ZodEffects check and the innerType call, and check the refined schema directly against ZodString

### Change 2

`ZodEffects` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodEffects.
- **Why** ZodEffects was removed.
- **Fix** ZodPipe and ZodTransform for transforms, checks inside the schema for refinements

### Change 3

`ZodEffects` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that checks a refined string schema with instanceof z.ZodEffects
- **Why** Checking a refined string schema with instanceof z.ZodEffects throws a TypeError
- **Fix** Check the refined string schema against z.ZodString

### Change 4

`ZodEffects` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Refined string schemas tested with instanceof against ZodEffects
- **Why** The instanceof test of a refined string schema against ZodEffects throws a TypeError
- **Fix** Test the refined string schema with instanceof against ZodString

### Change 5

`ZodString.prototype.cidr` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodString.prototype.cidr.
- **Why** ZodString.prototype.cidr was removed.
- **Fix** Separate cidrv4 and cidrv6 methods

### Change 6

`ZodString.prototype.ip` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodString.prototype.ip.
- **Why** ZodString.prototype.ip was removed.
- **Fix** Separate .ipv4() and .ipv6() methods

### Change 7

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for ZodType annotations with only an Output generic whose input type is read with z.input
- **Why** The input type of a ZodType annotated with only Output is now unknown
- **Fix** Pass the Input type explicitly as the second generic of ZodType

### Change 8

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.ZodType annotations without generics whose parsed output is assigned to a specific type
- **Why** Parsed output from a z.ZodType annotation without generics has type unknown
- **Fix** Pass the expected output type as the first generic of z.ZodType

### Change 9

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for ZodType annotations that give only the Output generic while the code reads the schema input type
- **Why** The Input generic of ZodType defaults to unknown when only Output is given
- **Fix** Give ZodType an explicit Input generic as its second argument

### Change 10

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.ZodType annotations with only the Output generic whose input type is then used
- **Why** The input type of z.ZodType is unknown when only the Output generic is given
- **Fix** Pass the input type explicitly as the second generic of z.ZodType

### Change 11

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.ZodType annotations that pass Output, Def and Input as three generics
- **Why** The z.ZodType annotation fails to compile when the input type is the third generic
- **Fix** Remove the Def generic and pass the input type as the second generic of z.ZodType

### Change 12

`ZodTypeDef` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodTypeDef used as the second generic of ZodType
- **Why** The ZodTypeDef type import no longer compiles
- **Fix** Remove the ZodTypeDef import and drop the Def generic from ZodType annotations

### Change 13

`_def` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads _def.typeName to identify a schema kind
- **Why** The typeName field under _def no longer identifies a string schema
- **Fix** Read the schema kind from _zod.def.type and update the expected value

### Change 14

`base64url` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for base64url() schemas that receive padded strings
- **Why** base64url() throws a ZodError for a padded string.
- **Fix** Supply unpadded strings to z.base64url().

### Change 15

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for default() after a transform with a value typed as the schema input
- **Why** default() rejects an input-typed value when the transform has a different output type
- **Fix** Use prefault() for a fallback value that matches the schema input type

### Change 16

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A default call after transform that supplies a value of the schema input type
- **Why** The default method rejects an input type value at compile time when transform changes the output type
- **Fix** Replace default with prefault where the fallback value has the schema input type

### Change 17

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A schema that calls .default() after .transform() with a fallback of the input type
- **Why** The .default() method returns its fallback for undefined input without applying the transform.
- **Fix** Replacing .default() with .prefault() passes the fallback through the transform.

### Change 18

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for default() calls whose argument has the input type of a transformed schema
- **Why** The compiler rejects a default() argument that does not match the output type of the schema.
- **Fix** Pass the input-typed value to prefault().

### Change 19

`errors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the errors property on a Zod validation failure object
- **Why** The errors property no longer holds the issue array.
- **Fix** Read the issues property on the same object.

### Change 20

`formErrors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the formErrors property on a validation failure object
- **Why** The formErrors property is absent from the validation failure object.
- **Fix** Replace the formErrors read with a call to z.treeifyError and use the errors property of its result.

### Change 21

`int` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().int() schemas that receive integers outside the safe integer range
- **Why** z.number().int() rejects an integer above the safe integer range
- **Fix** Use z.bigint() and supply bigint values for integers outside the safe range

### Change 22

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for safeParse calls on a z.intersection schema whose two sides produce conflicting outputs
- **Why** safeParse on the intersection throws an Error when the two outputs cannot merge
- **Fix** Change the schemas passed to z.intersection so both sides produce compatible outputs

### Change 23

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.intersection schemas whose two sides produce different output for the same input
- **Why** Parsing with z.intersection throws a regular Error when the two results cannot be merged
- **Fix** Give both sides of z.intersection compatible outputs and apply the transform to the merged result

### Change 24

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by z.preprocess that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by z.preprocess throws a TypeError
- **Fix** Read the target schema from the out property of the ZodPipe returned by z.preprocess

### Change 25

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for innerType calls on a schema returned by z.preprocess
- **Why** Calling innerType on the result of z.preprocess throws a TypeError
- **Fix** Read the wrapped schema from the out property of the schema returned by z.preprocess

### Change 26

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.record schema with enum keys that leave out some keys
- **Why** The type inferred from z.record with an enum key schema rejects an object with a missing key
- **Fix** Use z.partialRecord when the enum keys are optional

### Change 27

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record calls with a z.enum key schema that parse input with missing enum keys
- **Why** z.record rejects input that omits a key listed in its z.enum key schema
- **Fix** Use z.partialRecord for the schema when enum keys are optional

### Change 28

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Types inferred from z.record with a z.enum key schema and assigned objects with missing keys
- **Why** The type inferred from z.record marks every z.enum key as required
- **Fix** Use z.partialRecord to infer optional enum keys

### Change 29

`safe` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().safe() schemas that receive floats
- **Why** z.number().safe() throws a ZodError when it parses a float.
- **Fix** Replace safe() with min and max bounds set to Number.MIN_SAFE_INTEGER and Number.MAX_SAFE_INTEGER.

### Change 30

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by transform that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by transform throws a TypeError
- **Fix** Read the source schema from the in property of the ZodPipe returned by transform

### Change 31

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for innerType calls on a schema returned by the transform method
- **Why** Calling innerType on the result of transform throws a TypeError
- **Fix** Read the source schema from the in property of the schema returned by transform

### Change 32

`uuid` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.string().uuid() schemas parsing identifiers with nonstandard variant bits
- **Why** z.string().uuid() throws a ZodError when parsing an identifier with nonstandard variant bits.
- **Fix** The schema can be changed to z.guid(), which accepts the UUID layout with nonstandard variant bits.

### Change 33

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.object() schemas with z.coerce fields whose keys can be missing
- **Why** Parsing an object without the key for a z.coerce.boolean() field throws a ZodError.
- **Fix** Declare the missing-key value explicitly with default() on the z.coerce field.

### Change 34

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that uses the z.input type of a z.coerce schema as a specific type
- **Why** The input type of a z.coerce.string() schema is unknown and cannot be assigned to string.
- **Fix** Parse the input with the schema and use the typed output.

### Change 35

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive negative infinity
- **Why** z.number() throws a ZodError when it parses negative infinity.
- **Fix** Accept negative infinity explicitly with z.union of z.number() and z.literal.

### Change 36

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive positive infinity
- **Why** z.number() throws a ZodError when it parses positive infinity.
- **Fix** Accept positive infinity explicitly with z.union of z.number() and z.literal.

### Change 37

`z.object` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.object() schemas with fields that chain default() and optional(), where later code checks whether the key exists
- **Why** z.object() parsing now includes the key for a missing optional field that contains a default
- **Fix** An optional() field declared without default() keeps a missing key absent from the z.object() result
