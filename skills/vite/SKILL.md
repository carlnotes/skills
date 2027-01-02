---
name: vite
description: Lists tested changes in the npm package vite, versions 8.0.0 to 8.4.6, with fixes. Use when writing, reviewing or upgrading code that imports vite.
---

# vite

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/70b094c4-cb6b-4b2c-ab3a-fde96a312319)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 15 of 376 listed changes. See the [official guide](https://github.com/vitejs/vite/blob/744c1c3c6a98234674b51a081467c4c17e16337f/packages/vite/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`build`](#change-1) · The value caught from build wraps the plugin error, so an instanceof check on that value no longer matches the class raised by the plugin · `>=8.0.0 <9.0.0`
- [`build`](#change-2) · The value caught from a failed build no longer carries the plugin failure code in its own code property · `>=8.0.0 <9.0.0`
- [`build.minify`](#change-3) · The default resolved build.minify value no longer matches the former default minifier name · `>=8.0.0 <9.0.0`
- [`build.target`](#change-4) · The default build.target no longer includes Chrome 107 · `>=8.0.0 <9.0.0`
- [`bundle`](#change-5) · The bundle object saved in one generateBundle hook is a different reference in the next plugin's generateBundle hook. · `>=8.0.0 <9.0.0`
- [`define`](#change-6) · Each use of the define name receives its own copy of the object. · `>=8.0.0 <9.0.0`
- [`generateBundle`](#change-7) · A file assigned to bundle in generateBundle is missing from the build output. · `>=8.0.0 <9.0.0`
- [`hooks`](#change-8) · An async buildStart hook finishes before the buildStart hook of a later plugin begins · `>=8.0.0 <9.0.0`
- [`optimizeDeps.rollupOptions`](#change-9) · The optimizeDeps.rollupOptions property no longer exists on the dependency optimizer options type · `>=8.4.0 <9.0.0`
- [`renderChunk`](#change-10) · An ordinary source comment is already removed when the renderChunk hook receives the chunk code · `>=8.0.0 <9.0.0`
- [`renderDynamicImport`](#change-11) · The Plugin type no longer has a renderDynamicImport property · `>=8.0.0 <9.0.0`
- [`resolveImportMeta`](#change-12) · The Plugin type no longer accepts a resolveImportMeta property · `>=8.0.0 <9.0.0`
- [`shouldTransformCachedModule`](#change-13) · The Plugin type no longer declares shouldTransformCachedModule · `>=8.0.0 <9.0.0`
- [`target`](#change-14) · The resolved default for build.target no longer lists an older Chrome version · `>=8.0.0 <9.0.0`
- [`transformWithEsbuild`](#change-15) · The transformWithEsbuild call rejects with Error when esbuild is absent from the project · `>=8.0.0 <9.0.0`

## Other guides

[Guide 2](https://vite.dev/guide/migration)

### Change 1

`build` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Error handlers around build that use instanceof to recognize the error class raised by a plugin
- **Why** The value caught from build wraps the plugin error, so an instanceof check on that value no longer matches the class raised by the plugin
- **Fix** The instanceof check in the caller can move from the caught value to the individual entries in its errors array

### Change 2

`build` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Code that catches a build failure and reads code directly from the caught error
- **Why** The value caught from a failed build no longer carries the plugin failure code in its own code property
- **Fix** Read code from the individual entries in the errors array of the value caught from build

### Change 3

`build.minify` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Code that reads the resolved build.minify value and compares it with the former default minifier name
- **Why** The default resolved build.minify value no longer matches the former default minifier name
- **Fix** The comparison on the resolved build.minify value needs to recognize the name of the new default minifier

### Change 4

`build.target` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A Vite config that leaves build.target unset while the app still supports Chrome 107
- **Why** The default build.target no longer includes Chrome 107
- **Fix** Set build.target explicitly to the browser versions the app supports

### Change 5

`bundle` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Plugins that keep the bundle object from one hook and rely on its identity in another hook
- **Why** The bundle object saved in one generateBundle hook is a different reference in the next plugin's generateBundle hook.
- **Fix** Match output between hooks by file name and read from the bundle object passed to the current hook.

### Change 6

`define` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for An object passed to define whose name is used more than once in a module
- **Why** Each use of the define name receives its own copy of the object.
- **Fix** Assign the define value to one constant in the module and use that constant wherever the shared object is needed.

### Change 7

`generateBundle` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A plugin that adds an output file by assigning to a property of bundle inside generateBundle
- **Why** A file assigned to bundle in generateBundle is missing from the build output.
- **Fix** The plugin can add the file through this.emitFile inside generateBundle.

### Change 8

`hooks` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Plugin buildStart hooks that await while relying on a later plugin to set shared state
- **Why** An async buildStart hook finishes before the buildStart hook of a later plugin begins
- **Fix** Place the plugin that sets the shared state before the plugin that reads it

### Change 9

`optimizeDeps.rollupOptions` applies to `>=8.4.0 <9.0.0`. Checked through `8.4.6`. Guide 1.

- Look for optimizeDeps.rollupOptions
- **Why** The optimizeDeps.rollupOptions property no longer exists on the dependency optimizer options type
- **Fix** Move the dependency optimizer bundler settings to optimizeDeps.rolldownOptions

### Change 10

`renderChunk` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Plugins whose renderChunk hook searches the chunk code for ordinary source comments
- **Why** An ordinary source comment is already removed when the renderChunk hook receives the chunk code
- **Fix** Read the source comment in the plugin transform hook instead of the renderChunk hook

### Change 11

`renderDynamicImport` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Code typed with Plugin that uses the renderDynamicImport hook
- **Why** The Plugin type no longer has a renderDynamicImport property
- **Fix** Move the dynamic import replacement into the plugin transform hook

### Change 12

`resolveImportMeta` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A plugin object typed as Plugin that defines the resolveImportMeta hook
- **Why** The Plugin type no longer accepts a resolveImportMeta property
- **Fix** Remove resolveImportMeta from the plugin and do the text replacement in its transform hook

### Change 13

`shouldTransformCachedModule` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Code that reads or defines shouldTransformCachedModule on a Vite Plugin
- **Why** The Plugin type no longer declares shouldTransformCachedModule
- **Fix** Remove the shouldTransformCachedModule hook and keep the plugin logic in the transform hook

### Change 14

`target` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 1.

- Look for Vite configuration that leaves build.target unset
- **Why** The resolved default for build.target no longer lists an older Chrome version
- **Fix** Set build.target explicitly to the browser versions the app supports

### Change 15

`transformWithEsbuild` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Plugins or scripts that call transformWithEsbuild in a project that does not list esbuild as a devDependency
- **Why** The transformWithEsbuild call rejects with Error when esbuild is absent from the project
- **Fix** The caller can use transformWithOxc, which transforms the source without esbuild
