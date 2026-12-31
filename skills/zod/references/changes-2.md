# zod changes

### Change 33

`int` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().int() schemas that receive integers outside the safe integer range
- **Why** z.number().int() rejects an integer above the safe integer range
- **Fix** Use z.bigint() and supply bigint values for integers outside the safe range

### Change 34

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.intersection schemas whose two sides produce results that cannot be merged
- **Why** Parsing through z.intersection throws Error when the two results cannot be merged
- **Fix** Give z.intersection two sides with mergeable results and apply the transform after the intersection

### Change 35

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for safeParse calls on a z.intersection schema whose two sides produce conflicting outputs
- **Why** safeParse on the intersection throws an Error when the two outputs cannot merge
- **Fix** Change the schemas passed to z.intersection so both sides produce compatible outputs

### Change 36

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.intersection schemas whose two sides produce different output for the same input
- **Why** Parsing with z.intersection throws a regular Error when the two results cannot be merged
- **Fix** Give both sides of z.intersection compatible outputs and apply the transform to the merged result

### Change 37

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.intersection schemas with unmergable results whose failures are read from safeParse
- **Why** safeParse throws a regular Error when the intersection results cannot be merged
- **Fix** Change the z.intersection schemas so both sides produce mergeable results

### Change 38

`intersection` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.intersection schemas with unmergable results that are checked through a safe parse
- **Why** The safe parse throws a regular Error when the z.intersection results cannot merge.
- **Fix** Change the two schemas passed to z.intersection so their results can merge.

### Change 39

`optional` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Object schemas where a field has an inner default wrapped by optional and later code depends on key existence.
- **Why** Parsing an object without the key now yields the key filled with the inner default of the optional field.
- **Fix** An optional field declared without an inner default keeps an absent key out of the parsed output.

### Change 40

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by z.preprocess that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by z.preprocess throws a TypeError
- **Fix** Read the target schema from the out property of the ZodPipe returned by z.preprocess

### Change 41

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for instanceof ZodEffects checks on schemas returned by z.preprocess
- **Why** An instanceof ZodEffects check on the result of z.preprocess throws TypeError
- **Fix** Check the schema returned by z.preprocess against ZodPipe

### Change 42

`preprocess` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for innerType calls on a schema returned by z.preprocess
- **Why** Calling innerType on the result of z.preprocess throws a TypeError
- **Fix** Read the wrapped schema from the out property of the schema returned by z.preprocess

### Change 43

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record calls with a z.enum key schema that parse input with some keys absent
- **Why** z.record with enum keys rejects input that omits an enum key
- **Fix** Change z.record to z.partialRecord where enum keys may be absent

### Change 44

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.record schema with enum keys that leave out some keys
- **Why** The type inferred from z.record with an enum key schema rejects an object with a missing key
- **Fix** Use z.partialRecord when the enum keys are optional

### Change 45

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Types inferred from z.record with a z.enum key schema and assigned objects with absent keys
- **Why** The type inferred from z.record with enum keys requires every enum key
- **Fix** Change z.record to z.partialRecord where the inferred type needs optional keys

### Change 46

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record calls with a z.enum key schema that parse input with missing enum keys
- **Why** z.record rejects input that omits a key listed in its z.enum key schema
- **Fix** Use z.partialRecord for the schema when enum keys are optional

### Change 47

`record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Types inferred from z.record with a z.enum key schema and assigned objects with missing keys
- **Why** The type inferred from z.record marks every z.enum key as required
- **Fix** Use z.partialRecord to infer optional enum keys

### Change 48

`safe` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number().safe() schemas that receive floats
- **Why** z.number().safe() throws a ZodError when it parses a float.
- **Fix** Replace safe() with min and max bounds set to Number.MIN_SAFE_INTEGER and Number.MAX_SAFE_INTEGER.

### Change 49

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for instanceof ZodEffects checks on schemas returned by transform
- **Why** An instanceof ZodEffects check on the result of transform throws TypeError
- **Fix** Check the schema returned by transform against ZodPipe

### Change 50

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas returned by transform that are unwrapped with innerType
- **Why** Calling innerType on the schema returned by transform throws a TypeError
- **Fix** Read the source schema from the in property of the ZodPipe returned by transform

### Change 51

`transform` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for innerType calls on a schema returned by the transform method
- **Why** Calling innerType on the result of transform throws a TypeError
- **Fix** Read the source schema from the in property of the schema returned by transform

### Change 52

`uuid` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas built with z.string().uuid() that validate identifiers with nonstandard variant bits.
- **Why** z.string().uuid() fails validation for an identifier with nonstandard variant bits.
- **Fix** Use z.guid() for fields where the app accepts identifiers with nonstandard variant bits.

### Change 53

`uuid` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.string().uuid() schemas parsing identifiers with nonstandard variant bits
- **Why** z.string().uuid() throws a ZodError when parsing an identifier with nonstandard variant bits.
- **Fix** The schema can be changed to z.guid(), which accepts the UUID layout with nonstandard variant bits.

### Change 54

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Types derived with z.input from a z.coerce schema and then used as a string
- **Why** The input type of a z.coerce string schema is now unknown, so a direct string method call fails to compile
- **Fix** Convert or narrow the z.input value to a string before calling string methods on it

### Change 55

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A z.object() schema with a z.coerce.boolean() field whose key can be missing from the input.
- **Why** The object schema rejects input that lacks the key of a z.coerce.boolean() field.
- **Fix** Declare the fallback on the z.coerce.boolean() field with default().

### Change 56

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that takes the z.input type of a z.coerce.string schema and reads string members from it.
- **Why** The input type of a z.coerce.string schema is now unknown, so reading a string property from it fails to compile.
- **Fix** Convert the input value with String before reading string properties from it.

### Change 57

`z.coerce` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that uses the z.input type of a z.coerce schema as a specific type
- **Why** The input type of a z.coerce.string() schema is unknown and cannot be assigned to string.
- **Fix** Parse the input with the schema and use the typed output.

### Change 58

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive negative infinity
- **Why** z.number() throws a ZodError when it parses negative infinity.
- **Fix** Accept negative infinity explicitly with z.union of z.number() and z.literal.

### Change 59

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for A z.number() schema that receives infinite values.
- **Why** A z.number() schema rejects positive infinity.
- **Fix** Where infinity is valid input, declare it with a z.literal() schema in a z.union() with z.number().

### Change 60

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive positive infinity
- **Why** z.number() throws a ZodError when it parses positive infinity.
- **Fix** Accept positive infinity explicitly with z.union of z.number() and z.literal.

### Change 61

`z.object` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.object() schemas with fields that chain default() and optional(), where later code checks whether the key exists
- **Why** z.object() parsing now includes the key for a missing optional field that contains a default
- **Fix** An optional() field declared without default() keeps a missing key absent from the z.object() result
