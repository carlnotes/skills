---
name: zod
description: Lists tested changes in the npm package zod, versions 4.0.0 to 4.6.7, with fixes. Use when writing, reviewing or upgrading code that imports zod.
---

# zod

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/2c93183d-546d-4e1c-976b-4d455e9abb85)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 61 of 130 listed changes. See the [official guide](https://zod.dev/v4/changelog) (Guide 1) for details.

## Changes

- [`ZodEffects`](references/changes-1.md#change-1) · An instanceof check against ZodEffects on a refined string schema throws a TypeError · `>=4.0.0 <5.0.0`
- [`ZodEffects`](references/changes-1.md#change-2) · was removed. · `>=4.0.0 <5.0.0`
- [`ZodEffects`](references/changes-1.md#change-3) · Checking a refined string schema with instanceof z.ZodEffects throws a TypeError · `>=4.0.0 <5.0.0`
- [`ZodEffects`](references/changes-1.md#change-4) · An instanceof ZodEffects check on a refined string schema throws TypeError · `>=4.0.0 <5.0.0`
- [`ZodEffects`](references/changes-1.md#change-5) · The instanceof test of a refined string schema against ZodEffects throws a TypeError · `>=4.0.0 <5.0.0`
- [`ZodString.prototype.cidr`](references/changes-1.md#change-6) · was removed. · `>=4.0.0 <5.0.0`
- [`ZodString.prototype.ip`](references/changes-1.md#change-7) · was removed. · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-1.md#change-8) · The input type of a ZodType annotated with only Output is now unknown · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-1.md#change-9) · The parsed result of a ZodType annotated without generics is unknown. · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-1.md#change-10) · Parsed output from a z.ZodType annotation without generics has type unknown · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-1.md#change-11) · The Input generic of ZodType defaults to unknown when only Output is given · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-1.md#change-12) · A ZodType annotation that names ZodTypeDef fails to compile · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-1.md#change-13) · The input type of z.ZodType is unknown when only the Output generic is given · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-1.md#change-14) · The input type of a ZodType annotation with only an output type is unknown · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-1.md#change-15) · The z.ZodType annotation fails to compile when the input type is the third generic · `>=4.0.0 <5.0.0`
- [`ZodTypeAny`](references/changes-1.md#change-16) · The parse result of a schema annotated as ZodTypeAny has type unknown · `>=4.0.0 <5.0.0`
- [`ZodTypeDef`](references/changes-1.md#change-17) · The z namespace has no exported ZodTypeDef type · `>=4.0.0 <5.0.0`
- [`ZodTypeDef`](references/changes-1.md#change-18) · The ZodTypeDef type import no longer compiles · `>=4.0.0 <5.0.0`
- [`_def`](references/changes-1.md#change-19) · The typeName field under _def no longer identifies a string schema · `>=4.0.0 <5.0.0`
- [`_def`](references/changes-1.md#change-20) · The typeName read from _def no longer identifies a string schema · `>=4.0.0 <5.0.0`
- [`base64url`](references/changes-1.md#change-21) · base64url() throws a ZodError for a padded string. · `>=4.0.0 <5.0.0`
- [`base64url`](references/changes-1.md#change-22) · The base64url() check rejects a string with padding. · `>=4.0.0 <5.0.0`
- [`default`](references/changes-1.md#change-23) · default() rejects an input-typed value when the transform has a different output type · `>=4.0.0 <5.0.0`
- [`default`](references/changes-1.md#change-24) · The default method rejects an input type value at compile time when transform changes the output type · `>=4.0.0 <5.0.0`
- [`default`](references/changes-1.md#change-25) · The default method returns its fallback untransformed when the parsed input is undefined. · `>=4.0.0 <5.0.0`
- [`default`](references/changes-1.md#change-26) · The .default() method returns its fallback for undefined input without applying the transform. · `>=4.0.0 <5.0.0`
- [`default`](references/changes-1.md#change-27) · The compiler rejects a default() argument that does not match the output type of the schema. · `>=4.0.0 <5.0.0`
- [`errors`](references/changes-1.md#change-28) · The errors property on a validation failure object no longer holds an array. · `>=4.0.0 <5.0.0`
- [`errors`](references/changes-1.md#change-29) · The errors property no longer holds the issue array. · `>=4.0.0 <5.0.0`
- [`formErrors`](references/changes-1.md#change-30) · The formErrors property is undefined on the validation result object. · `>=4.0.0 <5.0.0`
- [`formErrors`](references/changes-1.md#change-31) · The formErrors property is absent from the validation failure object. · `>=4.0.0 <5.0.0`
- [`int`](references/changes-1.md#change-32) · A z.number().int() schema rejects an integer above Number.MAX_SAFE_INTEGER. · `>=4.0.0 <5.0.0`
- [`int`](references/changes-2.md#change-33) · z.number().int() rejects an integer above the safe integer range · `>=4.0.0 <5.0.0`
- [`intersection`](references/changes-2.md#change-34) · Parsing through z.intersection throws Error when the two results cannot be merged · `>=4.0.0 <5.0.0`
- [`intersection`](references/changes-2.md#change-35) · safeParse on the intersection throws an Error when the two outputs cannot merge · `>=4.0.0 <5.0.0`
- [`intersection`](references/changes-2.md#change-36) · Parsing with z.intersection throws a regular Error when the two results cannot be merged · `>=4.0.0 <5.0.0`
- [`intersection`](references/changes-2.md#change-37) · safeParse throws a regular Error when the intersection results cannot be merged · `>=4.0.0 <5.0.0`
- [`intersection`](references/changes-2.md#change-38) · The safe parse throws a regular Error when the z.intersection results cannot merge. · `>=4.0.0 <5.0.0`
- [`optional`](references/changes-2.md#change-39) · Parsing an object without the key now yields the key filled with the inner default of the optional field. · `>=4.0.0 <5.0.0`
- [`preprocess`](references/changes-2.md#change-40) · Calling innerType on the schema returned by z.preprocess throws a TypeError · `>=4.0.0 <5.0.0`
- [`preprocess`](references/changes-2.md#change-41) · An instanceof ZodEffects check on the result of z.preprocess throws TypeError · `>=4.0.0 <5.0.0`
- [`preprocess`](references/changes-2.md#change-42) · Calling innerType on the result of z.preprocess throws a TypeError · `>=4.0.0 <5.0.0`
- [`record`](references/changes-2.md#change-43) · z.record with enum keys rejects input that omits an enum key · `>=4.0.0 <5.0.0`
- [`record`](references/changes-2.md#change-44) · The type inferred from z.record with an enum key schema rejects an object with a missing key · `>=4.0.0 <5.0.0`
- [`record`](references/changes-2.md#change-45) · The type inferred from z.record with enum keys requires every enum key · `>=4.0.0 <5.0.0`
- [`record`](references/changes-2.md#change-46) · z.record rejects input that omits a key listed in its z.enum key schema · `>=4.0.0 <5.0.0`
- [`record`](references/changes-2.md#change-47) · The type inferred from z.record marks every z.enum key as required · `>=4.0.0 <5.0.0`
- [`safe`](references/changes-2.md#change-48) · z.number().safe() throws a ZodError when it parses a float. · `>=4.0.0 <5.0.0`
- [`transform`](references/changes-2.md#change-49) · An instanceof ZodEffects check on the result of transform throws TypeError · `>=4.0.0 <5.0.0`
- [`transform`](references/changes-2.md#change-50) · Calling innerType on the schema returned by transform throws a TypeError · `>=4.0.0 <5.0.0`
- [`transform`](references/changes-2.md#change-51) · Calling innerType on the result of transform throws a TypeError · `>=4.0.0 <5.0.0`
- [`uuid`](references/changes-2.md#change-52) · z.string().uuid() fails validation for an identifier with nonstandard variant bits. · `>=4.0.0 <5.0.0`
- [`uuid`](references/changes-2.md#change-53) · z.string().uuid() throws a ZodError when parsing an identifier with nonstandard variant bits. · `>=4.0.0 <5.0.0`
- [`z.coerce`](references/changes-2.md#change-54) · The input type of a z.coerce string schema is now unknown, so a direct string method call fails to compile · `>=4.0.0 <5.0.0`
- [`z.coerce`](references/changes-2.md#change-55) · The object schema rejects input that lacks the key of a z.coerce.boolean() field. · `>=4.0.0 <5.0.0`
- [`z.coerce`](references/changes-2.md#change-56) · The input type of a z.coerce.string schema is now unknown, so reading a string property from it fails to compile. · `>=4.0.0 <5.0.0`
- [`z.coerce`](references/changes-2.md#change-57) · The input type of a z.coerce.string() schema is unknown and cannot be assigned to string. · `>=4.0.0 <5.0.0`
- [`z.number`](references/changes-2.md#change-58) · z.number() throws a ZodError when it parses negative infinity. · `>=4.0.0 <5.0.0`
- [`z.number`](references/changes-2.md#change-59) · A z.number() schema rejects positive infinity. · `>=4.0.0 <5.0.0`
- [`z.number`](references/changes-2.md#change-60) · z.number() throws a ZodError when it parses positive infinity. · `>=4.0.0 <5.0.0`
- [`z.object`](references/changes-2.md#change-61) · z.object() parsing now includes the key for a missing optional field that contains a default · `>=4.0.0 <5.0.0`
