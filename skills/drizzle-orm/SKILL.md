---
name: drizzle-orm
description: Lists tested changes in the npm package drizzle-orm, versions 0.29.0 to 0.45.4, with fixes. Use when writing, reviewing or upgrading code that imports drizzle-orm.
---

# drizzle-orm

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/aa5b8abb-4eb9-4078-b3e7-ae39493a74f2)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 32 of 149 listed changes. See the [official guide](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.29.0) (Guide 1) for details.

## Changes

- [`IndexBuilder.prototype.asc`](#change-1) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.desc`](#change-2) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.nullsFirst`](#change-3) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.nullsLast`](#change-4) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.using`](#change-5) · was removed. · `>=0.31.0 <1.0.0`
- [`MySqlCharBuilderInitial`](#change-6) · no longer compiles when the length type is missing · `>=0.38.0 <1.0.0`
- [`MySqlVarCharBuilderInitial`](#change-7) · no longer compiles when the length type is missing · `>=0.38.0 <1.0.0`
- [`PgArray`](#change-8) · rejects a config type that omits the size and baseBuilder members · `>=0.38.0 <1.0.0`
- [`PgArrayBuilder`](#change-9) · rejects a column settings type that lacks the size and element builder fields · `>=0.38.0 <1.0.0`
- [`PgBinaryVector`](#change-10) · rejects a column config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgBinaryVectorBuilder`](#change-11) · rejects a config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgBinaryVectorBuilderInitial`](#change-12) · with only a column name type argument no longer compiles · `>=0.38.0 <1.0.0`
- [`PgCharBuilderInitial`](#change-13) · no longer compiles when the length type is missing · `>=0.38.0 <1.0.0`
- [`PgHalfVector`](#change-14) · rejects a column config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgHalfVectorBuilder`](#change-15) · rejects a config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgHalfVectorBuilderInitial`](#change-16) · with only a column name type argument no longer compiles · `>=0.38.0 <1.0.0`
- [`PgSelect`](#change-17) · A filtered query outside dynamic mode is not assignable to a PgSelect parameter · `>=0.29.0 <1.0.0`
- [`PgVarcharBuilderInitial`](#change-18) · no longer compiles when the length type is missing · `>=0.38.0 <1.0.0`
- [`PgVector`](#change-19) · rejects a column config type that lacks dimensions · `>=0.38.0 <1.0.0`
- [`PgVectorBuilder`](#change-20) · rejects a config type that lacks dimensions · `>=0.38.0 <1.0.0`
- [`PgVectorBuilderInitial`](#change-21) · with only a column name type no longer compiles · `>=0.38.0 <1.0.0`
- [`PreparedQuery.prototype.free`](#change-22) · was removed. · `>=0.41.0 <1.0.0`
- [`SQLiteTextBuilderInitial`](#change-23) · with only name and enum types no longer compiles · `>=0.38.0 <1.0.0`
- [`drizzle`](#change-24) · After drizzle receives the client, its jsonb serializer returns an object unchanged instead of JSON text · `>=0.33.0 <1.0.0`
- [`drizzle`](#change-25) · With the libsql adapter, drizzle throws a TypeError when it receives an empty placeholder object · `>=0.35.0 <1.0.0`
- [`limit`](#change-26) · The second limit call on a select query builder is a type error · `>=0.29.0 <1.0.0`
- [`offset`](#change-27) · The second offset call on a select query builder is a type error · `>=0.29.0 <1.0.0`
- [`parsers`](#change-28) · The timestamp entry in parsers returns a string after the client is passed to drizzle · `>=0.30.0 <1.0.0`
- [`prepare`](#change-29) · The prepare call on a sql-js query no longer creates a database statement · `>=0.41.0 <1.0.0`
- [`serializers`](#change-30) · The timestamp entry in serializers returns a Date object unchanged once the client has been passed to drizzle · `>=0.30.0 <1.0.0`
- [`timestamp`](#change-31) · The mapped driver value of a timestamp column with withTimezone no longer has the UTC date string suffix · `>=0.30.0 <1.0.0`
- [`where`](#change-32) · The second where call on a select query builder no longer compiles · `>=0.29.0 <1.0.0`

## Other guides

[Guide 2](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.30.0) · [Guide 3](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.31.0) · [Guide 4](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.33.0)
[Guide 5](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.35.0) · [Guide 6](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.38.0) · [Guide 7](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.41.0)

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

- Look for Custom wrappers that reference MySqlCharBuilderInitial with only a name type and an enum type
- **Why** MySqlCharBuilderInitial no longer compiles when the length type is missing
- **Fix** Supply the column length type as the third type argument of MySqlCharBuilderInitial

### Change 7

`MySqlVarCharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference MySqlVarCharBuilderInitial with only a name type and an enum type
- **Why** MySqlVarCharBuilderInitial no longer compiles when the length type is missing
- **Fix** Supply the column length type as the third type argument of MySqlVarCharBuilderInitial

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

- Look for Type annotations that use PgBinaryVectorBuilderInitial with only a column name type argument
- **Why** PgBinaryVectorBuilderInitial with only a column name type argument no longer compiles
- **Fix** Add the dimensions number type as the second type argument of PgBinaryVectorBuilderInitial

### Change 13

`PgCharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference PgCharBuilderInitial with only a name type and an enum type
- **Why** PgCharBuilderInitial no longer compiles when the length type is missing
- **Fix** Supply the column length type as the third type argument of PgCharBuilderInitial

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

- Look for Type annotations that use PgHalfVectorBuilderInitial with only a column name type argument
- **Why** PgHalfVectorBuilderInitial with only a column name type argument no longer compiles
- **Fix** Add the dimensions number type as the second type argument of PgHalfVectorBuilderInitial

### Change 17

`PgSelect` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A shared function with a PgSelect parameter that receives a query after where
- **Why** A filtered query outside dynamic mode is not assignable to a PgSelect parameter
- **Fix** Call $dynamic on the query before passing it to the shared function

### Change 18

`PgVarcharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference PgVarcharBuilderInitial with only a name type and an enum type
- **Why** PgVarcharBuilderInitial no longer compiles when the length type is missing
- **Fix** Supply the column length type as the third type argument of PgVarcharBuilderInitial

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

- Look for Custom wrappers that reference PgVectorBuilderInitial with only a column name type
- **Why** PgVectorBuilderInitial with only a column name type no longer compiles
- **Fix** Supply the vector dimensions as the second type argument of PgVectorBuilderInitial

### Change 22

`PreparedQuery.prototype.free` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for Uses of PreparedQuery.prototype.free.
- **Why** PreparedQuery.prototype.free was removed.
- **Fix** Remove the free call, prepared queries no longer need manual freeing

### Change 23

`SQLiteTextBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference SQLiteTextBuilderInitial with only name and enum types
- **Why** SQLiteTextBuilderInitial with only name and enum types no longer compiles
- **Fix** Supply the column length type as the third type argument of SQLiteTextBuilderInitial

### Change 24

`drizzle` applies to `>=0.33.0 <1.0.0`. Checked through `0.45.4`. Guide 4.

- Look for A postgres-js client that is passed to drizzle and also used directly with objects as jsonb parameters
- **Why** After drizzle receives the client, its jsonb serializer returns an object unchanged instead of JSON text
- **Fix** Pass the object through JSON.stringify before giving it to the shared client as a jsonb parameter

### Change 25

`drizzle` applies to `>=0.35.0 <1.0.0`. Checked through `0.45.4`. Guide 5.

- Look for Calls to drizzle that pass an empty object cast to any in place of a driver
- **Why** With the libsql adapter, drizzle throws a TypeError when it receives an empty placeholder object
- **Fix** Create the driverless instance with drizzle.mock() in place of the empty placeholder object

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

`parsers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Code that passes a postgres client to drizzle and also relies on the timestamp entry in its parsers option to produce Date objects
- **Why** The timestamp entry in parsers returns a string after the client is passed to drizzle
- **Fix** A separate postgres client that is not passed to drizzle has a timestamp entry in parsers that produces Date objects

### Change 29

`prepare` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for sql-js code that relies on prepare creating the database statement immediately
- **Why** The prepare call on a sql-js query no longer creates a database statement
- **Fix** Code that depends on the database statement can wait for execution of the query returned by prepare

### Change 30

`serializers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Date objects used as timestamp parameters on a Postgres client that is also passed to drizzle
- **Why** The timestamp entry in serializers returns a Date object unchanged once the client has been passed to drizzle
- **Fix** Timestamp parameters on the shared client need to be strings before they reach serializers

### Change 31

`timestamp` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for timestamp columns with withTimezone whose mapped driver value is checked for a UTC date string suffix
- **Why** The mapped driver value of a timestamp column with withTimezone no longer has the UTC date string suffix
- **Fix** Code that reads the mapped driver value of a timestamp column with withTimezone needs to expect the toISOString format

### Change 32

`where` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder that calls where a second time
- **Why** The second where call on a select query builder no longer compiles
- **Fix** The query builder accepts repeated where calls after $dynamic is called on it
