---
name: go-github-com-redis-go-redis-v9-1vj84pk
description: Lists tested changes in the go package github.com/redis/go-redis/v9, versions v9.23.0 to v9.24.1, with fixes. Use when writing, reviewing or upgrading code that imports github.com/redis/go-redis/v9.
---

# github.com/redis/go-redis/v9

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/54a590ea-8bca-4277-8354-8f0f03f906af)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 4 of 15 listed changes. See the [official guide](https://github.com/redis/go-redis/releases/tag/v9.23.0) (Guide 1) for details.

## Changes

- [`AutoPipelineOptions.FullDuplexFastSubmit`](#change-1) · was removed. · `>=v9.23.0 <v10.0.0`
- [`LocalCache.LRUClock`](#change-2) · was removed. · `>=v9.23.0 <v10.0.0`
- [`Options.ClientSideCacheRefreshRecencyWindow`](#change-3) · was removed. · `>=v9.23.0 <v10.0.0`
- [`minimum`](#change-4) · The minimum runtime version is 1.26. · `>=v9.23.0 <v10.0.0`

### Change 1

`AutoPipelineOptions.FullDuplexFastSubmit` applies to `>=v9.23.0 <v10.0.0`. Checked through `v9.24.1`. Guide 1.

- Look for Uses of AutoPipelineOptions.FullDuplexFastSubmit.
- **Why** AutoPipelineOptions.FullDuplexFastSubmit was removed.
- **Fix** Remove this reference from affected code.

### Change 2

`LocalCache.LRUClock` applies to `>=v9.23.0 <v10.0.0`. Checked through `v9.24.1`. Guide 1.

- Look for Uses of LocalCache.LRUClock.
- **Why** LocalCache.LRUClock was removed.
- **Fix** Remove this reference from affected code.

### Change 3

`Options.ClientSideCacheRefreshRecencyWindow` applies to `>=v9.23.0 <v10.0.0`. Checked through `v9.24.1`. Guide 1.

- Look for Uses of Options.ClientSideCacheRefreshRecencyWindow.
- **Why** Options.ClientSideCacheRefreshRecencyWindow was removed.
- **Fix** Remove this reference from affected code.

### Change 4

`minimum` applies to `>=v9.23.0 <v10.0.0`. Checked through `v9.24.1`. Guide 1.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.26.
- **Fix** Use a runtime that meets the version requirement.
