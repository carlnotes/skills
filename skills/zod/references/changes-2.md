# zod changes

### Change 33

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.intersection schemas whose two sides produce different output for the same input
- **Why** Parsing with z.intersection throws a regular Error when the two results cannot be merged
- **Fix** Give both sides of z.intersection compatible outputs and apply the transform to the merged result

### Change 34

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by z.preprocess that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by z.preprocess throws a TypeError
- **Fix** Read the target schema from the out property of the ZodPipe returned by z.preprocess

### Change 35

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for instanceof ZodEffects checks on schemas returned by z.preprocess
- **Why** An instanceof ZodEffects check on the result of z.preprocess throws TypeError
- **Fix** Check the schema returned by z.preprocess against ZodPipe

### Change 36

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for innerType calls on a schema returned by z.preprocess
- **Why** Calling innerType on the result of z.preprocess throws a TypeError
- **Fix** Read the wrapped schema from the out property of the schema returned by z.preprocess

### Change 37

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record calls with a z.enum key schema that parse input with some keys absent
- **Why** z.record with enum keys rejects input that omits an enum key
- **Fix** Change z.record to z.partialRecord where enum keys may be absent

### Change 38

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.record schema with enum keys that leave out some keys
- **Why** The type inferred from z.record with an enum key schema rejects an object with a missing key
- **Fix** Use z.partialRecord when the enum keys are optional

### Change 39

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Types inferred from z.record with a z.enum key schema and assigned objects with absent keys
- **Why** The type inferred from z.record with enum keys requires every enum key
- **Fix** Change z.record to z.partialRecord where the inferred type needs optional keys

### Change 40

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record calls with a z.enum key schema that parse input with missing enum keys
- **Why** z.record rejects input that omits a key listed in its z.enum key schema
- **Fix** Use z.partialRecord for the schema when enum keys are optional

### Change 41

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Types inferred from z.record with a z.enum key schema and assigned objects with missing keys
- **Why** The type inferred from z.record marks every z.enum key as required
- **Fix** Use z.partialRecord to infer optional enum keys

### Change 42

`safe` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().safe() schemas that receive floats
- **Why** z.number().safe() throws a ZodError when it parses a float.
- **Fix** Replace safe() with min and max bounds set to Number.MIN_SAFE_INTEGER and Number.MAX_SAFE_INTEGER.

### Change 43

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for instanceof ZodEffects checks on schemas returned by transform
- **Why** An instanceof ZodEffects check on the result of transform throws TypeError
- **Fix** Check the schema returned by transform against ZodPipe

### Change 44

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by transform that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by transform throws a TypeError
- **Fix** Read the source schema from the in property of the ZodPipe returned by transform

### Change 45

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for innerType calls on a schema returned by the transform method
- **Why** Calling innerType on the result of transform throws a TypeError
- **Fix** Read the source schema from the in property of the schema returned by transform

### Change 46

`uuid` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas built with z.string().uuid() that validate identifiers with nonstandard variant bits.
- **Why** z.string().uuid() fails validation for an identifier with nonstandard variant bits.
- **Fix** Use z.guid() for fields where the app accepts identifiers with nonstandard variant bits.

### Change 47

`uuid` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.string().uuid() schemas parsing identifiers with nonstandard variant bits
- **Why** z.string().uuid() throws a ZodError when parsing an identifier with nonstandard variant bits.
- **Fix** The schema can be changed to z.guid(), which accepts the UUID layout with nonstandard variant bits.

### Change 48

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A z.object() schema with a z.coerce.boolean() field whose key can be missing from the input.
- **Why** The object schema rejects input that lacks the key of a z.coerce.boolean() field.
- **Fix** Declare the fallback on the z.coerce.boolean() field with default().

### Change 49

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that uses the z.input type of a z.coerce schema as a specific type
- **Why** The input type of a z.coerce.string() schema is unknown and cannot be assigned to string.
- **Fix** Parse the input with the schema and use the typed output.

### Change 50

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive negative infinity
- **Why** z.number() throws a ZodError when it parses negative infinity.
- **Fix** Accept negative infinity explicitly with z.union of z.number() and z.literal.

### Change 51

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A z.number() schema that receives infinite values.
- **Why** A z.number() schema rejects positive infinity.
- **Fix** Where infinity is valid input, declare it with a z.literal() schema in a z.union() with z.number().

### Change 52

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive positive infinity
- **Why** z.number() throws a ZodError when it parses positive infinity.
- **Fix** Accept positive infinity explicitly with z.union of z.number() and z.literal.

### Change 53

`z.object` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.object() schemas with fields that chain default() and optional(), where later code checks whether the key exists
- **Why** z.object() parsing now includes the key for a missing optional field that contains a default
- **Fix** An optional() field declared without default() keeps a missing key absent from the z.object() result
