---
name: drizzle-orm
description: Lists tested changes in the npm package drizzle-orm, versions 0.38.0 to 0.45.4, with fixes. Use when writing, reviewing or upgrading code that imports drizzle-orm.
---

# drizzle-orm

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/aa5b8abb-4eb9-4078-b3e7-ae39493a74f2)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 17 of 55 listed changes. See the [official guide](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.38.0) (Guide 1) for details.

## Changes

- [`MySqlCharBuilderInitial`](#change-1) · no longer compiles when the column length type is missing · `>=0.38.0 <1.0.0`
- [`MySqlVarCharBuilderInitial`](#change-2) · no longer compiles when the column length type is missing · `>=0.38.0 <1.0.0`
- [`PgBinaryVector`](#change-3) · rejects a column config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgBinaryVectorBuilder`](#change-4) · rejects a config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgBinaryVectorBuilderInitial`](#change-5) · with only a column name type no longer compiles · `>=0.38.0 <1.0.0`
- [`PgCharBuilderInitial`](#change-6) · no longer compiles when the column length type is missing · `>=0.38.0 <1.0.0`
- [`PgHalfVector`](#change-7) · rejects a column config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgHalfVectorBuilder`](#change-8) · rejects a config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgHalfVectorBuilderInitial`](#change-9) · with only a column name type no longer compiles · `>=0.38.0 <1.0.0`
- [`PgVarcharBuilderInitial`](#change-10) · no longer compiles when the column length type is missing · `>=0.38.0 <1.0.0`
- [`PgVector`](#change-11) · rejects a column config type that lacks dimensions · `>=0.38.0 <1.0.0`
- [`PgVectorBuilder`](#change-12) · rejects a config type that lacks dimensions · `>=0.38.0 <1.0.0`
- [`PgVectorBuilderInitial`](#change-13) · with one type argument no longer compiles · `>=0.38.0 <1.0.0`
- [`PreparedQuery.prototype.free`](#change-14) · was removed. · `>=0.41.0 <1.0.0`
- [`SQLiteTextBuilderInitial`](#change-15) · with two type arguments no longer compiles · `>=0.38.0 <1.0.0`
- [`prepare`](#change-16) · The prepare call on a sql-js query no longer creates a database statement · `>=0.41.0 <1.0.0`
- [`supportBigNumbers`](#change-17) · A mysql2 driver created from a connection string now has supportBigNumbers enabled · `>=0.41.0 <1.0.0`

## Other guides

[Guide 2](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.41.0)

### Change 1

`MySqlCharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for MySqlCharBuilderInitial annotations with only a name type and an enum type
- **Why** MySqlCharBuilderInitial no longer compiles when the column length type is missing
- **Fix** The MySqlCharBuilderInitial annotation needs the column length type as its last type parameter

### Change 2

`MySqlVarCharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for MySqlVarCharBuilderInitial annotations with only a name type and an enum type
- **Why** MySqlVarCharBuilderInitial no longer compiles when the column length type is missing
- **Fix** The MySqlVarCharBuilderInitial annotation needs the column length type as its last type parameter

### Change 3

`PgBinaryVector` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for Custom logic that references PgBinaryVector with a column config type lacking dimensions
- **Why** PgBinaryVector rejects a column config type that has no dimensions property
- **Fix** The column config type given to PgBinaryVector needs a numeric dimensions property

### Change 4

`PgBinaryVectorBuilder` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for Custom wrappers that reference PgBinaryVectorBuilder with a config type lacking dimensions
- **Why** PgBinaryVectorBuilder rejects a config type that has no dimensions property
- **Fix** The config type given to PgBinaryVectorBuilder needs a numeric dimensions property

### Change 5

`PgBinaryVectorBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for Custom wrappers that reference PgBinaryVectorBuilderInitial with only a column name type
- **Why** PgBinaryVectorBuilderInitial with only a column name type no longer compiles
- **Fix** The PgBinaryVectorBuilderInitial reference needs a dimensions type after the column name type

### Change 6

`PgCharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for PgCharBuilderInitial annotations with only a name type and an enum type
- **Why** PgCharBuilderInitial no longer compiles when the column length type is missing
- **Fix** The PgCharBuilderInitial annotation needs the column length type as its last type parameter

### Change 7

`PgHalfVector` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for Custom logic that references PgHalfVector with a column config type lacking dimensions
- **Why** PgHalfVector rejects a column config type that has no dimensions property
- **Fix** The column config type given to PgHalfVector needs a numeric dimensions property

### Change 8

`PgHalfVectorBuilder` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for Custom wrappers that reference PgHalfVectorBuilder with a config type lacking dimensions
- **Why** PgHalfVectorBuilder rejects a config type that has no dimensions property
- **Fix** The config type given to PgHalfVectorBuilder needs a numeric dimensions property

### Change 9

`PgHalfVectorBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for Custom wrappers that reference PgHalfVectorBuilderInitial with only a column name type
- **Why** PgHalfVectorBuilderInitial with only a column name type no longer compiles
- **Fix** The PgHalfVectorBuilderInitial reference needs a dimensions type after the column name type

### Change 10

`PgVarcharBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for PgVarcharBuilderInitial annotations with only a name type and an enum type
- **Why** PgVarcharBuilderInitial no longer compiles when the column length type is missing
- **Fix** The PgVarcharBuilderInitial annotation needs the column length type as its last type parameter

### Change 11

`PgVector` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for PgVector given a column config type that has no dimensions property
- **Why** PgVector rejects a column config type that lacks dimensions
- **Fix** Add a dimensions property to the column config type passed to PgVector

### Change 12

`PgVectorBuilder` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for PgVectorBuilder given a config type that has no dimensions property
- **Why** PgVectorBuilder rejects a config type that lacks dimensions
- **Fix** Add a numeric dimensions property to the config type passed to PgVectorBuilder

### Change 13

`PgVectorBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for PgVectorBuilderInitial written with only a column name type argument
- **Why** PgVectorBuilderInitial with one type argument no longer compiles
- **Fix** Add the vector dimensions as the second type argument of PgVectorBuilderInitial

### Change 14

`PreparedQuery.prototype.free` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Uses of PreparedQuery.prototype.free.
- **Why** PreparedQuery.prototype.free was removed.
- **Fix** Remove the free call, prepared queries no longer need manual freeing

### Change 15

`SQLiteTextBuilderInitial` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for SQLiteTextBuilderInitial written with only name and enum type arguments
- **Why** SQLiteTextBuilderInitial with two type arguments no longer compiles
- **Fix** Add the text length as the third type argument of SQLiteTextBuilderInitial

### Change 16

`prepare` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for sql-js code that relies on prepare creating the database statement immediately
- **Why** The prepare call on a sql-js query no longer creates a database statement
- **Fix** Code that depends on the database statement can wait for execution of the query returned by prepare

### Change 17

`supportBigNumbers` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for mysql2 drizzle instances created from a connection string without choosing supportBigNumbers
- **Why** A mysql2 driver created from a connection string now has supportBigNumbers enabled
- **Fix** Pass a connection object with supportBigNumbers set to false to keep the option disabled
