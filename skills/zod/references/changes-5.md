# zod changes

### Change 129

`z.map` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.map rejects an entry value stored under an object key
- **Why** The top-level issue code for an entry value rejected by z.map under an object key now identifies the map element
- **Fix** Error handling can read the value schema's code from the nested issues of the top-level z.map issue

### Change 130

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive negative infinity
- **Why** z.number() throws a ZodError when it parses negative infinity.
- **Fix** Accept negative infinity explicitly with z.union of z.number() and z.literal.

### Change 131

`z.number` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.number() schemas that receive positive infinity
- **Why** z.number() throws a ZodError when it parses positive infinity.
- **Fix** Accept positive infinity explicitly with z.union of z.number() and z.literal.

### Change 132

`z.object` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.object() schemas with fields that chain default() and optional(), where later code checks whether the key exists
- **Why** z.object() parsing now includes the key for a missing optional field that contains a default
- **Fix** An optional() field declared without default() keeps a missing key absent from the z.object() result

### Change 133

`z.record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.record called with only a value schema in TypeScript code
- **Why** The z.record call with a single schema argument fails type checking
- **Fix** Pass a key schema as the first argument of z.record and the value schema as the second

### Change 134

`z.record` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the top-level issue code after z.record rejects a key
- **Why** z.record reports a rejected key under a dedicated key issue code in place of the code from the key schema
- **Fix** Error handling for z.record can take the key schema code from the nested issues of the key issue

### Change 135

`z.record` applies to `>=4.0.0 <4.4.0`. Checked through `4.3.6`. Guide 1.

- Look for z.record calls that pass only a value schema
- **Why** Parsing an object with a z.record schema built from a single argument throws a TypeError
- **Fix** Give z.record a key schema as the first argument and the value schema as the second argument

### Change 136

`z.unknown` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Objects typed from a z.object schema that leave out a z.unknown() field
- **Why** The inferred type now requires the key of a z.unknown() field
- **Fix** Include the z.unknown() key in each object typed from the schema
