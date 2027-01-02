# zod changes

### Change 33

`ZodInvalidLiteralIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Literal error handling that matches the ZodInvalidLiteralIssue code
- **Why** A failed literal parse no longer reports the ZodInvalidLiteralIssue code
- **Fix** Match the code declared by z.core.$ZodIssueInvalidValue in literal error handling

### Change 34

`ZodInvalidLiteralIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Reads of the expected property on an issue typed as ZodInvalidLiteralIssue
- **Why** The expected property read through ZodInvalidLiteralIssue no longer holds the literal after a failed literal parse
- **Fix** Type the issue as z.core.$ZodIssueInvalidValue and read the allowed literal from its values array

### Change 35

`ZodInvalidReturnTypeIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Named type imports of ZodInvalidReturnTypeIssue
- **Why** The named type import of ZodInvalidReturnTypeIssue no longer compiles
- **Fix** The annotation can use the element type of the public issues property in place of ZodInvalidReturnTypeIssue

### Change 36

`ZodInvalidStringIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidStringIssue from zod
- **Why** The ZodInvalidStringIssue type import fails to compile because zod no longer exports that name.
- **Fix** Type the issue as z.core.$ZodIssueInvalidStringFormat.

### Change 37

`ZodInvalidStringIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Issues typed as ZodInvalidStringIssue whose code property is compared with the old string format code
- **Why** The code property of an issue typed as ZodInvalidStringIssue no longer matches the old string format code
- **Fix** Type the issue as z.core.$ZodIssueInvalidStringFormat and compare its code property with the new string format code

### Change 38

`ZodInvalidStringIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidStringIssue from zod
- **Why** The ZodInvalidStringIssue type import fails to compile because zod has no named export with that name
- **Fix** The issue annotation can use z.core.$ZodIssueInvalidStringFormat

### Change 39

`ZodInvalidTypeIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidTypeIssue from zod
- **Why** The ZodInvalidTypeIssue type import no longer compiles
- **Fix** The issue annotation can use z.core.$ZodIssueInvalidType

### Change 40

`ZodInvalidUnionDiscriminatorIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidUnionDiscriminatorIssue from zod
- **Why** The ZodInvalidUnionDiscriminatorIssue type import fails to compile because zod no longer exports that name.
- **Fix** Remove the import and type union issues as z.core.$ZodIssueInvalidUnion.

### Change 41

`ZodInvalidUnionDiscriminatorIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidUnionDiscriminatorIssue from zod
- **Why** The ZodInvalidUnionDiscriminatorIssue type import no longer compiles
- **Fix** Remove the type import and handle an Error where the discriminated union schema is created

### Change 42

`ZodInvalidUnionIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodInvalidUnionIssue from zod
- **Why** The ZodInvalidUnionIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueInvalidUnion

### Change 43

`ZodInvalidUnionIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads unionErrors from a ZodInvalidUnionIssue
- **Why** The unionErrors property of a ZodInvalidUnionIssue is no longer an array
- **Fix** Type the issue as z.core.$ZodIssueInvalidUnion and read its errors property, which holds an array in the new version

### Change 44

`ZodMiniType.prototype.refine` applies to `>=4.3.4 <5.0.0`. Checked through `4.6.7`. Guide 3.

- Look for Uses of ZodMiniType.prototype.refine.
- **Why** ZodMiniType.prototype.refine was removed.
- **Fix** The check method with the refine function from zod/mini

### Change 45

`ZodNotFiniteIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodNotFiniteIssue from zod
- **Why** The ZodNotFiniteIssue type import fails to compile because zod no longer exports that name.
- **Fix** Type the issue as z.core.$ZodIssueInvalidType.

### Change 46

`ZodNotFiniteIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodNotFiniteIssue from zod
- **Why** The ZodNotFiniteIssue type import no longer compiles
- **Fix** Replace ZodNotFiniteIssue with the z.core.$ZodIssueBase type for shared issue fields

### Change 47

`ZodNotMultipleOfIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodNotMultipleOfIssue from zod
- **Why** The ZodNotMultipleOfIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueNotMultipleOf

