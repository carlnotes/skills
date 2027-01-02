---
name: go-github-com-redis-go-redis-v9-1vj84pk
description: Lists tested changes in the go package github.com/redis/go-redis/v9, versions v9.8.0 to v9.24.1, with fixes. Use when writing, reviewing or upgrading code that imports github.com/redis/go-redis/v9.
---

# github.com/redis/go-redis/v9

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/54a590ea-8bca-4277-8354-8f0f03f906af)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 14 of 485 listed changes. See the [official guide](https://github.com/redis/go-redis/releases/tag/v9.18.0) (Guide 1) for details.

## Changes

- [`DIALECT`](#change-1) · FTAggregateQuery includes DIALECT 2 in its result when DialectVersion is unset · `>=v9.8.0 <v9.17.2`
- [`DIALECT`](#change-2) · FTAggregateQuery now appends DIALECT 2 to the aggregation arguments when DialectVersion is unset · `>=v9.8.0 <v9.14.0`
- [`LimitOffset`](#change-3) · FTSearchWithArgs puts a limit of 10 in the query when LimitOffset is set and Limit is 0 · `>=v9.24.0 <v10.0.0`
- [`ParseClusterURL`](#change-4) · returns an error for a negative dialer_retry_timeout · `>=v9.24.0 <v10.0.0`
- [`ParseFailoverURL`](#change-5) · returns an error for a plain-second read_timeout that overflows int64 nanoseconds · `>=v9.24.0 <v10.0.0`
- [`ParseFailoverURL`](#change-6) · returns an error for a negative database number in the URL path · `>=v9.24.0 <v10.0.0`
- [`ParseFailoverURL`](#change-7) · returns an error for a negative dialer_retry_timeout · `>=v9.24.0 <v10.0.0`
- [`ParseURL`](#change-8) · returns an out of range error for a read_timeout in plain seconds that overflows int64 nanoseconds · `>=v9.24.0 <v10.0.0`
- [`ReadTimeout`](#change-9) · A client without an explicit ReadTimeout now gets a default of 5s instead of 3s · `>=v9.22.0 <v10.0.0`
- [`WaitAOF`](#change-10) · The result of WaitAOF is no longer assignable to *IntCmd · `>=v9.22.0 <v10.0.0`
- [`WriteTimeout`](#change-11) · A client without an explicit WriteTimeout now gets a default of 5s instead of 3s · `>=v9.22.0 <v10.0.0`
- [`minimum`](#change-12) · The minimum runtime version is 1.26. · `>=v9.23.0 <v10.0.0`
- [`minimum`](#change-13) · The minimum runtime version is 1.21. · `>=v9.18.0 <v9.19.0`
- [`minimum`](#change-14) · The minimum runtime version is 1.24. · `>=v9.19.0 <v9.23.0`

## Other guides

[Guide 2](https://github.com/redis/go-redis/releases/tag/v9.19.0) · [Guide 3](https://github.com/redis/go-redis/releases/tag/v9.22.0) · [Guide 4](https://github.com/redis/go-redis/releases/tag/v9.23.0)
[Guide 5](https://github.com/redis/go-redis/releases/tag/v9.24.0) · [Guide 6](https://github.com/redis/go-redis/releases/tag/v9.8.0)

### Change 1

`DIALECT` applies to `>=v9.8.0 <v9.17.2`. Checked through `v9.17.1`. Guide 6.

- Look for FTAggregateQuery calls with FTAggregateOptions that leave DialectVersion unset
- **Why** FTAggregateQuery includes DIALECT 2 in its result when DialectVersion is unset
- **Fix** An explicit DialectVersion in FTAggregateOptions keeps the DIALECT version that the query was written for

### Change 2

`DIALECT` applies to `>=v9.8.0 <v9.14.0`. Checked through `v9.13.0`. Guide 6.

- Look for FTAggregateQuery calls whose FTAggregateOptions leave DialectVersion unset
- **Why** FTAggregateQuery now appends DIALECT 2 to the aggregation arguments when DialectVersion is unset
- **Fix** Set DialectVersion in FTAggregateOptions to the DIALECT the query was written for

### Change 3

`LimitOffset` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 5.

- Look for FTSearchOptions values that set LimitOffset and leave Limit at 0
- **Why** FTSearchWithArgs puts a limit of 10 in the query when LimitOffset is set and Limit is 0
- **Fix** Set CountOnly in FTSearchOptions where the search should return no documents

### Change 4

`ParseClusterURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 5.

- Look for ParseClusterURL calls whose URL sets a negative dialer_retry_timeout
- **Why** ParseClusterURL returns an error for a negative dialer_retry_timeout
- **Fix** Set dialer_retry_timeout to 0 for no delay, or omit it for the default 100 ms delay

### Change 5

`ParseFailoverURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 5.

- Look for ParseFailoverURL calls whose URL sets a very large duration as plain seconds
- **Why** ParseFailoverURL returns an error for a plain-second read_timeout that overflows int64 nanoseconds
- **Fix** Use a read_timeout in seconds that fits in int64 nanoseconds

### Change 6

`ParseFailoverURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 5.

- Look for ParseFailoverURL calls whose URL path holds a negative database number
- **Why** ParseFailoverURL returns an error for a negative database number in the URL path
- **Fix** Use a database number of zero or higher in the URL passed to ParseFailoverURL

### Change 7

`ParseFailoverURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 5.

- Look for ParseFailoverURL calls whose URL sets a negative dialer_retry_timeout
- **Why** ParseFailoverURL returns an error for a negative dialer_retry_timeout
- **Fix** Set dialer_retry_timeout to 0 for no delay, or omit it for the default 100 ms delay

### Change 8

`ParseURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 5.

- Look for ParseURL calls whose URL sets read_timeout to a very large number of plain seconds
- **Why** ParseURL returns an out of range error for a read_timeout in plain seconds that overflows int64 nanoseconds
- **Fix** Use a read_timeout in seconds that fits in int64 nanoseconds

### Change 9

`ReadTimeout` applies to `>=v9.22.0 <v10.0.0`. Checked through `v9.24.1`. Guide 3.

- Look for Clients built with NewClient whose Options leave ReadTimeout unset
- **Why** A client without an explicit ReadTimeout now gets a default of 5s instead of 3s
- **Fix** Set ReadTimeout in Options to the read limit the application needs

### Change 10

`WaitAOF` applies to `>=v9.22.0 <v10.0.0`. Checked through `v9.24.1`. Guide 3.

- Look for Calls to WaitAOF whose result is stored or passed as *IntCmd
- **Why** The result of WaitAOF is no longer assignable to *IntCmd
- **Fix** Change the type that holds the WaitAOF result to *IntSliceCmd

### Change 11

`WriteTimeout` applies to `>=v9.22.0 <v10.0.0`. Checked through `v9.24.1`. Guide 3.

- Look for Clients built with NewClient whose Options leave WriteTimeout unset
- **Why** A client without an explicit WriteTimeout now gets a default of 5s instead of 3s
- **Fix** Set WriteTimeout in Options to the write limit the application needs

### Change 12

`minimum` applies to `>=v9.23.0 <v10.0.0`. Checked through `v9.24.1`. Guide 4.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.26.
- **Fix** Use a runtime that meets the version requirement.

### Change 13

`minimum` applies to `>=v9.18.0 <v9.19.0`. Checked through `v9.18.0`. Guide 1.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.21.
- **Fix** Use a runtime that meets the version requirement.

### Change 14

`minimum` applies to `>=v9.19.0 <v9.23.0`. Checked through `v9.22.0`. Guide 2.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.24.
- **Fix** Use a runtime that meets the version requirement.
