# zod changes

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

- Look for z.ZodType annotations that list Output, Def and Input as three generics
- **Why** The z.ZodType annotation fails to compile when the input type is the third generic
- **Fix** Remove the Def generic and give the input type as the second generic of z.ZodType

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

`base64url` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A z.string().base64url() schema that receives padded strings.
- **Why** The base64url() check rejects a string with padding.
- **Fix** Supply the base64url() schema with strings that have no padding characters.

### Change 16

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for default() after a transform with a value typed as the schema input
- **Why** default() rejects an input-typed value when the transform has a different output type
- **Fix** Use prefault() for a fallback value that matches the schema input type

### Change 17

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A default call after transform that supplies a value of the schema input type
- **Why** The default method rejects an input type value at compile time when transform changes the output type
- **Fix** Replace default with prefault where the fallback value has the schema input type

### Change 18

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas where default follows transform and the fallback is written as the schema input type.
- **Why** The default method returns its fallback untransformed when the parsed input is undefined.
- **Fix** The prefault method takes a fallback of the schema input type and applies the transform to it.

### Change 19

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A schema that calls .default() after .transform() with a fallback of the input type
- **Why** The .default() method returns its fallback for undefined input without applying the transform.
- **Fix** Replacing .default() with .prefault() passes the fallback through the transform.

### Change 20

`default` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for default() calls whose argument has the input type of a transformed schema
- **Why** The compiler rejects a default() argument that does not match the output type of the schema.
- **Fix** Pass the input-typed value to prefault().

### Change 21

`errors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the errors property on a Zod validation failure object.
- **Why** The errors property on a validation failure object no longer holds an array.
- **Fix** Replace the errors read with the issues property on the same object.

### Change 22

`errors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the errors property on a Zod validation failure object
- **Why** The errors property no longer holds the issue array.
- **Fix** Read the issues property on the same object.

### Change 23

`formErrors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the formErrors property on a validation result object.
- **Why** The formErrors property is undefined on the validation result object.
- **Fix** Replace the formErrors read with a call to flatten() on the same object.

### Change 24

`formErrors` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the formErrors property on a validation failure object
- **Why** The formErrors property is absent from the validation failure object.
- **Fix** Replace the formErrors read with a call to z.treeifyError and use the errors property of its result.

### Change 25

`int` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A z.number().int() schema that receives integers outside the safe integer range.
- **Why** A z.number().int() schema rejects an integer above Number.MAX_SAFE_INTEGER.
- **Fix** Where unsafe integers are valid input, replace int() with a refine() check that uses Number.isInteger.

### Change 26

`int` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().int() schemas that receive integers outside the safe integer range
- **Why** z.number().int() rejects an integer above the safe integer range
- **Fix** Use z.bigint() and supply bigint values for integers outside the safe range

### Change 27

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for safeParse calls on a z.intersection schema whose two sides produce conflicting outputs
- **Why** safeParse on the intersection throws an Error when the two outputs cannot merge
- **Fix** Change the schemas passed to z.intersection so both sides produce compatible outputs

### Change 28

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.intersection schemas whose two sides produce different output for the same input
- **Why** Parsing with z.intersection throws a regular Error when the two results cannot be merged
- **Fix** Give both sides of z.intersection compatible outputs and apply the transform to the merged result

### Change 29

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by z.preprocess that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by z.preprocess throws a TypeError
- **Fix** Read the target schema from the out property of the ZodPipe returned by z.preprocess

### Change 30

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for innerType calls on a schema returned by z.preprocess
- **Why** Calling innerType on the result of z.preprocess throws a TypeError
- **Fix** Read the wrapped schema from the out property of the schema returned by z.preprocess

### Change 31

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.record schema with enum keys that leave out some keys
- **Why** The type inferred from z.record with an enum key schema rejects an object with a missing key
- **Fix** Use z.partialRecord when the enum keys are optional

### Change 32

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record calls with a z.enum key schema that parse input with missing enum keys
- **Why** z.record rejects input that omits a key listed in its z.enum key schema
- **Fix** Use z.partialRecord for the schema when enum keys are optional
