---
name: npm-tanstack-react-start-17h1l5z
description: Lists tested changes in the npm package @tanstack/react-start, versions 1.169.0 to 1.170.3, with fixes. Use when writing, reviewing or upgrading code that imports @tanstack/react-start.
---

# @tanstack/react-start

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/0cfff737-bf82-4a54-a59e-c1b30e699548)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 10 of 98 listed changes. See the [official guide](https://github.com/TanStack/router/blob/fba76830906cc0eaf9c4bd965736143513d4f7a1/packages/react-start/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`Response`](#change-1) · The setResponseHeader value replaces the header value on the returned error Response · `>=1.169.0 <2.0.0`
- [`Response`](#change-2) · The original Response no longer receives the cookie set through setCookie · `>=1.169.0 <2.0.0`
- [`Response`](#change-3) · The setResponseStatus value replaces the status of the returned Response · `>=1.169.0 <2.0.0`
- [`appendResponseHeader`](#change-4) · setCookie replaces the matching cookie on the returned Response · `>=1.169.0 <2.0.0`
- [`appendResponseHeader`](#change-5) · The set-cookie value written by setResponseHeader replaces the cookie on the returned Response · `>=1.169.0 <2.0.0`
- [`createMiddleware`](#change-6) · Calling inputValidator on a createMiddleware builder throws a TypeError · `>=1.169.0 <2.0.0`
- [`createStartHandler`](#change-7) · A createStartHandler handler now rejects when its callback throws · `>=1.169.0 <2.0.0`
- [`inputValidator`](#change-8) · Calling inputValidator on a createServerFn builder throws a TypeError · `>=1.169.0 <2.0.0`
- [`transferResponseBodyOwnership`](#change-9) · was removed. · `>=1.169.0 <2.0.0`
- [`useSession`](#change-10) · was removed. · `>=1.169.0 <2.0.0`

### Change 1

`Response` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for setResponseHeader used for a header that a returned error Response also sets
- **Why** The setResponseHeader value replaces the header value on the returned error Response
- **Fix** Keep the header only on the returned Response when its value should be final

### Change 2

`Response` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Code that reads helper cookies from the original Response object after the handler finishes
- **Why** The original Response no longer receives the cookie set through setCookie
- **Fix** Read the headers from the Response that Start returns

### Change 3

`Response` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for setResponseStatus used in a handler that returns a Response with its own status
- **Why** The setResponseStatus value replaces the status of the returned Response
- **Fix** Keep the status only on the returned Response when that status should be final

### Change 4

`appendResponseHeader` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for setCookie in a handler whose returned Response already carries a cookie of the same identity
- **Why** setCookie replaces the matching cookie on the returned Response
- **Fix** appendResponseHeader with set-cookie adds the serialized cookie and keeps the one on the returned Response

### Change 5

`appendResponseHeader` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for setResponseHeader calls that write set-cookie while the handler returns a Response with its own cookie
- **Why** The set-cookie value written by setResponseHeader replaces the cookie on the returned Response
- **Fix** A serialized cookie added through appendResponseHeader keeps the cookie already on the returned Response

### Change 6

`createMiddleware` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for createMiddleware chains that call inputValidator
- **Why** Calling inputValidator on a createMiddleware builder throws a TypeError
- **Fix** Rename inputValidator to validator on the createMiddleware chain and keep the same validator

### Change 7

`createStartHandler` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Direct calls to a createStartHandler handler with no error handling around the call
- **Why** A createStartHandler handler now rejects when its callback throws
- **Fix** Code that calls the createStartHandler handler can catch the error and return an explicit Response

### Change 8

`inputValidator` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for createServerFn chains that call inputValidator
- **Why** Calling inputValidator on a createServerFn builder throws a TypeError
- **Fix** Rename inputValidator to validator on the createServerFn chain and keep the same validator

### Change 9

`transferResponseBodyOwnership` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Uses of transferResponseBodyOwnership.
- **Why** transferResponseBodyOwnership was removed.
- **Fix** Return the derived response directly

### Change 10

`useSession` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Uses of useSession.
- **Why** useSession was removed.
- **Fix** A session library such as iron-session, connected through getCookie and setCookie