### Change 48

`ZodObject.prototype.deepPartial` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodObject.prototype.deepPartial.
- **Why** ZodObject.prototype.deepPartial was removed.
- **Fix** No direct alternative in Zod 4

### Change 49

`ZodString.prototype.cidr` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodString.prototype.cidr.
- **Why** ZodString.prototype.cidr was removed.
- **Fix** Separate cidrv4 and cidrv6 methods

### Change 50

`ZodString.prototype.ip` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Uses of ZodString.prototype.ip.
- **Why** ZodString.prototype.ip was removed.
- **Fix** Separate .ipv4() and .ipv6() methods

### Change 51

`ZodTooBigIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodTooBigIssue from zod
- **Why** The ZodTooBigIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueTooBig

### Change 52

`ZodTooSmallIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodTooSmallIssue from zod
- **Why** The ZodTooSmallIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueTooSmall

### Change 53

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for ZodType annotations that pass a definition type as the second type argument
- **Why** The definition type in the second ZodType position becomes the schema input type and cannot be assigned to a string
- **Fix** Replace the definition type in the second ZodType position with the schema input type

### Change 54

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.ZodType annotations without generics whose parsed output is assigned to a specific type
- **Why** Parsed output from a z.ZodType annotation without generics has type unknown
- **Fix** Pass the expected output type as the first generic of z.ZodType

### Change 55

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for ZodType annotations that give only the Output generic while the code reads the schema input type
- **Why** The Input generic of ZodType defaults to unknown when only Output is given
- **Fix** Give ZodType an explicit Input generic as its second argument

### Change 56

`ZodType` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for z.ZodType annotations that list Output, Def and Input as three generics
- **Why** The z.ZodType annotation fails to compile when the input type is the third generic
- **Fix** Remove the Def generic and give the input type as the second generic of z.ZodType

### Change 57

`ZodTypeAny` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Schemas annotated as z.ZodTypeAny whose parsed output is assigned to a string
- **Why** The parsed output of a z.ZodTypeAny schema has type unknown, so the compiler rejects its assignment to a string
- **Fix** Annotate the schema as z.ZodType with its concrete output type as the first generic

### Change 58

`ZodTypeDef` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodTypeDef used as the second generic of ZodType
- **Why** The ZodTypeDef type import no longer compiles
- **Fix** Remove the ZodTypeDef import and drop the Def generic from ZodType annotations

### Change 59

`ZodUnrecognizedKeysIssue` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Type imports of ZodUnrecognizedKeysIssue from zod
- **Why** The ZodUnrecognizedKeysIssue type import fails to compile because zod no longer exports that name
- **Fix** The issue annotation can use z.core.$ZodIssueUnrecognizedKeys

### Change 60

`_def` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the list of enum members from the values field under _def
- **Why** Reading the length of the values field under _def of an enum schema throws TypeError
- **Fix** Read the enum members from the entries object under _zod.def

### Change 61

`_def` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Object schema code that calls _def.shape as a function
- **Why** Calling shape on the _def of an object schema throws TypeError
- **Fix** Object schema fields are read from the shape property under _zod.def without a function call

### Change 62

`_def` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that calls defaultValue under _def to obtain the default of a schema
- **Why** Calling defaultValue under _def of a schema with a string default throws TypeError
- **Fix** Read defaultValue as a plain property under _zod.def

### Change 63

`_def` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the input schema of a transform from the schema field under _def
- **Why** Parsing through the schema field under _def of a transformed string schema throws TypeError
- **Fix** Read the input schema from the in field under _zod.def

### Change 64

`_def` applies to `>=4.0.0 <5.0.0`. Checked through `4.6.7`. Guide 1.

- Look for Code that reads the literal from the value field under _def of a literal schema
- **Why** The value field under _def of a literal schema no longer matches the literal passed to the schema
- **Fix** Read the literal from the values array under _zod.def
