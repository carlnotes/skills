---
name: drizzle-orm
description: Lists tested changes in the npm package drizzle-orm, versions 0.29.0 to 0.45.4, with fixes. Use when writing, reviewing or upgrading code that imports drizzle-orm.
---

# drizzle-orm

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/aa5b8abb-4eb9-4078-b3e7-ae39493a74f2)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 49 of 121 listed changes. See the [official guide](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.29.0) (Guide 1) for details.

## Changes

- [`IndexBuilder.prototype.asc`](references/changes-1.md#change-1) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.desc`](references/changes-1.md#change-2) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.nullsFirst`](references/changes-1.md#change-3) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.nullsLast`](references/changes-1.md#change-4) · was removed. · `>=0.31.0 <1.0.0`
- [`IndexBuilder.prototype.using`](references/changes-1.md#change-5) · was removed. · `>=0.31.0 <1.0.0`
- [`MySqlCharBuilderInitial`](references/changes-1.md#change-6) · fails to compile when the column length type is missing · `>=0.38.0 <1.0.0`
- [`MySqlVarCharBuilderInitial`](references/changes-1.md#change-7) · fails to compile when the column length type is missing · `>=0.38.0 <1.0.0`
- [`PgArray`](references/changes-1.md#change-8) · rejects a config type that omits the size and baseBuilder members · `>=0.38.0 <1.0.0`
- [`PgArrayBuilder`](references/changes-1.md#change-9) · rejects a column settings type that lacks the size and element builder fields · `>=0.38.0 <1.0.0`
- [`PgBinaryVector`](references/changes-1.md#change-10) · rejects a column config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgBinaryVectorBuilder`](references/changes-1.md#change-11) · rejects a config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgBinaryVectorBuilderInitial`](references/changes-1.md#change-12) · with only a column name type no longer compiles · `>=0.38.0 <1.0.0`
- [`PgCharBuilderInitial`](references/changes-1.md#change-13) · fails to compile when the column length type is missing · `>=0.38.0 <1.0.0`
- [`PgHalfVector`](references/changes-1.md#change-14) · rejects a column config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgHalfVectorBuilder`](references/changes-1.md#change-15) · rejects a config type that has no dimensions property · `>=0.38.0 <1.0.0`
- [`PgHalfVectorBuilderInitial`](references/changes-1.md#change-16) · with only a column name type no longer compiles · `>=0.38.0 <1.0.0`
- [`PgSelect`](references/changes-1.md#change-17) · A filtered query outside dynamic mode is not assignable to a PgSelect parameter · `>=0.29.0 <1.0.0`
- [`PgVarcharBuilderInitial`](references/changes-1.md#change-18) · fails to compile when the column length type is missing · `>=0.38.0 <1.0.0`
- [`PgVector`](references/changes-1.md#change-19) · rejects a column config type that lacks dimensions · `>=0.38.0 <1.0.0`
- [`PgVectorBuilder`](references/changes-1.md#change-20) · rejects a config type that lacks dimensions · `>=0.38.0 <1.0.0`
- [`PgVectorBuilderInitial`](references/changes-1.md#change-21) · with a single type argument fails to compile · `>=0.38.0 <1.0.0`
- [`PreparedQuery.prototype.free`](references/changes-1.md#change-22) · was removed. · `>=0.41.0 <1.0.0`
- [`SQLiteTextBuilderInitial`](references/changes-1.md#change-23) · with two type arguments fails to compile · `>=0.38.0 <1.0.0`
- [`date`](references/changes-1.md#change-24) · The date array column in a raw SQL result on node-postgres is not decoded into a JavaScript array · `>=0.41.0 <1.0.0`
- [`drizzle`](references/changes-1.md#change-25) · After drizzle receives the client, its jsonb serializer returns an object unchanged instead of JSON text · `>=0.33.0 <1.0.0`
- [`drizzle`](references/changes-1.md#change-26) · The json serializer on the client passed to drizzle returns an object instead of JSON text · `>=0.33.0 <1.0.0`
- [`drizzle`](references/changes-1.md#change-27) · With the libsql adapter, drizzle throws a TypeError when it receives an empty placeholder object · `>=0.35.0 <1.0.0`
- [`drizzle-orm/connect`](references/changes-1.md#change-28) · The drizzle-orm/connect subpath no longer resolves. · `>=0.35.0 <1.0.0`
- [`interval`](references/changes-1.md#change-29) · An interval array column in a raw SQL result on node-postgres is not decoded into an array · `>=0.41.0 <1.0.0`
- [`limit`](references/changes-1.md#change-30) · The second limit call on a select query builder is a type error · `>=0.29.0 <1.0.0`
- [`offset`](references/changes-1.md#change-31) · The second offset call on a select query builder is a type error · `>=0.29.0 <1.0.0`
- [`parsers`](references/changes-1.md#change-32) · A Date method call on the parsers result for a timestamp with timezone fails because the result is a string · `>=0.30.0 <1.0.0`
- [`parsers`](references/changes-2.md#change-33) · The timestamp entry in parsers returns a string after the client is passed to drizzle · `>=0.30.0 <1.0.0`
- [`parsers`](references/changes-2.md#change-34) · The time entry in parsers returns an unconverted string after the client is passed to drizzle · `>=0.30.0 <1.0.0`
- [`parsers`](references/changes-2.md#change-35) · After the client is passed to drizzle, its date entry in parsers returns a string, so a Date method call on the result fails with TypeError · `>=0.30.0 <1.0.0`
- [`prepare`](references/changes-2.md#change-36) · The prepare call on a sql-js query no longer creates a database statement · `>=0.41.0 <1.0.0`
- [`select`](references/changes-2.md#change-37) · The select query builder type has no having method after having has been called · `>=0.29.0 <1.0.0`
- [`select`](references/changes-2.md#change-38) · The select query builder type has no orderBy method after orderBy has been called · `>=0.29.0 <1.0.0`
- [`select`](references/changes-2.md#change-39) · The select query builder type has no groupBy method after groupBy has been called · `>=0.29.0 <1.0.0`
- [`serializers`](references/changes-2.md#change-40) · The client serializers return a Date object for timestamp with time zone where they returned a string · `>=0.30.0 <1.0.0`
- [`serializers`](references/changes-2.md#change-41) · The serializers entry for the date type returns a Date object unchanged after drizzle receives the client · `>=0.30.0 <1.0.0`
- [`serializers`](references/changes-2.md#change-42) · The serializers entry for the time type returns its input unchanged after Drizzle receives the client · `>=0.30.0 <1.0.0`
- [`serializers`](references/changes-2.md#change-43) · The timestamp entry in serializers returns a Date object unchanged once the client has been passed to drizzle · `>=0.30.0 <1.0.0`
- [`timestamp`](references/changes-2.md#change-44) · The timestamp array column in the result rows of a SQL string query is no longer an array · `>=0.41.0 <1.0.0`
- [`timestamp`](references/changes-2.md#change-45) · The mapped driver value of a timestamp column with withTimezone no longer has the UTC date string suffix · `>=0.30.0 <1.0.0`
- [`timestamp_with_timezone`](references/changes-2.md#change-46) · The timestamp_with_timezone array column in a raw SQL result is not a JavaScript array · `>=0.41.0 <1.0.0`
- [`where`](references/changes-2.md#change-47) · The result of where no longer has the type of the select query variable outside dynamic mode · `>=0.29.0 <1.0.0`
- [`where`](references/changes-2.md#change-48) · The second where call on a select query builder no longer compiles · `>=0.29.0 <1.0.0`
- [`where`](references/changes-2.md#change-49) · The update query builder type has no where method after where has been called · `>=0.29.0 <1.0.0`

## Other guides

[Guide 2](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.30.0) · [Guide 3](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.31.0) · [Guide 4](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.33.0)
[Guide 5](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.35.0) · [Guide 6](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.38.0) · [Guide 7](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.41.0)
