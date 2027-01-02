# drizzle-orm changes

### Change 1

`IndexBuilder.prototype.asc` applies to `>=0.31.0 <1.0.0`. Checked through `0.45.4`. Guide 3.

- Look for Uses of IndexBuilder.prototype.asc.
- **Why** IndexBuilder.prototype.asc was removed.
- **Fix** Column-level asc() inside index().on()

### Change 2

`IndexBuilder.prototype.desc` applies to `>=0.31.0 <1.0.0`. Checked through `0.45.4`. Guide 3.

- Look for Uses of IndexBuilder.prototype.desc.
- **Why** IndexBuilder.prototype.desc was removed.
- **Fix** Column-level desc() inside index().on()

### Change 3

`IndexBuilder.prototype.nullsFirst` applies to `>=0.31.0 <1.0.0`. Checked through `0.45.4`. Guide 3.

- Look for Uses of IndexBuilder.prototype.nullsFirst.
- **Why** IndexBuilder.prototype.nullsFirst was removed.
- **Fix** Column-level nullsFirst() inside index().on()

### Change 4

`IndexBuilder.prototype.nullsLast` applies to `>=0.31.0 <1.0.0`. Checked through `0.45.4`. Guide 3.

- Look for Uses of IndexBuilder.prototype.nullsLast.
- **Why** IndexBuilder.prototype.nullsLast was removed.
- **Fix** Column-level nullsLast() inside index().on()

### Change 5

`IndexBuilder.prototype.using` applies to `>=0.31.0 <1.0.0`. Checked through `0.45.4`. Guide 3.

- Look for Uses of IndexBuilder.prototype.using.
- **Why** IndexBuilder.prototype.using was removed.
- **Fix** index().using() with the method name and columns, in place of on()

### Change 6

`MySqlCharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference MySqlCharBuilderInitial with only a name type and an enum values type
- **Why** MySqlCharBuilderInitial fails to compile when the column length type is missing
- **Fix** Add the column length type after the enum values type in each MySqlCharBuilderInitial reference

### Change 7

`MySqlVarCharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference MySqlVarCharBuilderInitial with only a name type and an enum values type
- **Why** MySqlVarCharBuilderInitial fails to compile when the column length type is missing
- **Fix** Add the column length type after the enum values type in each MySqlVarCharBuilderInitial reference

### Change 8

`PgArray` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrapper types that supply their own config type to PgArray
- **Why** PgArray rejects a config type that omits the size and baseBuilder members
- **Fix** The config type supplied to PgArray needs both the size and baseBuilder members

### Change 9

`PgArrayBuilder` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrapper types that supply their own column settings type to PgArrayBuilder
- **Why** PgArrayBuilder rejects a column settings type that lacks the size and element builder fields
- **Fix** Declare the size and element builder fields on the column settings type supplied to PgArrayBuilder

### Change 10

`PgBinaryVector` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom logic that references PgBinaryVector with a column config type lacking dimensions
- **Why** PgBinaryVector rejects a column config type that has no dimensions property
- **Fix** The column config type given to PgBinaryVector needs a numeric dimensions property

### Change 11

`PgBinaryVectorBuilder` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference PgBinaryVectorBuilder with a config type lacking dimensions
- **Why** PgBinaryVectorBuilder rejects a config type that has no dimensions property
- **Fix** The config type given to PgBinaryVectorBuilder needs a numeric dimensions property

### Change 12

`PgBinaryVectorBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Type annotations that use PgBinaryVectorBuilderInitial with only a column name type
- **Why** PgBinaryVectorBuilderInitial with only a column name type no longer compiles
- **Fix** Supply the numeric dimensions type as the second type parameter of PgBinaryVectorBuilderInitial

### Change 13

`PgCharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference PgCharBuilderInitial with only a name type and an enum values type
- **Why** PgCharBuilderInitial fails to compile when the column length type is missing
- **Fix** Add the column length type after the enum values type in each PgCharBuilderInitial reference

### Change 14

`PgHalfVector` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom logic that references PgHalfVector with a column config type lacking dimensions
- **Why** PgHalfVector rejects a column config type that has no dimensions property
- **Fix** The column config type given to PgHalfVector needs a numeric dimensions property

### Change 15

`PgHalfVectorBuilder` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference PgHalfVectorBuilder with a config type lacking dimensions
- **Why** PgHalfVectorBuilder rejects a config type that has no dimensions property
- **Fix** The config type given to PgHalfVectorBuilder needs a numeric dimensions property

### Change 16

`PgHalfVectorBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Type annotations that use PgHalfVectorBuilderInitial with only a column name type
- **Why** PgHalfVectorBuilderInitial with only a column name type no longer compiles
- **Fix** Supply the numeric dimensions type as the second type parameter of PgHalfVectorBuilderInitial

### Change 17

`PgSelect` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A shared function with a PgSelect parameter that receives a query after where
- **Why** A filtered query outside dynamic mode is not assignable to a PgSelect parameter
- **Fix** Call $dynamic on the query before passing it to the shared function

### Change 18

`PgVarcharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference PgVarcharBuilderInitial with only a name type and an enum values type
- **Why** PgVarcharBuilderInitial fails to compile when the column length type is missing
- **Fix** Add the column length type after the enum values type in each PgVarcharBuilderInitial reference

### Change 19

`PgVector` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for PgVector given a column config type that has no dimensions property
- **Why** PgVector rejects a column config type that lacks dimensions
- **Fix** Add a dimensions property to the column config type passed to PgVector

### Change 20

`PgVectorBuilder` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for PgVectorBuilder given a config type that has no dimensions property
- **Why** PgVectorBuilder rejects a config type that lacks dimensions
- **Fix** Add a numeric dimensions property to the config type passed to PgVectorBuilder

### Change 21

`PgVectorBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference PgVectorBuilderInitial with only a column name type argument
- **Why** PgVectorBuilderInitial with a single type argument fails to compile
- **Fix** Supply the vector dimensions type as the second type argument of PgVectorBuilderInitial

### Change 22

`PreparedQuery.prototype.free` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for Uses of PreparedQuery.prototype.free.
- **Why** PreparedQuery.prototype.free was removed.
- **Fix** Remove the free call, prepared queries no longer need manual freeing

### Change 23

`SQLiteTextBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference SQLiteTextBuilderInitial with only column name and enum type arguments
- **Why** SQLiteTextBuilderInitial with two type arguments fails to compile
- **Fix** Supply the column length type as the third type argument of SQLiteTextBuilderInitial

### Change 24

`date` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for Raw SQL results on node-postgres where the code reads a date array column as an array
- **Why** The date array column in a raw SQL result on node-postgres is not decoded into a JavaScript array
- **Fix** Read the column through db.select with a date array column, which decodes the value into an array

### Change 25

`drizzle` applies to `>=0.33.0 <1.0.0`. Checked through `0.45.4`. Guide 4.

- Look for A postgres-js client that is passed to drizzle and also used directly with objects as jsonb parameters
- **Why** After drizzle receives the client, its jsonb serializer returns an object unchanged instead of JSON text
- **Fix** Pass the object through JSON.stringify before giving it to the shared client as a jsonb parameter

### Change 26

`drizzle` applies to `>=0.33.0 <1.0.0`. Checked through `0.45.4`. Guide 4.

- Look for A postgres client passed to drizzle and also used directly to write objects to json columns
- **Why** The json serializer on the client passed to drizzle returns an object instead of JSON text
- **Fix** Convert the object with JSON.stringify before the json serializer on the shared client receives it

### Change 27

`drizzle` applies to `>=0.35.0 <1.0.0`. Checked through `0.45.4`. Guide 5.

- Look for Calls to drizzle that pass an empty object cast to any in place of a driver
- **Why** With the libsql adapter, drizzle throws a TypeError when it receives an empty placeholder object
- **Fix** Create the driverless instance with drizzle.mock() in place of the empty placeholder object

### Change 28

`interval` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for Code on node-postgres that treats an interval array column in a raw SQL result as an array
- **Why** An interval array column in a raw SQL result on node-postgres is not decoded into an array
- **Fix** Read the column through db.select with an interval array column, which decodes the value into an array

### Change 29

`limit` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder that calls limit more than once
- **Why** The second limit call on a select query builder is a type error
- **Fix** Call $dynamic on the query builder before calling limit repeatedly

### Change 30

`offset` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder that calls offset more than once
- **Why** The second offset call on a select query builder is a type error
- **Fix** Call $dynamic on the query builder before calling offset repeatedly

### Change 31

`parsers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Code that passes a postgres client to drizzle and also relies on the timestamp entry in its parsers option to produce Date objects
- **Why** The timestamp entry in parsers returns a string after the client is passed to drizzle
- **Fix** A separate postgres client that is not passed to drizzle has a timestamp entry in parsers that produces Date objects

### Change 32

`parsers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for A postgres client with a custom time entry in parsers that is passed to drizzle
- **Why** The time entry in parsers returns an unconverted string after the client is passed to drizzle
- **Fix** Convert the time string in the calling code after the parsers entry returns it
