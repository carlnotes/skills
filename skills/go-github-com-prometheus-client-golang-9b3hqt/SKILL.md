---
name: go-github-com-prometheus-client-golang-9b3hqt
description: Lists tested changes in the go package github.com/prometheus/client_golang, versions v1.0.0 to v1.25.0, with fixes. Use when writing, reviewing or upgrading code that imports github.com/prometheus/client_golang.
---

# github.com/prometheus/client_golang

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/77aa7114-d519-4ce4-9d79-926c5868574b)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 17 of 166 listed changes. See the [official guide](https://github.com/prometheus/client_golang/blob/07a649b587de471c21cbd692ed2a9164a445ff9f/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`minimum`](#change-1) · The minimum runtime version is 1.13. · `>=v1.10.0 <v1.13.0`
- [`minimum`](#change-2) · The minimum runtime version is 1.26. · `>=v1.25.0 <v2.0.0`
- [`minimum`](#change-3) · The minimum runtime version is 1.22. · `>=v1.22.0 <v1.23.0`
- [`minimum`](#change-4) · The minimum runtime version is 1.17. · `>=v1.13.0 <v1.17.0`
- [`minimum`](#change-5) · The minimum runtime version is 1.23. · `>=v1.23.0 <v1.24.0`
- [`minimum`](#change-6) · The minimum runtime version is 1.20. · `>=v1.19.0 <v1.21.0`
- [`minimum`](#change-7) · The minimum runtime version is 1.25. · `>=v1.24.0 <v1.25.0`
- [`minimum`](#change-8) · The minimum runtime version is 1.19. · `>=v1.17.0 <v1.19.0`
- [`prometheus.SummaryOpts`](#change-9) · NewSummary builds a summary without objectives when SummaryOpts leaves Objectives unset · `>=v1.0.0 <v2.0.0`
- [`prometheus.SummaryOpts`](#change-10) · SummaryOpts that takes its Objectives from DefObjectives no longer compiles because the name is undefined · `>=v1.0.0 <v2.0.0`
- [`push.AddFromGatherer`](#change-11) · was removed. · `>=v1.0.0 <v2.0.0`
- [`push.Collectors`](#change-12) · was removed. · `>=v1.0.0 <v2.0.0`
- [`push.FromGatherer`](#change-13) · was removed. · `>=v1.0.0 <v2.0.0`
- [`v1.RuntimeinfoResult`](#change-14) · The start timestamp of RuntimeinfoResult is a time value and its comparison with a string fails to compile · `>=v1.8.0 <v2.0.0`
- [`v1.RuntimeinfoResult`](#change-15) · The LastConfigTime field of RuntimeinfoResult is a time value and its comparison with a string fails to compile · `>=v1.8.0 <v2.0.0`
- [`v1.TSDBBlocksResult`](#change-16) · Reading Status on TSDBBlocksResult fails to compile because the field is undefined. · `>=v1.25.0 <v2.0.0`
- [`v1.TSDBBlocksResult`](#change-17) · TSDBBlocksResult has no Data field in the new release · `>=v1.25.0 <v2.0.0`

## Other guides

[Guide 2](https://github.com/prometheus/client_golang/releases/tag/v1.22.0) · [Guide 3](https://github.com/prometheus/client_golang/releases/tag/v1.23.0) · [Guide 4](https://github.com/prometheus/client_golang/releases/tag/v1.25.0)

### Change 1

`minimum` applies to `>=v1.10.0 <v1.13.0`. Checked through `v1.12.2`. Guide 1.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.13.
- **Fix** Use a runtime that meets the version requirement.

### Change 2

`minimum` applies to `>=v1.25.0 <v2.0.0`. Checked through `v1.25.0`. Guide 4.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.26.
- **Fix** Use a runtime that meets the version requirement.

### Change 3

`minimum` applies to `>=v1.22.0 <v1.23.0`. Checked through `v1.22.0`. Guide 2.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.22.
- **Fix** Use a runtime that meets the version requirement.

### Change 4

`minimum` applies to `>=v1.13.0 <v1.17.0`. Checked through `v1.16.0`. Guide 1.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.17.
- **Fix** Use a runtime that meets the version requirement.

### Change 5

`minimum` applies to `>=v1.23.0 <v1.24.0`. Checked through `v1.23.2`. Guide 3.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.23.
- **Fix** Use a runtime that meets the version requirement.

### Change 6

`minimum` applies to `>=v1.19.0 <v1.21.0`. Checked through `v1.20.5`. Guide 1.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.20.
- **Fix** Use a runtime that meets the version requirement.

### Change 7

`minimum` applies to `>=v1.24.0 <v1.25.0`. Checked through `v1.24.1`. Guide 1.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.25.
- **Fix** Use a runtime that meets the version requirement.

### Change 8

`minimum` applies to `>=v1.17.0 <v1.19.0`. Checked through `v1.18.0`. Guide 1.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.19.
- **Fix** Use a runtime that meets the version requirement.

### Change 9

`prometheus.SummaryOpts` applies to `>=v1.0.0 <v2.0.0`. Checked through `v1.25.0`. Guide 1.

- Look for NewSummary called with SummaryOpts that leaves Objectives unset
- **Why** NewSummary builds a summary without objectives when SummaryOpts leaves Objectives unset
- **Fix** Set Objectives explicitly in SummaryOpts for each summary that needs quantiles

### Change 10

`prometheus.SummaryOpts` applies to `>=v1.0.0 <v2.0.0`. Checked through `v1.25.0`. Guide 1.

- Look for SummaryOpts with Objectives taken from prometheus.DefObjectives
- **Why** SummaryOpts that takes its Objectives from DefObjectives no longer compiles because the name is undefined
- **Fix** Set Objectives explicitly in SummaryOpts with a map of quantiles to allowed errors

### Change 11

`push.AddFromGatherer` applies to `>=v1.0.0 <v2.0.0`. Checked through `v1.25.0`. Guide 1.

- Look for Uses of push.AddFromGatherer.
- **Why** push.AddFromGatherer was removed.
- **Fix** Remove this reference from affected code.

### Change 12

`push.Collectors` applies to `>=v1.0.0 <v2.0.0`. Checked through `v1.25.0`. Guide 1.

- Look for Uses of push.Collectors.
- **Why** push.Collectors was removed.
- **Fix** Remove this reference from affected code.

### Change 13

`push.FromGatherer` applies to `>=v1.0.0 <v2.0.0`. Checked through `v1.25.0`. Guide 1.

- Look for Uses of push.FromGatherer.
- **Why** push.FromGatherer was removed.
- **Fix** Remove this reference from affected code.

### Change 14

`v1.RuntimeinfoResult` applies to `>=v1.8.0 <v2.0.0`. Checked through `v1.25.0`. Guide 1.

- Look for Code that compares the start timestamp of RuntimeinfoResult with a string
- **Why** The start timestamp of RuntimeinfoResult is a time value and its comparison with a string fails to compile
- **Fix** Treat the start timestamp of RuntimeinfoResult as a time value and use its zero check to detect an unset timestamp

### Change 15

`v1.RuntimeinfoResult` applies to `>=v1.8.0 <v2.0.0`. Checked through `v1.25.0`. Guide 1.

- Look for Code that compares the LastConfigTime field of RuntimeinfoResult with a string
- **Why** The LastConfigTime field of RuntimeinfoResult is a time value and its comparison with a string fails to compile
- **Fix** Code that reads LastConfigTime from RuntimeinfoResult can handle it as a time value and detect an unset timestamp through IsZero

### Change 16

`v1.TSDBBlocksResult` applies to `>=v1.25.0 <v2.0.0`. Checked through `v1.25.0`. Guide 4.

- Look for Code that reads the Status field of TSDBBlocksResult
- **Why** Reading Status on TSDBBlocksResult fails to compile because the field is undefined.
- **Fix** Remove the read of Status and use the Blocks field that TSDBBlocksResult now contains directly.

### Change 17

`v1.TSDBBlocksResult` applies to `>=v1.25.0 <v2.0.0`. Checked through `v1.25.0`. Guide 4.

- Look for Code that reads Blocks through the Data field of TSDBBlocksResult
- **Why** TSDBBlocksResult has no Data field in the new release
- **Fix** Read the Blocks field directly on TSDBBlocksResult
