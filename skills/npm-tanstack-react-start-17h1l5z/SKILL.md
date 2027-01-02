---
name: npm-tanstack-react-start-17h1l5z
description: Lists tested changes in the npm package @tanstack/react-start, versions 1.169.0 to 1.170.3, with fixes. Use when writing, reviewing or upgrading code that imports @tanstack/react-start.
---

# @tanstack/react-start

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/0cfff737-bf82-4a54-a59e-c1b30e699548)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 7 of 50 listed changes. See the [official guide](https://github.com/TanStack/router/blob/7d0c668aa25625fa5e4a7c66cbe9e941bc9c624e/packages/react-start/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`appendResponseHeader`](#change-1) · The original response does not receive the set-cookie header added by appendResponseHeader · `>=1.169.0 <2.0.0`
- [`appendResponseHeader`](#change-2) · The cookie on the returned response is replaced by the one given to setResponseHeader · `>=1.169.0 <2.0.0`
- [`createMiddleware`](#change-3) · Calling inputValidator on a createMiddleware builder throws a TypeError · `>=1.169.0 <2.0.0`
- [`createStartHandler`](#change-4) · A createStartHandler handler now rejects when its callback throws · `>=1.169.0 <2.0.0`
- [`inputValidator`](#change-5) · Calling inputValidator on a createServerFn builder throws a TypeError · `>=1.169.0 <2.0.0`
- [`transferResponseBodyOwnership`](#change-6) · was removed. · `>=1.169.0 <2.0.0`
- [`useSession`](#change-7) · was removed. · `>=1.169.0 <2.0.0`

## Other guides

[Guide 2](https://github.com/TanStack/router/blob/fba76830906cc0eaf9c4bd965736143513d4f7a1/packages/react-start/CHANGELOG.md)

### Change 1

`appendResponseHeader` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Code that calls appendResponseHeader and then reads headers from the original response object
- **Why** The original response does not receive the set-cookie header added by appendResponseHeader
- **Fix** Read the headers from the response returned by Start

### Change 2

`appendResponseHeader` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Handlers that call setResponseHeader for set-cookie and return a response that already carries a cookie
- **Why** The cookie on the returned response is replaced by the one given to setResponseHeader
- **Fix** Use appendResponseHeader for set-cookie to add a serialized cookie and keep the returned cookie

### Change 3

`createMiddleware` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 2.

- Look for createMiddleware chains that call inputValidator
- **Why** Calling inputValidator on a createMiddleware builder throws a TypeError
- **Fix** Rename inputValidator to validator on the createMiddleware chain and keep the same validator

### Change 4

`createStartHandler` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 2.

- Look for Direct calls to a createStartHandler handler with no error handling around the call
- **Why** A createStartHandler handler now rejects when its callback throws
- **Fix** Code that calls the createStartHandler handler can catch the error and return an explicit Response

### Change 5

`inputValidator` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 2.

- Look for createServerFn chains that call inputValidator
- **Why** Calling inputValidator on a createServerFn builder throws a TypeError
- **Fix** Rename inputValidator to validator on the createServerFn chain and keep the same validator

### Change 6

`transferResponseBodyOwnership` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Uses of transferResponseBodyOwnership.
- **Why** transferResponseBodyOwnership was removed.
- **Fix** Return the derived response directly from request middleware

### Change 7

`useSession` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Uses of useSession.
- **Why** useSession was removed.
- **Fix** A session library such as iron-session, connected through getCookie and setCookie, with explicit saves before returning or redirecting
