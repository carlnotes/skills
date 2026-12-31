---
name: drizzle-orm
description: Lists tested changes in the npm package drizzle-orm, versions 0.29.0 to 0.45.4, with fixes. Use when writing, reviewing or upgrading code that imports drizzle-orm.
---

# drizzle-orm

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/aa5b8abb-4eb9-4078-b3e7-ae39493a74f2)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 35 of 137 listed changes. See the [official guide](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.29.0) (Guide 1) for details.

## Changes

- [`IndexBuilder.prototype.asc`](#change-1) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.desc`](#change-2) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.nullsFirst`](#change-3) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.nullsLast`](#change-4) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.using`](#change-5) · was removed. · `>=0.31.0 <1.0.0`
- [`MySqlCharBuilderInitial`](#change-6) · no longer compiles when the column length type is missing · `>=0.38.0 <1.0.0`
- [`MySqlVarCharBuilderInitial`](#change-7) · no longer compiles when the column length type is missing · `>=0.38.0 <1.0.0`
- [`PgArray`](#change-8) · rejects a config type that omits the size and baseBuilder members · `>=0.38.0 <1.0.0`
- [`PgArrayBuilder`](#change-9) · rejects a column settings type that lacks the size and element builder fields · `>=0.38.0 <1.0.0`
- [`PgBinaryVector`](#change-10) · rejects a column config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgBinaryVectorBuilder`](#change-11) · rejects a config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgBinaryVectorBuilderInitial`](#change-12) · with only a column name type no longer compiles · `>=0.38.0 <1.0.0`
- [`PgCharBuilderInitial`](#change-13) · no longer compiles when the column length type is missing · `>=0.38.0 <1.0.0`
- [`PgHalfVector`](#change-14) · rejects a column config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgHalfVectorBuilder`](#change-15) · rejects a config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgHalfVectorBuilderInitial`](#change-16) · with only a column name type no longer compiles · `>=0.38.0 <1.0.0`
- [`PgSelect`](#change-17) · A filtered query outside dynamic mode is not assignable to a PgSelect parameter · `>=0.29.0 <1.0.0`
- [`PgVarcharBuilderInitial`](#change-18) · no longer compiles when the column length type is missing · `>=0.38.0 <1.0.0`
- [`PgVector`](#change-19) · rejects a column config type that lacks dimensions · `>=0.38.0 <1.0.0`
- [`PgVectorBuilder`](#change-20) · rejects a config type that lacks dimensions · `>=0.38.0 <1.0.0`
- [`PgVectorBuilderInitial`](#change-21) · with one type argument no longer compiles · `>=0.38.0 <1.0.0`
- [`PreparedQuery.prototype.free`](#change-22) · was removed. · `>=0.41.0 <1.0.0`
- [`SQLiteTextBuilderInitial`](#change-23) · with two type arguments no longer compiles · `>=0.38.0 <1.0.0`
- [`drizzle`](#change-24) · The json serializer on the client returns an object instead of a JSON string after the client is passed to drizzle · `>=0.33.0 <1.0.0`
- [`drizzle`](#change-25) · The jsonb serializer on a client passed to drizzle returns the object unchanged instead of a JSON string · `>=0.33.0 <1.0.0`
- [`limit`](#change-26) · The second limit call on a select query builder is a type error · `>=0.29.0 <1.0.0`
- [`offset`](#change-27) · The second offset call on a select query builder is a type error · `>=0.29.0 <1.0.0`
- [`onConflictDoUpdate`](#change-28) · The compiler rejects the where field in the onConflictDoUpdate config · `>=0.30.9 <1.0.0`
- [`onConflictDoUpdate`](#change-29) · The where field passed to onConflictDoUpdate is missing from the generated SQL · `>=0.30.9 <1.0.0`
- [`parsers`](#change-30) · The date entry in parsers returns a string after the client is passed to drizzle · `>=0.30.0 <1.0.0`
- [`prepare`](#change-31) · The prepare call on a sql-js query no longer creates a database statement · `>=0.41.0 <1.0.0`
- [`serializers`](#change-32) · The timestamp entry in serializers returns its input object unchanged after the client is passed to drizzle · `>=0.30.0 <1.0.0`
- [`supportBigNumbers`](#change-33) · A mysql2 driver created from a connection string now has supportBigNumbers enabled · `>=0.41.0 <1.0.0`
- [`timestamp`](#change-34) · The mapped driver value of a timestamp column with withTimezone no longer has the UTC date string suffix · `>=0.30.0 <1.0.0`
- [`where`](#change-35) · The second where call on a select query builder no longer compiles · `>=0.29.0 <1.0.0`

## Other guides

[Guide 2](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.30.0) · [Guide 3](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.30.9) · [Guide 4](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.31.0)
[Guide 5](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.33.0) · [Guide 6](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.38.0) · [Guide 7](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.41.0)

### Change 1

`IndexBuilder.prototype.asc` applies to `>=0.31.0 <1.0.0`. Checked through `0.45.4`. Guide 4.

- Look for Uses of IndexBuilder.prototype.asc.
- **Why** IndexBuilder.prototype.asc was removed.
- **Fix** Column-level asc() inside index().on()

### Change 2

`IndexBuilder.prototype.desc` applies to `>=0.31.0 <1.0.0`. Checked through `0.45.4`. Guide 4.

- Look for Uses of IndexBuilder.prototype.desc.
- **Why** IndexBuilder.prototype.desc was removed.
- **Fix** Column-level desc() inside index().on()

### Change 3

`IndexBuilder.prototype.nullsFirst` applies to `>=0.31.0 <1.0.0`. Checked through `0.45.4`. Guide 4.

- Look for Uses of IndexBuilder.prototype.nullsFirst.
- **Why** IndexBuilder.prototype.nullsFirst was removed.
- **Fix** Column-level nullsFirst() inside index().on()

### Change 4

`IndexBuilder.prototype.nullsLast` applies to `>=0.31.0 <1.0.0`. Checked through `0.45.4`. Guide 4.

- Look for Uses of IndexBuilder.prototype.nullsLast.
- **Why** IndexBuilder.prototype.nullsLast was removed.
- **Fix** Column-level nullsLast() inside index().on()

### Change 5

`IndexBuilder.prototype.using` applies to `>=0.31.0 <1.0.0`. Checked through `0.45.4`. Guide 4.

- Look for Uses of IndexBuilder.prototype.using.
- **Why** IndexBuilder.prototype.using was removed.
- **Fix** index().using() with the method name and columns, in place of on()

### Change 6

`MySqlCharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for MySqlCharBuilderInitial annotations with only a name type and an enum type
- **Why** MySqlCharBuilderInitial no longer compiles when the column length type is missing
- **Fix** The MySqlCharBuilderInitial annotation needs the column length type as its last type parameter

### Change 7

`MySqlVarCharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for MySqlVarCharBuilderInitial annotations with only a name type and an enum type
- **Why** MySqlVarCharBuilderInitial no longer compiles when the column length type is missing
- **Fix** The MySqlVarCharBuilderInitial annotation needs the column length type as its last type parameter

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

- Look for Custom wrappers that reference PgBinaryVectorBuilderInitial with only a column name type
- **Why** PgBinaryVectorBuilderInitial with only a column name type no longer compiles
- **Fix** The PgBinaryVectorBuilderInitial reference needs a dimensions type after the column name type

### Change 13

`PgCharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for PgCharBuilderInitial annotations with only a name type and an enum type
- **Why** PgCharBuilderInitial no longer compiles when the column length type is missing
- **Fix** The PgCharBuilderInitial annotation needs the column length type as its last type parameter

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

- Look for Custom wrappers that reference PgHalfVectorBuilderInitial with only a column name type
- **Why** PgHalfVectorBuilderInitial with only a column name type no longer compiles
- **Fix** The PgHalfVectorBuilderInitial reference needs a dimensions type after the column name type

### Change 17

`PgSelect` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A shared function with a PgSelect parameter that receives a query after where
- **Why** A filtered query outside dynamic mode is not assignable to a PgSelect parameter
- **Fix** Call $dynamic on the query before passing it to the shared function

### Change 18

`PgVarcharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for PgVarcharBuilderInitial annotations with only a name type and an enum type
- **Why** PgVarcharBuilderInitial no longer compiles when the column length type is missing
- **Fix** The PgVarcharBuilderInitial annotation needs the column length type as its last type parameter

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

- Look for PgVectorBuilderInitial written with only a column name type argument
- **Why** PgVectorBuilderInitial with one type argument no longer compiles
- **Fix** Add the vector dimensions as the second type argument of PgVectorBuilderInitial

### Change 22

`PreparedQuery.prototype.free` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for Uses of PreparedQuery.prototype.free.
- **Why** PreparedQuery.prototype.free was removed.
- **Fix** Remove the free call, prepared queries no longer need manual freeing

### Change 23

`SQLiteTextBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for SQLiteTextBuilderInitial written with only name and enum type arguments
- **Why** SQLiteTextBuilderInitial with two type arguments no longer compiles
- **Fix** Add the text length as the third type argument of SQLiteTextBuilderInitial

### Change 24

`drizzle` applies to `>=0.33.0 <1.0.0`. Checked through `0.45.4`. Guide 5.

- Look for A postgres-js client passed to drizzle and also used directly to write json values
- **Why** The json serializer on the client returns an object instead of a JSON string after the client is passed to drizzle
- **Fix** Convert the object with JSON.stringify before it reaches the json serializer of the shared client

### Change 25

`drizzle` applies to `>=0.33.0 <1.0.0`. Checked through `0.45.4`. Guide 5.

- Look for A postgres-js client passed to drizzle and also used directly with objects as jsonb parameters
- **Why** The jsonb serializer on a client passed to drizzle returns the object unchanged instead of a JSON string
- **Fix** Convert the object with JSON.stringify before it reaches the jsonb serializer of the client passed to drizzle

### Change 26

`limit` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder that calls limit more than once
- **Why** The second limit call on a select query builder is a type error
- **Fix** Call $dynamic on the query builder before calling limit repeatedly

### Change 27

`offset` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder that calls offset more than once
- **Why** The second offset call on a select query builder is a type error
- **Fix** Call $dynamic on the query builder before calling offset repeatedly

### Change 28

`onConflictDoUpdate` applies to `>=0.30.9 <1.0.0`. Checked through `0.45.4`. Guide 3.

- Look for Typed SQLite onConflictDoUpdate calls whose config literal contains the where field
- **Why** The compiler rejects the where field in the onConflictDoUpdate config
- **Fix** Rename the where field to setWhere for a condition on the update

### Change 29

`onConflictDoUpdate` applies to `>=0.30.9 <1.0.0`. Checked through `0.45.4`. Guide 3.

- Look for SQLite onConflictDoUpdate config objects that set the where field
- **Why** The where field passed to onConflictDoUpdate is missing from the generated SQL
- **Fix** Pass the update condition to onConflictDoUpdate in the setWhere field

### Change 30

`parsers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for client.options.parsers on a client passed to drizzle
- **Why** The date entry in parsers returns a string after the client is passed to drizzle
- **Fix** A separate client that is not passed to drizzle keeps its own date parsers

### Change 31

`prepare` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for sql-js code that relies on prepare creating the database statement immediately
- **Why** The prepare call on a sql-js query no longer creates a database statement
- **Fix** Code that depends on the database statement can wait for execution of the query returned by prepare

### Change 32

`serializers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Custom or default date serializers on a Postgres client that is also passed to drizzle
- **Why** The timestamp entry in serializers returns its input object unchanged after the client is passed to drizzle
- **Fix** Direct queries that rely on date serializers need their own client that is not passed to drizzle

### Change 33

`supportBigNumbers` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for mysql2 drizzle instances created from a connection string without choosing supportBigNumbers
- **Why** A mysql2 driver created from a connection string now has supportBigNumbers enabled
- **Fix** Pass a connection object with supportBigNumbers set to false to keep the option disabled

### Change 34

`timestamp` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for timestamp columns with withTimezone whose mapped driver value is checked for a UTC date string suffix
- **Why** The mapped driver value of a timestamp column with withTimezone no longer has the UTC date string suffix
- **Fix** Code that reads the mapped driver value of a timestamp column with withTimezone needs to expect the toISOString format

### Change 35

`where` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder that calls where a second time
- **Why** The second where call on a select query builder no longer compiles
- **Fix** The query builder accepts repeated where calls after $dynamic is called on it
