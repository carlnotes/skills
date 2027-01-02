---
name: npm-tanstack-react-start-17h1l5z
description: Lists tested changes in the npm package @tanstack/react-start, versions 1.169.0 to 1.170.3, with fixes. Use when writing, reviewing or upgrading code that imports @tanstack/react-start.
---

# @tanstack/react-start

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/0cfff737-bf82-4a54-a59e-c1b30e699548)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 10 of 49 listed changes. See the [official guide](https://github.com/TanStack/router/blob/4f53fbb99af789d748c49571662b2cf2c3754f35/packages/react-start/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`Response`](#change-1) · The status set by the helper replaces the status of the returned Response · `>=1.169.0 <2.0.0`
- [`appendResponseHeader`](#change-2) · setCookie replaces the matching cookie already present on the returned Response · `>=1.169.0 <2.0.0`
- [`appendResponseHeader`](#change-3) · setResponseHeader with set-cookie now replaces the cookie already on the returned response · `>=1.169.0 <2.0.0`
- [`createMiddleware`](#change-4) · Calling inputValidator on a createMiddleware builder throws a TypeError · `>=1.169.0 <2.0.0`
- [`createStartHandler`](#change-5) · A createStartHandler handler now rejects when its callback throws · `>=1.169.0 <2.0.0`
- [`headers`](#change-6) · The original Response object no longer receives headers set through a response helper · `>=1.169.0 <2.0.0`
- [`headers`](#change-7) · The header value set by the helper replaces the value on the returned error Response · `>=1.169.0 <2.0.0`
- [`inputValidator`](#change-8) · Calling inputValidator on a createServerFn builder throws a TypeError · `>=1.169.0 <2.0.0`
- [`transferResponseBodyOwnership`](#change-9) · was removed. · `>=1.169.0 <2.0.0`
- [`useSession`](#change-10) · was removed. · `>=1.169.0 <2.0.0`

## Other guides

[Guide 2](https://github.com/TanStack/router/blob/fba76830906cc0eaf9c4bd965736143513d4f7a1/packages/react-start/CHANGELOG.md)

### Change 1

`Response` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Handlers that call setResponseStatus and also return a Response with its own status
- **Why** The status set by the helper replaces the status of the returned Response
- **Fix** Remove the setResponseStatus call where the status of the returned Response is the intended one

### Change 2

`appendResponseHeader` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Handlers where setCookie is called and the returned Response already carries a set-cookie header with a matching cookie name and path
- **Why** setCookie replaces the matching cookie already present on the returned Response
- **Fix** appendResponseHeader with set-cookie and a serialized cookie adds the cookie and keeps the one already on the returned Response

### Change 3

`appendResponseHeader` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for setResponseHeader used with set-cookie while the returned response already carries a cookie
- **Why** setResponseHeader with set-cookie now replaces the cookie already on the returned response
- **Fix** Add the serialized cookie through appendResponseHeader so the cookie on the returned response is kept

### Change 4

`createMiddleware` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 2.

- Look for createMiddleware chains that call inputValidator
- **Why** Calling inputValidator on a createMiddleware builder throws a TypeError
- **Fix** Rename inputValidator to validator on the createMiddleware chain and keep the same validator

### Change 5

`createStartHandler` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 2.

- Look for Direct calls to a createStartHandler handler with no error handling around the call
- **Why** A createStartHandler handler now rejects when its callback throws
- **Fix** Code that calls the createStartHandler handler can catch the error and return an explicit Response

### Change 6

`headers` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Code that reads headers from the original Response object after Start has handled it
- **Why** The original Response object no longer receives headers set through a response helper
- **Fix** Read headers from the response returned by Start

### Change 7

`headers` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Handlers that call setResponseHeader and return an error Response whose headers include the same name
- **Why** The header value set by the helper replaces the value on the returned error Response
- **Fix** Remove the setResponseHeader call where the headers of the returned error Response hold the intended value

### Change 8

`inputValidator` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 2.

- Look for createServerFn chains that call inputValidator
- **Why** Calling inputValidator on a createServerFn builder throws a TypeError
- **Fix** Rename inputValidator to validator on the createServerFn chain and keep the same validator

### Change 9

`transferResponseBodyOwnership` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Uses of transferResponseBodyOwnership.
- **Why** transferResponseBodyOwnership was removed.
- **Fix** Return the derived response directly from request middleware

### Change 10

`useSession` applies to `>=1.169.0 <2.0.0`. Checked through `1.170.3`. Guide 1.

- Look for Uses of useSession.
- **Why** useSession was removed.
- **Fix** A session library such as iron-session, connected through getCookie and setCookie, with explicit saves
