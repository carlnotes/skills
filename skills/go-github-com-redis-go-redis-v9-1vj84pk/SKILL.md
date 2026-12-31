---
name: go-github-com-redis-go-redis-v9-1vj84pk
description: Lists tested changes in the go package github.com/redis/go-redis/v9, versions v9.18.0 to v9.24.1, with fixes. Use when writing, reviewing or upgrading code that imports github.com/redis/go-redis/v9.
---

# github.com/redis/go-redis/v9

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/54a590ea-8bca-4277-8354-8f0f03f906af)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 6 of 106 listed changes. See the [official guide](https://github.com/redis/go-redis/releases/tag/v9.18.0) (Guide 1) for details.

## Changes

- [`ReadTimeout`](#change-1) · An unset ReadTimeout resolves to 5s instead of 3s · `>=v9.22.0 <v10.0.0`
- [`WriteTimeout`](#change-2) · An unset WriteTimeout now resolves to 5s instead of 3s · `>=v9.22.0 <v10.0.0`
- [`minimum`](#change-3) · The minimum runtime version is 1.24. · `>=v9.20.0 <v10.0.0`
- [`minimum`](#change-4) · The minimum runtime version is 1.26. · `>=v9.23.0 <v10.0.0`
- [`minimum`](#change-5) · The minimum runtime version is 1.21. · `>=v9.18.0 <v10.0.0`
- [`minimum`](#change-6) · The minimum runtime version is 1.24. · `>=v9.19.0 <v10.0.0`

## Other guides

[Guide 2](https://github.com/redis/go-redis/releases/tag/v9.19.0) · [Guide 3](https://github.com/redis/go-redis/releases/tag/v9.20.0) · [Guide 4](https://github.com/redis/go-redis/releases/tag/v9.22.0)
[Guide 5](https://github.com/redis/go-redis/releases/tag/v9.23.0)

### Change 1

`ReadTimeout` applies to `>=v9.22.0 <v10.0.0`. Checked through `v9.24.1`. Guide 4.

- Look for NewClient calls whose Options leave ReadTimeout unset
- **Why** An unset ReadTimeout resolves to 5s instead of 3s
- **Fix** An explicit 3s duration passed to WithTimeout on the client gives a ReadTimeout of 3s

### Change 2

`WriteTimeout` applies to `>=v9.22.0 <v10.0.0`. Checked through `v9.24.1`. Guide 4.

- Look for Clients created with NewClient where WriteTimeout is not set in Options
- **Why** An unset WriteTimeout now resolves to 5s instead of 3s
- **Fix** An explicit 3s value through WithTimeout keeps the earlier WriteTimeout and applies the same limit to ReadTimeout

### Change 3

`minimum` applies to `>=v9.20.0 <v10.0.0`. Checked through `v9.24.1`. Guide 3.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.24.
- **Fix** Use a runtime that meets the version requirement.

### Change 4

`minimum` applies to `>=v9.23.0 <v10.0.0`. Checked through `v9.24.1`. Guide 5.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.26.
- **Fix** Use a runtime that meets the version requirement.

### Change 5

`minimum` applies to `>=v9.18.0 <v10.0.0`. Checked through `v9.24.1`. Guide 1.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.21.
- **Fix** Use a runtime that meets the version requirement.

### Change 6

`minimum` applies to `>=v9.19.0 <v10.0.0`. Checked through `v9.24.1`. Guide 2.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.24.
- **Fix** Use a runtime that meets the version requirement.
