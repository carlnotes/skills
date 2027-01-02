---
name: npm-temporalio-worker-1387it8
description: Lists tested changes in the npm package @temporalio/worker, versions 1.9.0 to 1.28.0, with fixes. Use when writing, reviewing or upgrading code that imports @temporalio/worker.
---

# @temporalio/worker

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/3852342a-4c95-4350-aaa4-9e67d6922be8)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 7 of 304 listed changes. See the [official guide](https://github.com/temporalio/sdk-typescript/releases/tag/v1.16.0) (Guide 1) for details.

## Changes

- [`@temporalio/worker/lib/worker`](#change-1) · The @temporalio/worker/lib/worker subpath no longer resolves. · `>=1.25.0 <2.0.0`
- [`NexusInboundCallsInterceptor`](#change-2) · no longer declares the generic operation hook · `>=1.16.0 <2.0.0`
- [`NexusInboundCallsInterceptor`](#change-3) · The NexusInboundCallsInterceptor type does not declare the generic operation handler in this release · `>=1.16.0 <2.0.0`
- [`appendDefaultInterceptors`](#change-4) · without a logger argument returns an empty activityInbound list · `>=1.9.0 <2.0.0`
- [`close`](#change-5) · Runtime shutdown leaves the close method of the supplied logger uncalled · `>=1.26.0 <2.0.0`
- [`engines`](#change-6) · Node.js 20.3.0 is required. · `>=1.19.0 <2.0.0`
- [`isFlushableLogger`](#change-7) · was removed. · `>=1.26.0 <2.0.0`

## Other guides

[Guide 2](https://github.com/temporalio/sdk-typescript/releases/tag/v1.19.0) · [Guide 3](https://github.com/temporalio/sdk-typescript/releases/tag/v1.25.0) · [Guide 4](https://github.com/temporalio/sdk-typescript/releases/tag/v1.26.0)
[Guide 5](https://github.com/temporalio/sdk-typescript/releases/tag/v1.9.0)

### Change 1

`@temporalio/worker/lib/worker` applies to `>=1.25.0 <2.0.0`. Checked through `1.28.0`. Guide 3.

- Look for Imports of @temporalio/worker/lib/worker.
- **Why** The @temporalio/worker/lib/worker subpath no longer resolves.
- **Fix** Public exports of @temporalio/worker

### Change 2

`NexusInboundCallsInterceptor` applies to `>=1.16.0 <2.0.0`. Checked through `1.28.0`. Guide 1.

- Look for Nexus interceptors typed as NexusInboundCallsInterceptor that rely on the single generic operation hook
- **Why** NexusInboundCallsInterceptor no longer declares the generic operation hook
- **Fix** Move start handling to executeStartOperation and cancel handling to executeCancelOperation

### Change 3

`NexusInboundCallsInterceptor` applies to `>=1.16.0 <2.0.0`. Checked through `1.28.0`. Guide 1.

- Look for Nexus interceptor code that reads the single generic operation handler on NexusInboundCallsInterceptor
- **Why** The NexusInboundCallsInterceptor type does not declare the generic operation handler in this release
- **Fix** Move start handling to executeStartOperation and cancel handling to executeCancelOperation

### Change 4

`appendDefaultInterceptors` applies to `>=1.9.0 <2.0.0`. Checked through `1.28.0`. Guide 5.

- Look for Code that calls appendDefaultInterceptors without a logger argument and relies on the activity interceptor in the result
- **Why** appendDefaultInterceptors without a logger argument returns an empty activityInbound list
- **Fix** With a custom logger as the second argument, appendDefaultInterceptors returns an activityInbound list that contains one interceptor

### Change 5

`close` applies to `>=1.26.0 <2.0.0`. Checked through `1.28.0`. Guide 4.

- Look for A custom runtime logger whose close method is expected to be called at Runtime shutdown
- **Why** Runtime shutdown leaves the close method of the supplied logger uncalled
- **Fix** Call close on the original logger from application code after the Runtime has shut down

### Change 6

`engines` applies to `>=1.19.0 <2.0.0`. Checked through `1.28.0`. Guide 2.

- Look for Node.js below 20.3.0.
- **Why** Node.js 20.3.0 is required.
- **Fix** Node.js 20.3.0 or later

### Change 7

`isFlushableLogger` applies to `>=1.26.0 <2.0.0`. Checked through `1.28.0`. Guide 4.

- Look for Uses of isFlushableLogger.
- **Why** isFlushableLogger was removed.
- **Fix** No replacement export is named, so define the check in application code
