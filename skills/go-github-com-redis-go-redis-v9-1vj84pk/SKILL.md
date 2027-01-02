---
name: go-github-com-redis-go-redis-v9-1vj84pk
description: Lists tested changes in the go package github.com/redis/go-redis/v9, versions v9.0.3 to v9.24.1, with fixes. Use when writing, reviewing or upgrading code that imports github.com/redis/go-redis/v9.
---

# github.com/redis/go-redis/v9

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/54a590ea-8bca-4277-8354-8f0f03f906af)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 27 of 494 listed changes. See the [official guide](https://github.com/redis/go-redis/releases/tag/v9.0.3) (Guide 1) for details.

## Changes

- [`DIALECT`](#change-1) · FTSpellCheckWithArgs includes DIALECT 2 in its arguments when Dialect is unset · `>=v9.8.0 <v10.0.0`
- [`DIALECT`](#change-2) · FTAggregateWithArgs includes DIALECT 2 in its arguments when DialectVersion is unset · `>=v9.8.0 <v10.0.0`
- [`DIALECT`](#change-3) · FTAggregateQuery now appends DIALECT 2 to the aggregation arguments when DialectVersion is unset · `>=v9.8.0 <v10.0.0`
- [`FTHybridWithArgs`](#change-4) · counts Window among the COMBINE LINEAR parameters · `>=v9.24.0 <v10.0.0`
- [`LimitOffset`](#change-5) · FTSearchWithArgs puts a limit of 10 in the query when LimitOffset is set and Limit is 0 · `>=v9.24.0 <v10.0.0`
- [`ListElementCmd`](#change-6) · was removed. · `>=v9.0.3 <v10.0.0`
- [`ParseClusterURL`](#change-7) · returns an error for a negative write_buffer_size · `>=v9.24.0 <v10.0.0`
- [`ParseClusterURL`](#change-8) · returns an error for a negative dialer_retry_timeout · `>=v9.24.0 <v10.0.0`
- [`ParseClusterURL`](#change-9) · returns an error for a negative read_buffer_size · `>=v9.24.0 <v10.0.0`
- [`ParseFailoverURL`](#change-10) · returns an error for a plain-second duration that overflows int64 nanoseconds · `>=v9.24.0 <v10.0.0`
- [`ParseFailoverURL`](#change-11) · returns an error for a negative database number · `>=v9.24.0 <v10.0.0`
- [`ParseFailoverURL`](#change-12) · returns an error for a negative read_buffer_size · `>=v9.24.0 <v10.0.0`
- [`ParseFailoverURL`](#change-13) · returns an error for a negative dialer_retry_timeout · `>=v9.24.0 <v10.0.0`
- [`ParseFailoverURL`](#change-14) · returns an error for a negative write_buffer_size · `>=v9.24.0 <v10.0.0`
- [`ParseURL`](#change-15) · returns an error for a negative dialer_retry_timeout · `>=v9.24.0 <v10.0.0`
- [`ParseURL`](#change-16) · returns an error for a plain-second duration that overflows int64 nanoseconds · `>=v9.24.0 <v10.0.0`
- [`ParseURL`](#change-17) · returns an error for a URL with a negative database number · `>=v9.24.0 <v10.0.0`
- [`ParseURL`](#change-18) · returns an error for a negative read_buffer_size · `>=v9.24.0 <v10.0.0`
- [`ParseURL`](#change-19) · returns an error for a negative write_buffer_size · `>=v9.24.0 <v10.0.0`
- [`PipelinePoolSize`](#change-20) · A client created without PipelinePoolSize now reports a positive pipeline pool size in its Options · `>=v9.23.0 <v10.0.0`
- [`ReadTimeout`](#change-21) · A client without an explicit ReadTimeout now gets a default of 5s instead of 3s · `>=v9.22.0 <v10.0.0`
- [`WaitAOF`](#change-22) · The result of WaitAOF is no longer assignable to *IntCmd · `>=v9.22.0 <v10.0.0`
- [`WithArgs`](#change-23) · CFReserveArgs is undefined on Client after the suffix for probabilistic commands changed to WithArgs · `>=v9.2.0 <v10.0.0`
- [`WriteTimeout`](#change-24) · A client without an explicit WriteTimeout now gets a default of 5s instead of 3s · `>=v9.22.0 <v10.0.0`
- [`minimum`](#change-25) · The minimum runtime version is 1.26. · `>=v9.23.0 <v10.0.0`
- [`minimum`](#change-26) · The minimum runtime version is 1.21. · `>=v9.18.0 <v9.19.0`
- [`minimum`](#change-27) · The minimum runtime version is 1.24. · `>=v9.19.0 <v9.23.0`

## Other guides

[Guide 2](https://github.com/redis/go-redis/releases/tag/v9.18.0) · [Guide 3](https://github.com/redis/go-redis/releases/tag/v9.19.0) · [Guide 4](https://github.com/redis/go-redis/releases/tag/v9.2.0)
[Guide 5](https://github.com/redis/go-redis/releases/tag/v9.22.0) · [Guide 6](https://github.com/redis/go-redis/releases/tag/v9.23.0) · [Guide 7](https://github.com/redis/go-redis/releases/tag/v9.24.0)
[Guide 8](https://github.com/redis/go-redis/releases/tag/v9.8.0)

### Change 1

`DIALECT` applies to `>=v9.8.0 <v10.0.0`. Checked through `v9.24.1`. Guide 8.

- Look for FTSpellCheckWithArgs calls where FTSpellCheckOptions has no Dialect value
- **Why** FTSpellCheckWithArgs includes DIALECT 2 in its arguments when Dialect is unset
- **Fix** An explicit Dialect value in FTSpellCheckOptions selects the DIALECT version the query was written for

### Change 2

`DIALECT` applies to `>=v9.8.0 <v10.0.0`. Checked through `v9.24.1`. Guide 8.

- Look for FTAggregateWithArgs calls with FTAggregateOptions that leave DialectVersion unset
- **Why** FTAggregateWithArgs includes DIALECT 2 in its arguments when DialectVersion is unset
- **Fix** An explicit DialectVersion in FTAggregateOptions keeps the DIALECT version that the query was written for

### Change 3

`DIALECT` applies to `>=v9.8.0 <v10.0.0`. Checked through `v9.24.1`. Guide 8.

- Look for FTAggregateQuery calls whose FTAggregateOptions leave DialectVersion unset
- **Why** FTAggregateQuery now appends DIALECT 2 to the aggregation arguments when DialectVersion is unset
- **Fix** Set DialectVersion in FTAggregateOptions to the DIALECT the query was written for

### Change 4

`FTHybridWithArgs` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for FTHybridWithArgs calls that set Window in a LINEAR Combine option
- **Why** FTHybridWithArgs counts Window among the COMBINE LINEAR parameters
- **Fix** Leave Window out of the LINEAR Combine option where the query should not carry it

### Change 5

`LimitOffset` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for FTSearchOptions values that set LimitOffset and leave Limit at 0
- **Why** FTSearchWithArgs puts a limit of 10 in the query when LimitOffset is set and Limit is 0
- **Fix** Set CountOnly in FTSearchOptions where the search should return no documents

### Change 6

`ListElementCmd` applies to `>=v9.0.3 <v10.0.0`. Checked through `v9.24.1`. Guide 1.

- Look for Uses of ListElementCmd.
- **Why** ListElementCmd was removed.
- **Fix** Remove this reference from affected code.

### Change 7

`ParseClusterURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseClusterURL calls whose URL sets a negative write_buffer_size
- **Why** ParseClusterURL returns an error for a negative write_buffer_size
- **Fix** Set write_buffer_size to a positive size in the URL

### Change 8

`ParseClusterURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseClusterURL calls whose URL sets a negative dialer_retry_timeout
- **Why** ParseClusterURL returns an error for a negative dialer_retry_timeout
- **Fix** Set dialer_retry_timeout to 0 for no delay, or omit it for the default 100 ms delay

### Change 9

`ParseClusterURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseClusterURL calls whose URL sets a negative read_buffer_size
- **Why** ParseClusterURL returns an error for a negative read_buffer_size
- **Fix** Set read_buffer_size to a positive size in the URL

### Change 10

`ParseFailoverURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseFailoverURL calls whose URL sets a very large duration as plain seconds
- **Why** ParseFailoverURL returns an error for a plain-second duration that overflows int64 nanoseconds
- **Fix** Use a duration in seconds that fits in int64 nanoseconds

### Change 11

`ParseFailoverURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseFailoverURL calls whose URL contains a negative database number
- **Why** ParseFailoverURL returns an error for a negative database number
- **Fix** Use a database number of zero or higher in the URL

### Change 12

`ParseFailoverURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseFailoverURL calls whose URL sets a negative read_buffer_size
- **Why** ParseFailoverURL returns an error for a negative read_buffer_size
- **Fix** Set read_buffer_size to a positive size in the URL

### Change 13

`ParseFailoverURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseFailoverURL calls whose URL sets a negative dialer_retry_timeout
- **Why** ParseFailoverURL returns an error for a negative dialer_retry_timeout
- **Fix** Set dialer_retry_timeout to 0 for no delay, or omit it for the default 100 ms delay

### Change 14

`ParseFailoverURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseFailoverURL calls whose URL sets a negative write_buffer_size
- **Why** ParseFailoverURL returns an error for a negative write_buffer_size
- **Fix** Set write_buffer_size to a positive size in the URL

### Change 15

`ParseURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseURL calls whose URL sets a negative dialer_retry_timeout
- **Why** ParseURL returns an error for a negative dialer_retry_timeout
- **Fix** Set dialer_retry_timeout to 0 for no delay, or omit it for the default 100 ms delay

### Change 16

`ParseURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseURL calls whose URL sets a very large duration as plain seconds
- **Why** ParseURL returns an error for a plain-second duration that overflows int64 nanoseconds
- **Fix** Use a duration in seconds that fits in int64 nanoseconds

### Change 17

`ParseURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseURL calls whose URL carries a negative database number
- **Why** ParseURL returns an error for a URL with a negative database number
- **Fix** Give ParseURL a URL with a database number of zero or higher

### Change 18

`ParseURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseURL calls whose URL sets a negative read_buffer_size
- **Why** ParseURL returns an error for a negative read_buffer_size
- **Fix** Set read_buffer_size to a positive size in the URL

### Change 19

`ParseURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for ParseURL calls whose URL sets a negative write_buffer_size
- **Why** ParseURL returns an error for a negative write_buffer_size
- **Fix** Set write_buffer_size to a positive size in the URL

### Change 20

`PipelinePoolSize` applies to `>=v9.23.0 <v10.0.0`. Checked through `v9.24.1`. Guide 6.

- Look for NewClient called with Options that leave PipelinePoolSize unset
- **Why** A client created without PipelinePoolSize now reports a positive pipeline pool size in its Options
- **Fix** A PipelinePoolSize value of -1 in Options disables the dedicated pipeline pool for that client

### Change 21

`ReadTimeout` applies to `>=v9.22.0 <v10.0.0`. Checked through `v9.24.1`. Guide 5.

- Look for Clients built with NewClient whose Options leave ReadTimeout unset
- **Why** A client without an explicit ReadTimeout now gets a default of 5s instead of 3s
- **Fix** Set ReadTimeout in Options to the read limit the application needs

### Change 22

`WaitAOF` applies to `>=v9.22.0 <v10.0.0`. Checked through `v9.24.1`. Guide 5.

- Look for Calls to WaitAOF whose result is stored or passed as *IntCmd
- **Why** The result of WaitAOF is no longer assignable to *IntCmd
- **Fix** Change the type that holds the WaitAOF result to *IntSliceCmd

### Change 23

`WithArgs` applies to `>=v9.2.0 <v10.0.0`. Checked through `v9.24.1`. Guide 4.

- Look for Calls to CFReserveArgs on a Client
- **Why** CFReserveArgs is undefined on Client after the suffix for probabilistic commands changed to WithArgs
- **Fix** The caller can use the WithArgs suffix, so the method name becomes CFReserveWithArgs

### Change 24

`WriteTimeout` applies to `>=v9.22.0 <v10.0.0`. Checked through `v9.24.1`. Guide 5.

- Look for Clients built with NewClient whose Options leave WriteTimeout unset
- **Why** A client without an explicit WriteTimeout now gets a default of 5s instead of 3s
- **Fix** Set WriteTimeout in Options to the write limit the application needs

### Change 25

`minimum` applies to `>=v9.23.0 <v10.0.0`. Checked through `v9.24.1`. Guide 6.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.26.
- **Fix** Use a runtime that meets the version requirement.

### Change 26

`minimum` applies to `>=v9.18.0 <v9.19.0`. Checked through `v9.18.0`. Guide 2.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.21.
- **Fix** Use a runtime that meets the version requirement.

### Change 27

`minimum` applies to `>=v9.19.0 <v9.23.0`. Checked through `v9.22.0`. Guide 3.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.24.
- **Fix** Use a runtime that meets the version requirement.
