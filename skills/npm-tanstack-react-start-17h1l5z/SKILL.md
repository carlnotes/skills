---
name: npm-tanstack-react-start-17h1l5z
description: Lists tested changes in the npm package @tanstack/react-start, versions 1.169.0 to 1.170.3, with fixes. Use when writing, reviewing or upgrading code that imports @tanstack/react-start.
---

# @tanstack/react-start

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/0cfff737-bf82-4a54-a59e-c1b30e699548)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 3 of 98 listed changes. See the [official guide](https://github.com/TanStack/router/blob/fba76830906cc0eaf9c4bd965736143513d4f7a1/packages/react-start/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`createMiddleware`](#change-1) · Calling inputValidator on a createMiddleware builder throws a TypeError · `>=1.169.0 <2.0.0`
- [`createStartHandler`](#change-2) · A createStartHandler handler now rejects when its callback throws · `>=1.169.0 <2.0.0`
- [`inputValidator`](#change-3) · Calling inputValidator on a createServerFn builder throws a TypeError · `>=1.169.0 <2.0.0`

### Change 1

`createMiddleware` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for createMiddleware chains that call inputValidator
- **Why** Calling inputValidator on a createMiddleware builder throws a TypeError
- **Fix** Rename inputValidator to validator on the createMiddleware chain and keep the same validator

### Change 2

`createStartHandler` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Direct calls to a createStartHandler handler with no error handling around the call
- **Why** A createStartHandler handler now rejects when its callback throws
- **Fix** Code that calls the createStartHandler handler can catch the error and return an explicit Response

### Change 3

`inputValidator` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for createServerFn chains that call inputValidator
- **Why** Calling inputValidator on a createServerFn builder throws a TypeError
- **Fix** Rename inputValidator to validator on the createServerFn chain and keep the same validator
