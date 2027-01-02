---
name: zod
description: Lists tested changes in the npm package zod, versions 4.0.0 to 4.6.7, with fixes. Use when writing, reviewing or upgrading code that imports zod.
---

# zod

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/2c93183d-546d-4e1c-976b-4d455e9abb85)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 133 of 172 listed changes. See the [official guide](https://zod.dev/v4/changelog) (Guide 1) for details.

## Changes

- [`$ZodIssueInvalidStringFormat`](references/changes-1.md#change-1) · The validation property of a string format issue no longer names the failed format · `>=4.0.0 <5.0.0`
- [`$ZodIssueInvalidStringFormat`](references/changes-1.md#change-2) · The ZodInvalidStringIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`$ZodIssueInvalidType`](references/changes-1.md#change-3) · The ZodInvalidTypeIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`$ZodIssueInvalidType`](references/changes-1.md#change-4) · The received property of an invalid type issue no longer names the type of the rejected input · `>=4.0.0 <5.0.0`
- [`$ZodIssueInvalidValue`](references/changes-1.md#change-5) · The expected property on a failed z.literal issue no longer holds the schema literal · `>=4.0.0 <5.0.0`
- [`$ZodIssueInvalidValue`](references/changes-1.md#change-6) · The options property on a z.enum issue is no longer an array · `>=4.0.0 <5.0.0`
- [`$ZodIssueNotMultipleOf`](references/changes-1.md#change-7) · The multipleOf property of the issue no longer holds the required divisor · `>=4.0.0 <5.0.0`
- [`$ZodIssueNotMultipleOf`](references/changes-1.md#change-8) · The ZodNotMultipleOfIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`$ZodIssueTooBig`](references/changes-1.md#change-9) · The ZodTooBigIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`$ZodIssueTooBig`](references/changes-1.md#change-10) · The type property of a too big issue no longer names the kind of data that failed · `>=4.0.0 <5.0.0`
- [`$ZodIssueTooSmall`](references/changes-1.md#change-11) · The ZodTooSmallIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`$ZodIssueUnrecognizedKeys`](references/changes-1.md#change-12) · The ZodUnrecognizedKeysIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`Enum`](references/changes-1.md#change-13) · Reading a member through Enum on a ZodEnum schema throws a TypeError · `>=4.0.0 <5.0.0`
- [`Error`](references/changes-1.md#change-14) · safeParse on a z.intersection with unmergeable results throws a regular Error · `>=4.0.0 <5.0.0`
- [`Values`](references/changes-1.md#change-15) · Reading a member through Values on a ZodEnum schema throws a TypeError · `>=4.0.0 <5.0.0`
- [`ZodBranded`](references/changes-1.md#change-16) · was removed. · `>=4.0.0 <5.0.0`
- [`ZodCustomIssue`](references/changes-1.md#change-17) · The ZodCustomIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`ZodEffects`](references/changes-1.md#change-18) · Checking a refined string schema with instanceof z.ZodEffects throws a TypeError · `>=4.0.0 <5.0.0`
- [`ZodEffects`](references/changes-1.md#change-19) · The _def.typeName comparison with ZodEffects is false for a refined string schema · `>=4.0.0 <5.0.0`
- [`ZodEffects`](references/changes-1.md#change-20) · The ZodEffects type import fails to compile because zod no longer exports that name · `>=4.0.0 <5.0.0`
- [`ZodInvalidArgumentsIssue`](references/changes-1.md#change-21) · The ZodInvalidArgumentsIssue type is no longer exported by zod · `>=4.0.0 <5.0.0`
- [`ZodInvalidDateIssue`](references/changes-1.md#change-22) · The named type import of ZodInvalidDateIssue from zod no longer compiles · `>=4.0.0 <5.0.0`
- [`ZodInvalidDateIssue`](references/changes-1.md#change-23) · The ZodInvalidDateIssue type import fails to compile because zod no longer exports that name. · `>=4.0.0 <5.0.0`
- [`ZodInvalidEnumValueIssue`](references/changes-1.md#change-24) · The ZodInvalidEnumValueIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`ZodInvalidEnumValueIssue`](references/changes-1.md#change-25) · A failed enum parse no longer reports the ZodInvalidEnumValueIssue code · `>=4.0.0 <5.0.0`
- [`ZodInvalidIntersectionTypesIssue`](references/changes-1.md#change-26) · The ZodInvalidIntersectionTypesIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`ZodInvalidLiteralIssue`](references/changes-1.md#change-27) · The ZodInvalidLiteralIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`ZodInvalidLiteralIssue`](references/changes-1.md#change-28) · A failed literal parse no longer reports the ZodInvalidLiteralIssue code · `>=4.0.0 <5.0.0`
- [`ZodInvalidLiteralIssue`](references/changes-1.md#change-29) · The expected property read through ZodInvalidLiteralIssue no longer holds the literal after a failed literal parse · `>=4.0.0 <5.0.0`
- [`ZodInvalidReturnTypeIssue`](references/changes-1.md#change-30) · The named type import of ZodInvalidReturnTypeIssue no longer compiles · `>=4.0.0 <5.0.0`
- [`ZodInvalidStringIssue`](references/changes-1.md#change-31) · The ZodInvalidStringIssue type import fails to compile because zod no longer exports that name. · `>=4.0.0 <5.0.0`
- [`ZodInvalidStringIssue`](references/changes-1.md#change-32) · The code property of an issue typed as ZodInvalidStringIssue no longer matches the old string format code · `>=4.0.0 <5.0.0`
- [`ZodInvalidStringIssue`](references/changes-2.md#change-33) · The ZodInvalidStringIssue type import fails to compile because zod has no named export with that name · `>=4.0.0 <5.0.0`
- [`ZodInvalidTypeIssue`](references/changes-2.md#change-34) · The ZodInvalidTypeIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`ZodInvalidUnionDiscriminatorIssue`](references/changes-2.md#change-35) · The ZodInvalidUnionDiscriminatorIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`ZodInvalidUnionIssue`](references/changes-2.md#change-36) · The ZodInvalidUnionIssue type import fails to compile because zod no longer exports that name · `>=4.0.0 <5.0.0`
- [`ZodInvalidUnionIssue`](references/changes-2.md#change-37) · The unionErrors property of a ZodInvalidUnionIssue is no longer an array · `>=4.0.0 <5.0.0`
- [`ZodNotFiniteIssue`](references/changes-2.md#change-38) · The ZodNotFiniteIssue type import fails to compile because zod no longer exports that name. · `>=4.0.0 <5.0.0`
- [`ZodNotFiniteIssue`](references/changes-2.md#change-39) · The ZodNotFiniteIssue type import no longer compiles · `>=4.0.0 <5.0.0`
- [`ZodNotMultipleOfIssue`](references/changes-2.md#change-40) · The ZodNotMultipleOfIssue type import fails to compile because zod no longer exports that name · `>=4.0.0 <5.0.0`
- [`ZodObject.prototype.deepPartial`](references/changes-2.md#change-41) · was removed. · `>=4.0.0 <5.0.0`
- [`ZodString.prototype.cidr`](references/changes-2.md#change-42) · was removed. · `>=4.0.0 <5.0.0`
- [`ZodString.prototype.ip`](references/changes-2.md#change-43) · was removed. · `>=4.0.0 <5.0.0`
- [`ZodTooBigIssue`](references/changes-2.md#change-44) · The ZodTooBigIssue type import fails to compile because zod no longer exports that name · `>=4.0.0 <5.0.0`
- [`ZodTooSmallIssue`](references/changes-2.md#change-45) · The ZodTooSmallIssue type import fails to compile because zod no longer exports that name · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-2.md#change-46) · The definition type in the second ZodType position becomes the schema input type and cannot be assigned to a string · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-2.md#change-47) · Parsed output from a z.ZodType annotation without generics has type unknown · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-2.md#change-48) · The Input generic of ZodType defaults to unknown when only Output is given · `>=4.0.0 <5.0.0`
- [`ZodType`](references/changes-2.md#change-49) · The z.ZodType annotation fails to compile when the input type is the third generic · `>=4.0.0 <5.0.0`
- [`ZodTypeDef`](references/changes-2.md#change-50) · The ZodTypeDef type import no longer compiles · `>=4.0.0 <5.0.0`
- [`ZodUnrecognizedKeysIssue`](references/changes-2.md#change-51) · The ZodUnrecognizedKeysIssue type import fails to compile because zod no longer exports that name · `>=4.0.0 <5.0.0`
- [`_def`](references/changes-2.md#change-52) · Calling shape on the _def of an object schema throws TypeError · `>=4.0.0 <5.0.0`
- [`_def`](references/changes-2.md#change-53) · The typeName field under _def no longer identifies a string schema · `>=4.0.0 <5.0.0`
- [`base64url`](references/changes-2.md#change-54) · base64url() throws a ZodError for a padded string. · `>=4.0.0 <5.0.0`
- [`code`](references/changes-2.md#change-55) · The issue code for Infinity no longer matches the separate finite value · `>=4.0.0 <5.0.0`
- [`code`](references/changes-2.md#change-56) · The issue code for an invalid date no longer matches the date-specific value · `>=4.0.0 <5.0.0`
- [`create`](references/changes-2.md#change-57) · Calling the static create method on ZodString throws a TypeError · `>=4.0.0 <5.0.0`
- [`ctx.path`](references/changes-2.md#change-58) · is undefined inside a superRefine callback on a nested object field · `>=4.0.0 <5.0.0`
- [`ctx.path`](references/changes-2.md#change-59) · Reading ctx.path in a superRefine callback is a compile error because the property is no longer available on ctx · `>=4.0.0 <5.0.0`
- [`default`](references/changes-2.md#change-60) · For undefined input, .default() returns its fallback value without applying the schema checks. · `>=4.0.0 <5.0.0`
- [`default`](references/changes-2.md#change-61) · The object given to .default() is returned for undefined input without the defaults of its nested fields. · `>=4.0.0 <5.0.0`
- [`default`](references/changes-2.md#change-62) · The .default() method returns its fallback for undefined input without applying the transform. · `>=4.0.0 <5.0.0`
- [`default`](references/changes-2.md#change-63) · The compiler rejects a default() argument that does not match the output type of the schema. · `>=4.0.0 <5.0.0`
- [`defaultError`](references/changes-2.md#change-64) · The compiler rejects an error map with a required ctx parameter when it is passed to setErrorMap · `>=4.0.0 <5.0.0`
- [`error`](references/changes-3.md#change-65) · The required_error message is absent from the issue reported when the value is undefined · `>=4.0.0 <5.0.0`
- [`error`](references/changes-3.md#change-66) · The custom message in invalid_type_error is absent from the issue reported for input of the wrong type · `>=4.0.0 <5.0.0`
- [`error`](references/changes-3.md#change-67) · The message returned by the errorMap option of a schema is absent from the reported issue · `>=4.0.0 <5.0.0`
- [`error`](references/changes-3.md#change-68) · The message returned by an errorMap passed to safeParse is absent from the reported issue · `>=4.0.0 <5.0.0`
- [`errorMap`](references/changes-3.md#change-69) · The compiler rejects errorMap as an unknown property in the number schema options · `>=4.0.0 <5.0.0`
- [`errorMap`](references/changes-3.md#change-70) · The issue message no longer comes from the errorMap function passed to safeParse · `>=4.0.0 <5.0.0`
- [`errorMap`](references/changes-3.md#change-71) · A schema created with the errorMap option no longer reports the custom message on a failed parse · `>=4.0.0 <5.0.0`
- [`errors`](references/changes-3.md#change-72) · The errors property no longer holds the issue array. · `>=4.0.0 <5.0.0`
- [`formErrors`](references/changes-3.md#change-73) · The formErrors property is absent from the validation failure object. · `>=4.0.0 <5.0.0`
- [`implement`](references/changes-3.md#change-74) · The function built by implement resolves to untrimmed text because the promise output schema is not applied to the async callback result · `>=4.0.0 <5.0.0`
- [`int`](references/changes-3.md#change-75) · z.number().int() throws ZodError when parsing an integer below MIN_SAFE_INTEGER · `>=4.0.0 <5.0.0`
- [`int`](references/changes-3.md#change-76) · z.number().int() rejects an integer above the safe integer range · `>=4.0.0 <5.0.0`
- [`intersection`](references/changes-3.md#change-77) · safeParse on the intersection throws an Error when the two outputs cannot merge · `>=4.0.0 <5.0.0`
- [`intersection`](references/changes-3.md#change-78) · Parsing with z.intersection throws a regular Error when the two results cannot be merged · `>=4.0.0 <5.0.0`
- [`invalid_type`](references/changes-3.md#change-79) · z.number() now reports an invalid_type issue for Infinity · `>=4.0.0 <5.0.0`
- [`invalid_type_error`](references/changes-3.md#change-80) · The invalid_type_error option no longer exists in the type of the number schema options · `>=4.0.0 <5.0.0`
- [`invalid_type_error`](references/changes-3.md#change-81) · The custom message in invalid_type_error is absent from the issue reported for input of the wrong type · `>=4.0.0 <5.0.0`
- [`ipv6`](references/changes-3.md#change-82) · rejects an address with a zone identifier that the earlier IPv6 validator accepted · `>=4.0.0 <5.0.0`
- [`issues`](references/changes-3.md#change-83) · The issues from z.discriminatedUnion no longer carry the dedicated discriminator code when the discriminator value matches no option · `>=4.0.0 <5.0.0`
- [`issues`](references/changes-3.md#change-84) · The unionErrors property on a z.union entry in issues is no longer an array · `>=4.0.0 <5.0.0`
- [`literal`](references/changes-3.md#change-85) · The z.literal call with a symbol argument fails type checking. · `>=4.0.0 <5.0.0`
- [`message`](references/changes-3.md#change-86) · The message property of a ZodIssue is readonly and rejects assignment at compile time · `>=4.0.0 <5.0.0`
- [`nonempty`](references/changes-3.md#change-87) · The type inferred from nonempty is a plain array and is not assignable to a tuple with a required first element. · `>=4.0.0 <5.0.0`
- [`nonstrict`](references/changes-3.md#change-88) · Calling nonstrict on an object schema throws a TypeError because the method was removed · `>=4.0.0 <5.0.0`
- [`onumber`](references/changes-3.md#change-89) · was removed. · `>=4.0.0 <5.0.0`
- [`ostring`](references/changes-3.md#change-90) · was removed. · `>=4.0.0 <5.0.0`
- [`parse`](references/changes-3.md#change-91) · The issue message from parse now comes from the schema-level error instead of the error map passed to parse · `>=4.0.0 <5.0.0`
- [`path`](references/changes-3.md#change-92) · Assigning the path of a ZodIssue to an array of strings and numbers fails to compile. · `>=4.0.0 <5.0.0`
- [`path`](references/changes-3.md#change-93) · Assigning to path on a ZodIssue fails to compile because the property is readonly · `>=4.0.0 <5.0.0`
- [`preprocess`](references/changes-3.md#change-94) · Calling innerType on the schema returned by z.preprocess throws a TypeError · `>=4.0.0 <5.0.0`
- [`preprocess`](references/changes-3.md#change-95) · The instanceof check against z.ZodEffects on the z.preprocess result throws a TypeError · `>=4.0.0 <5.0.0`
- [`preprocess`](references/changes-3.md#change-96) · The ZodEffects type annotation on a z.preprocess result fails to compile · `>=4.0.0 <4.4.2`
- [`preprocess`](references/changes-4.md#change-97) · The schema returned by z.preprocess is now a ZodPipe with no sourceType method, so the call throws a TypeError. · `>=4.0.0 <5.0.0`
- [`record`](references/changes-4.md#change-98) · The type inferred from z.record with an enum key schema rejects an object with a missing key · `>=4.0.0 <5.0.0`
- [`record`](references/changes-4.md#change-99) · z.record rejects input that omits a key listed in its z.enum key schema · `>=4.0.0 <5.0.0`
- [`refine`](references/changes-4.md#change-100) · The refine call reports a default message when its second argument is a function · `>=4.0.0 <5.0.0`
- [`refine`](references/changes-4.md#change-101) · Calling innerType on a refined string schema throws a TypeError · `>=4.0.0 <5.0.0`
- [`refine`](references/changes-4.md#change-102) · The _def.schema property on a refined string schema no longer holds a ZodString · `>=4.0.0 <5.0.0`
- [`refine`](references/changes-4.md#change-103) · no longer narrows the schema output type from a type predicate, so the parsed value stays unknown · `>=4.0.0 <4.3.0`
- [`required_error`](references/changes-4.md#change-104) · The custom message in required_error is absent from the issue reported for missing input · `>=4.0.0 <5.0.0`
- [`required_error`](references/changes-4.md#change-105) · The required_error option no longer exists in the type of the number schema options · `>=4.0.0 <5.0.0`
- [`safe`](references/changes-4.md#change-106) · z.number().safe() throws a ZodError when it parses a float. · `>=4.0.0 <5.0.0`
- [`transform`](references/changes-4.md#change-107) · The instanceof check against ZodEffects on a schema returned by .transform() throws a TypeError · `>=4.0.0 <5.0.0`
- [`transform`](references/changes-4.md#change-108) · Calling sourceType on a transformed string schema throws a TypeError · `>=4.0.0 <5.0.0`
- [`transform`](references/changes-4.md#change-109) · The ZodEffects type import for a schema returned by transform fails to compile. · `>=4.0.0 <5.0.0`
- [`transform`](references/changes-4.md#change-110) · The _def.schema property on a transformed string schema no longer holds a ZodString · `>=4.0.0 <5.0.0`
- [`transform`](references/changes-4.md#change-111) · Calling innerType on the schema returned by transform throws a TypeError · `>=4.0.0 <5.0.0`
- [`transform`](references/changes-4.md#change-112) · Reading _def.effect.type on a transformed string schema throws a TypeError · `>=4.0.0 <5.0.0`
- [`type`](references/changes-4.md#change-113) · The type property of a too small issue no longer names the kind of data that failed · `>=4.0.0 <5.0.0`
- [`uuid`](references/changes-4.md#change-114) · z.string().uuid() throws a ZodError when parsing an identifier with nonstandard variant bits. · `>=4.0.0 <5.0.0`
- [`z.any`](references/changes-4.md#change-115) · The inferred type now requires the key of a z.any() field · `>=4.0.0 <5.0.0`
- [`z.coerce`](references/changes-4.md#change-116) · The input type of a z.coerce.string() schema is unknown and cannot be assigned to string. · `>=4.0.0 <5.0.0`
- [`z.coerce`](references/changes-4.md#change-117) · Parsing an object without the key of a z.coerce.boolean() field throws a ZodError · `>=4.0.0 <5.0.0`
- [`z.function`](references/changes-4.md#change-118) · The positional argument schema given to z.function is not applied, so the callback receives the untrimmed argument. · `>=4.0.0 <5.0.0`
- [`z.function`](references/changes-4.md#change-119) · The second positional schema given to z.function is ignored, so the wrapped function returns untrimmed text. · `>=4.0.0 <5.0.0`
- [`z.function`](references/changes-4.md#change-120) · A wrapper built by z.function with a positional argument schema runs its callback on an invalid argument. · `>=4.0.0 <5.0.0`
- [`z.function`](references/changes-4.md#change-121) · An invalid return value from the z.function callback no longer yields an issue with the dedicated return type code · `>=4.0.0 <5.0.0`
- [`z.function`](references/changes-4.md#change-122) · A z.function wrapper called with a rejected argument no longer reports the dedicated arguments issue code · `>=4.0.0 <5.0.0`
- [`z.function`](references/changes-4.md#change-123) · The result of z.function has no parse method, so the call throws a TypeError. · `>=4.0.0 <4.1.0`
- [`z.map`](references/changes-4.md#change-124) · reports a rejected object key under a wrapping key issue with a different top-level code · `>=4.0.0 <5.0.0`
- [`z.map`](references/changes-4.md#change-125) · The top-level issue code for a rejected z.map value under an object key is invalid_element. · `>=4.0.0 <5.0.0`
- [`z.map`](references/changes-4.md#change-126) · The top-level issue code for an entry value rejected by z.map under an object key now identifies the map element · `>=4.0.0 <5.0.0`
- [`z.number`](references/changes-4.md#change-127) · z.number() throws a ZodError when it parses negative infinity. · `>=4.0.0 <5.0.0`
- [`z.number`](references/changes-4.md#change-128) · z.number() throws a ZodError when it parses positive infinity. · `>=4.0.0 <5.0.0`
- [`z.object`](references/changes-5.md#change-129) · z.object() parsing now includes the key for a missing optional field that contains a default · `>=4.0.0 <5.0.0`
- [`z.record`](references/changes-5.md#change-130) · The z.record call with a single schema argument fails type checking · `>=4.0.0 <5.0.0`
- [`z.record`](references/changes-5.md#change-131) · reports a rejected key under a dedicated key issue code in place of the code from the key schema · `>=4.0.0 <5.0.0`
- [`z.record`](references/changes-5.md#change-132) · Parsing an object with a z.record schema built from a single argument throws a TypeError · `>=4.0.0 <4.4.0`
- [`z.unknown`](references/changes-5.md#change-133) · The inferred type now requires the key of a z.unknown() field · `>=4.0.0 <5.0.0`
