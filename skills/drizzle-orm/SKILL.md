---
name: drizzle-orm
description: Lists tested changes in the npm package drizzle-orm, versions 0.29.0 to 0.45.4, with fixes. Use when writing, reviewing or upgrading code that imports drizzle-orm.
---

# drizzle-orm

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/aa5b8abb-4eb9-4078-b3e7-ae39493a74f2)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 41 of 103 listed changes. See the [official guide](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.29.0) (Guide 1) for details.

## Changes

- [`IndexBuilder.prototype.asc`](#change-1) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.desc`](#change-2) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.nullsFirst`](#change-3) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.nullsLast`](#change-4) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.using`](#change-5) · was removed. · `>=0.31.0 <1.0.0`
- [`PgArray`](#change-6) · rejects a config type that omits the size and baseBuilder members · `>=0.38.0 <1.0.0`
- [`PgArrayBuilder`](#change-7) · rejects a column settings type that lacks the size and element builder fields · `>=0.38.0 <1.0.0`
- [`PgBinaryVector`](#change-8) · rejects a column config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgBinaryVectorBuilder`](#change-9) · rejects a config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgHalfVector`](#change-10) · rejects a column config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgHalfVectorBuilder`](#change-11) · rejects a config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgSelect`](#change-12) · A filtered query outside dynamic mode is not assignable to a PgSelect parameter · `>=0.29.0 <1.0.0`
- [`PgVector`](#change-13) · rejects a column config type that lacks dimensions · `>=0.38.0 <1.0.0`
- [`PgVectorBuilder`](#change-14) · rejects a config type that lacks dimensions · `>=0.38.0 <1.0.0`
- [`PreparedQuery.prototype.free`](#change-15) · was removed. · `>=0.41.0 <1.0.0`
- [`date`](#change-16) · The date array column in a raw SQL result on node-postgres is not decoded into a JavaScript array · `>=0.41.0 <1.0.0`
- [`drizzle`](#change-17) · After drizzle receives the client, its jsonb serializer returns an object unchanged instead of JSON text · `>=0.33.0 <1.0.0`
- [`drizzle`](#change-18) · The json serializer on the client passed to drizzle returns an object instead of JSON text · `>=0.33.0 <1.0.0`
- [`drizzle`](#change-19) · With the libsql adapter, drizzle throws a TypeError when it receives an empty placeholder object · `>=0.35.0 <1.0.0`
- [`drizzle-orm/connect`](#change-20) · The drizzle-orm/connect subpath no longer resolves. · `>=0.35.0 <1.0.0`
- [`interval`](#change-21) · An interval array column in a raw SQL result on node-postgres is not decoded into an array · `>=0.41.0 <1.0.0`
- [`limit`](#change-22) · The second limit call on a select query builder is a type error · `>=0.29.0 <1.0.0`
- [`offset`](#change-23) · The second offset call on a select query builder is a type error · `>=0.29.0 <1.0.0`
- [`parsers`](#change-24) · A Date method call on the parsers result for a timestamp with timezone fails because the result is a string · `>=0.30.0 <1.0.0`
- [`parsers`](#change-25) · The timestamp entry in parsers returns a string after the client is passed to drizzle · `>=0.30.0 <1.0.0`
- [`parsers`](#change-26) · The time entry in parsers returns an unconverted string after the client is passed to drizzle · `>=0.30.0 <1.0.0`
- [`parsers`](#change-27) · After the client is passed to drizzle, its date entry in parsers returns a string, so a Date method call on the result fails with TypeError · `>=0.30.0 <1.0.0`
- [`prepare`](#change-28) · The prepare call on a sql-js query no longer creates a database statement · `>=0.41.0 <1.0.0`
- [`select`](#change-29) · The select query builder type has no having method after having has been called · `>=0.29.0 <1.0.0`
- [`select`](#change-30) · The select query builder type has no orderBy method after orderBy has been called · `>=0.29.0 <1.0.0`
- [`select`](#change-31) · The select query builder type has no groupBy method after groupBy has been called · `>=0.29.0 <1.0.0`
- [`serializers`](#change-32) · The client serializers return a Date object for timestamp with time zone where they returned a string · `>=0.30.0 <1.0.0`
- [`serializers`](#change-33) · The serializers entry for the date type returns a Date object unchanged after drizzle receives the client · `>=0.30.0 <1.0.0`
- [`serializers`](#change-34) · The serializers entry for the time type returns its input unchanged after Drizzle receives the client · `>=0.30.0 <1.0.0`
- [`serializers`](#change-35) · The timestamp entry in serializers returns a Date object unchanged once the client has been passed to drizzle · `>=0.30.0 <1.0.0`
- [`timestamp`](#change-36) · The timestamp array column in the result rows of a SQL string query is no longer an array · `>=0.41.0 <1.0.0`
- [`timestamp`](#change-37) · The mapped driver value of a timestamp column with withTimezone no longer has the UTC date string suffix · `>=0.30.0 <1.0.0`
- [`timestamp_with_timezone`](#change-38) · The timestamp_with_timezone array column in a raw SQL result is not a JavaScript array · `>=0.41.0 <1.0.0`
- [`where`](#change-39) · The result of where no longer has the type of the select query variable outside dynamic mode · `>=0.29.0 <1.0.0`
- [`where`](#change-40) · The second where call on a select query builder no longer compiles · `>=0.29.0 <1.0.0`
- [`where`](#change-41) · The update query builder type has no where method after where has been called · `>=0.29.0 <1.0.0`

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

`PgArray` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrapper types that supply their own config type to PgArray
- **Why** PgArray rejects a config type that omits the size and baseBuilder members
- **Fix** The config type supplied to PgArray needs both the size and baseBuilder members

### Change 7

`PgArrayBuilder` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrapper types that supply their own column settings type to PgArrayBuilder
- **Why** PgArrayBuilder rejects a column settings type that lacks the size and element builder fields
- **Fix** Declare the size and element builder fields on the column settings type supplied to PgArrayBuilder

### Change 8

`PgBinaryVector` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom logic that references PgBinaryVector with a column config type lacking dimensions
- **Why** PgBinaryVector rejects a column config type that has no dimensions property
- **Fix** The column config type given to PgBinaryVector needs a numeric dimensions property

### Change 9

`PgBinaryVectorBuilder` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference PgBinaryVectorBuilder with a config type lacking dimensions
- **Why** PgBinaryVectorBuilder rejects a config type that has no dimensions property
- **Fix** The config type given to PgBinaryVectorBuilder needs a numeric dimensions property

### Change 10

`PgHalfVector` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom logic that references PgHalfVector with a column config type lacking dimensions
- **Why** PgHalfVector rejects a column config type that has no dimensions property
- **Fix** The column config type given to PgHalfVector needs a numeric dimensions property

### Change 11

`PgHalfVectorBuilder` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for Custom wrappers that reference PgHalfVectorBuilder with a config type lacking dimensions
- **Why** PgHalfVectorBuilder rejects a config type that has no dimensions property
- **Fix** The config type given to PgHalfVectorBuilder needs a numeric dimensions property

### Change 12

`PgSelect` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A shared function with a PgSelect parameter that receives a query after where
- **Why** A filtered query outside dynamic mode is not assignable to a PgSelect parameter
- **Fix** Call $dynamic on the query before passing it to the shared function

### Change 13

`PgVector` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for PgVector given a column config type that has no dimensions property
- **Why** PgVector rejects a column config type that lacks dimensions
- **Fix** Add a dimensions property to the column config type passed to PgVector

### Change 14

`PgVectorBuilder` applies to `>=0.38.0 <1.0.0`. Checked through `0.45.4`. Guide 6.

- Look for PgVectorBuilder given a config type that has no dimensions property
- **Why** PgVectorBuilder rejects a config type that lacks dimensions
- **Fix** Add a numeric dimensions property to the config type passed to PgVectorBuilder

### Change 15

`PreparedQuery.prototype.free` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for Uses of PreparedQuery.prototype.free.
- **Why** PreparedQuery.prototype.free was removed.
- **Fix** Remove the free call, prepared queries no longer need manual freeing

### Change 16

`date` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for Raw SQL results on node-postgres where the code reads a date array column as an array
- **Why** The date array column in a raw SQL result on node-postgres is not decoded into a JavaScript array
- **Fix** Read the column through db.select with a date array column, which decodes the value into an array

### Change 17

`drizzle` applies to `>=0.33.0 <1.0.0`. Checked through `0.45.4`. Guide 4.

- Look for A postgres-js client that is passed to drizzle and also used directly with objects as jsonb parameters
- **Why** After drizzle receives the client, its jsonb serializer returns an object unchanged instead of JSON text
- **Fix** Pass the object through JSON.stringify before giving it to the shared client as a jsonb parameter

### Change 18

`drizzle` applies to `>=0.33.0 <1.0.0`. Checked through `0.45.4`. Guide 4.

- Look for A postgres client passed to drizzle and also used directly to write objects to json columns
- **Why** The json serializer on the client passed to drizzle returns an object instead of JSON text
- **Fix** Convert the object with JSON.stringify before the json serializer on the shared client receives it

### Change 19

`drizzle` applies to `>=0.35.0 <1.0.0`. Checked through `0.45.4`. Guide 5.

- Look for Calls to drizzle that pass an empty object cast to any in place of a driver
- **Why** With the libsql adapter, drizzle throws a TypeError when it receives an empty placeholder object
- **Fix** Create the driverless instance with drizzle.mock() in place of the empty placeholder object

### Change 20

`drizzle-orm/connect` applies to `>=0.35.0 <1.0.0`. Checked through `0.45.4`. Guide 5.

- Look for Imports of drizzle-orm/connect.
- **Why** The drizzle-orm/connect subpath no longer resolves.
- **Fix** drizzle from the driver subpath, such as drizzle-orm/node-postgres, with a connection string or a connection option

### Change 21

`interval` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for Code on node-postgres that treats an interval array column in a raw SQL result as an array
- **Why** An interval array column in a raw SQL result on node-postgres is not decoded into an array
- **Fix** Read the column through db.select with an interval array column, which decodes the value into an array

### Change 22

`limit` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder that calls limit more than once
- **Why** The second limit call on a select query builder is a type error
- **Fix** Call $dynamic on the query builder before calling limit repeatedly

### Change 23

`offset` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder that calls offset more than once
- **Why** The second offset call on a select query builder is a type error
- **Fix** Call $dynamic on the query builder before calling offset repeatedly

### Change 24

`parsers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Date method calls on values returned by client.options.parsers for timestamps with timezone after the client is passed to Drizzle
- **Why** A Date method call on the parsers result for a timestamp with timezone fails because the result is a string
- **Fix** The returned string needs conversion to a Date through a timestamp column before Date methods are called

### Change 25

`parsers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Code that passes a postgres client to drizzle and also relies on the timestamp entry in its parsers option to produce Date objects
- **Why** The timestamp entry in parsers returns a string after the client is passed to drizzle
- **Fix** A separate postgres client that is not passed to drizzle has a timestamp entry in parsers that produces Date objects

### Change 26

`parsers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for A postgres client with a custom time entry in parsers that is passed to drizzle
- **Why** The time entry in parsers returns an unconverted string after the client is passed to drizzle
- **Fix** Convert the time string in the calling code after the parsers entry returns it

### Change 27

`parsers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Code that passes a postgres client to drizzle and also treats dates parsed by that client as Date objects
- **Why** After the client is passed to drizzle, its date entry in parsers returns a string, so a Date method call on the result fails with TypeError
- **Fix** Date values read from the client need conversion from string to Date before any Date method call, which a date column in date mode can do

### Change 28

`prepare` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for sql-js code that relies on prepare creating the database statement immediately
- **Why** The prepare call on a sql-js query no longer creates a database statement
- **Fix** Code that depends on the database statement can wait for execution of the query returned by prepare

### Change 29

`select` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder on which having is called more than once
- **Why** The select query builder type has no having method after having has been called
- **Fix** Call $dynamic on the select query builder before the repeated having calls

### Change 30

`select` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder on which orderBy is called more than once
- **Why** The select query builder type has no orderBy method after orderBy has been called
- **Fix** Call $dynamic on the select query builder before the repeated orderBy calls

### Change 31

`select` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder on which groupBy is called more than once
- **Why** The select query builder type has no groupBy method after groupBy has been called
- **Fix** Call $dynamic on the select query builder before the repeated groupBy calls

### Change 32

`serializers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Date objects given to the client serializers for timestamp with time zone after the client is passed to drizzle
- **Why** The client serializers return a Date object for timestamp with time zone where they returned a string
- **Fix** The caller can convert the Date with toISOString so that the client serializers receive a string

### Change 33

`serializers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Date objects passed to the serializers entry for the date type on a client already given to drizzle
- **Why** The serializers entry for the date type returns a Date object unchanged after drizzle receives the client
- **Fix** The serializers entry for the date type returns a string when the caller supplies the toISOString result of the Date object

### Change 34

`serializers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for A postgres client with a custom time serializer in its options that is given to Drizzle
- **Why** The serializers entry for the time type returns its input unchanged after Drizzle receives the client
- **Fix** The caller can format the time value as a string before the serializers entry receives it

### Change 35

`serializers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Date objects used as timestamp parameters on a Postgres client that is also passed to drizzle
- **Why** The timestamp entry in serializers returns a Date object unchanged once the client has been passed to drizzle
- **Fix** Timestamp parameters on the shared client need to be strings before they reach serializers

### Change 36

`timestamp` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for SQL string queries on the node-postgres driver whose result rows have a timestamp array column used as an array
- **Why** The timestamp array column in the result rows of a SQL string query is no longer an array
- **Fix** Read the column through db.select with a timestamp array column, which decodes the value into an array

### Change 37

`timestamp` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for timestamp columns with withTimezone whose mapped driver value is checked for a UTC date string suffix
- **Why** The mapped driver value of a timestamp column with withTimezone no longer has the UTC date string suffix
- **Fix** Code that reads the mapped driver value of a timestamp column with withTimezone needs to expect the toISOString format

### Change 38

`timestamp_with_timezone` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for SQL string queries on node-postgres that read a timestamp with time zone array column as a JavaScript array
- **Why** The timestamp_with_timezone array column in a raw SQL result is not a JavaScript array
- **Fix** Read the column through a typed select on a table that declares it as a timestamp array with the withTimezone option

### Change 39

`where` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A let variable holding a select query that is reassigned to the result of where
- **Why** The result of where no longer has the type of the select query variable outside dynamic mode
- **Fix** Call $dynamic on the select query before storing it in the variable that is reassigned

### Change 40

`where` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder that calls where a second time
- **Why** The second where call on a select query builder no longer compiles
- **Fix** The query builder accepts repeated where calls after $dynamic is called on it

### Change 41

`where` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for An update query builder on which where is called more than once
- **Why** The update query builder type has no where method after where has been called
- **Fix** Call $dynamic on the update query builder before the repeated where calls
