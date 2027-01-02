---
name: go-github-com-redis-go-redis-v9-1vj84pk
description: Lists tested changes in the go package github.com/redis/go-redis/v9, versions v9.2.0 to v9.24.1, with fixes. Use when writing, reviewing or upgrading code that imports github.com/redis/go-redis/v9.
---

# github.com/redis/go-redis/v9

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/54a590ea-8bca-4277-8354-8f0f03f906af)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 13 of 485 listed changes. See the [official guide](https://github.com/redis/go-redis/releases/tag/v9.18.0) (Guide 1) for details.

## Changes

- [`DIALECT`](#change-1) · FTSpellCheckWithArgs includes DIALECT 2 in its arguments when Dialect is unset · `>=v9.8.0 <v10.0.0`
- [`DIALECT`](#change-2) · FTAggregateWithArgs includes DIALECT 2 in its arguments when DialectVersion is unset · `>=v9.8.0 <v10.0.0`
- [`FTHybridWithArgs`](#change-3) · counts Window among the COMBINE LINEAR parameters · `>=v9.24.0 <v10.0.0`
- [`LimitOffset`](#change-4) · FTSearchWithArgs puts a limit of 10 in the query when LimitOffset is set and Limit is 0 · `>=v9.24.0 <v10.0.0`
- [`ParseFailoverURL`](#change-5) · returns an error for a negative database number · `>=v9.24.0 <v10.0.0`
- [`ParseURL`](#change-6) · returns an error for a URL with a negative database number · `>=v9.24.0 <v10.0.0`
- [`ReadTimeout`](#change-7) · A client without an explicit ReadTimeout now gets a default of 5s instead of 3s · `>=v9.22.0 <v10.0.0`
- [`WaitAOF`](#change-8) · The result of WaitAOF is no longer assignable to *IntCmd · `>=v9.22.0 <v10.0.0`
- [`WithArgs`](#change-9) · CFReserveArgs is undefined on Client after the suffix for probabilistic commands changed to WithArgs · `>=v9.2.0 <v10.0.0`
- [`WriteTimeout`](#change-10) · A client without an explicit WriteTimeout now gets a default of 5s instead of 3s · `>=v9.22.0 <v10.0.0`
- [`minimum`](#change-11) · The minimum runtime version is 1.26. · `>=v9.23.0 <v10.0.0`
- [`minimum`](#change-12) · The minimum runtime version is 1.21. · `>=v9.18.0 <v9.19.0`
- [`minimum`](#change-13) · The minimum runtime version is 1.24. · `>=v9.19.0 <v9.23.0`

## Other guides

[Guide 2](https://github.com/redis/go-redis/releases/tag/v9.19.0) · [Guide 3](https://github.com/redis/go-redis/releases/tag/v9.2.0) · [Guide 4](https://github.com/redis/go-redis/releases/tag/v9.22.0)
[Guide 5](https://github.com/redis/go-redis/releases/tag/v9.23.0) · [Guide 6](https://github.com/redis/go-redis/releases/tag/v9.24.0) · [Guide 7](https://github.com/redis/go-redis/releases/tag/v9.8.0)

### Change 1

`DIALECT` applies to `>=v9.8.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for FTSpellCheckWithArgs calls where FTSpellCheckOptions has no Dialect value
- **Why** FTSpellCheckWithArgs includes DIALECT 2 in its arguments when Dialect is unset
- **Fix** An explicit Dialect value in FTSpellCheckOptions selects the DIALECT version the query was written for

### Change 2

`DIALECT` applies to `>=v9.8.0 <v10.0.0`. Checked through `v9.24.1`. Guide 7.

- Look for FTAggregateWithArgs calls with FTAggregateOptions that leave DialectVersion unset
- **Why** FTAggregateWithArgs includes DIALECT 2 in its arguments when DialectVersion is unset
- **Fix** An explicit DialectVersion in FTAggregateOptions keeps the DIALECT version that the query was written for

### Change 3

`FTHybridWithArgs` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 6.

- Look for FTHybridWithArgs calls that set Window in a LINEAR Combine option
- **Why** FTHybridWithArgs counts Window among the COMBINE LINEAR parameters
- **Fix** Leave Window out of the LINEAR Combine option where the query should not carry it

### Change 4

`LimitOffset` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 6.

- Look for FTSearchOptions values that set LimitOffset and leave Limit at 0
- **Why** FTSearchWithArgs puts a limit of 10 in the query when LimitOffset is set and Limit is 0
- **Fix** Set CountOnly in FTSearchOptions where the search should return no documents

### Change 5

`ParseFailoverURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 6.

- Look for ParseFailoverURL calls whose URL contains a negative database number
- **Why** ParseFailoverURL returns an error for a negative database number
- **Fix** Use a database number of zero or higher in the URL

### Change 6

`ParseURL` applies to `>=v9.24.0 <v10.0.0`. Checked through `v9.24.1`. Guide 6.

- Look for ParseURL calls whose URL carries a negative database number
- **Why** ParseURL returns an error for a URL with a negative database number
- **Fix** Give ParseURL a URL with a database number of zero or higher

### Change 7

`ReadTimeout` applies to `>=v9.22.0 <v10.0.0`. Checked through `v9.24.1`. Guide 4.

- Look for Clients built with NewClient whose Options leave ReadTimeout unset
- **Why** A client without an explicit ReadTimeout now gets a default of 5s instead of 3s
- **Fix** Set ReadTimeout in Options to the read limit the application needs

### Change 8

`WaitAOF` applies to `>=v9.22.0 <v10.0.0`. Checked through `v9.24.1`. Guide 4.

- Look for Calls to WaitAOF whose result is stored or passed as *IntCmd
- **Why** The result of WaitAOF is no longer assignable to *IntCmd
- **Fix** Change the type that holds the WaitAOF result to *IntSliceCmd

### Change 9

`WithArgs` applies to `>=v9.2.0 <v10.0.0`. Checked through `v9.24.1`. Guide 3.

- Look for Calls to CFReserveArgs on a Client
- **Why** CFReserveArgs is undefined on Client after the suffix for probabilistic commands changed to WithArgs
- **Fix** The caller can use the WithArgs suffix, so the method name becomes CFReserveWithArgs

### Change 10

`WriteTimeout` applies to `>=v9.22.0 <v10.0.0`. Checked through `v9.24.1`. Guide 4.

- Look for Clients built with NewClient whose Options leave WriteTimeout unset
- **Why** A client without an explicit WriteTimeout now gets a default of 5s instead of 3s
- **Fix** Set WriteTimeout in Options to the write limit the application needs

### Change 11

`minimum` applies to `>=v9.23.0 <v10.0.0`. Checked through `v9.24.1`. Guide 5.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.26.
- **Fix** Use a runtime that meets the version requirement.

### Change 12

`minimum` applies to `>=v9.18.0 <v9.19.0`. Checked through `v9.18.0`. Guide 1.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.21.
- **Fix** Use a runtime that meets the version requirement.

### Change 13

`minimum` applies to `>=v9.19.0 <v9.23.0`. Checked through `v9.22.0`. Guide 2.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.24.
- **Fix** Use a runtime that meets the version requirement.
