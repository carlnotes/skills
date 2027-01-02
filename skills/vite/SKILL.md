---
name: vite
description: Lists tested changes in the npm package vite, versions 8.0.0 to 8.4.6, with fixes. Use when writing, reviewing or upgrading code that imports vite.
---

# vite

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/70b094c4-cb6b-4b2c-ab3a-fde96a312319)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 11 of 141 listed changes. See the [official guide](https://github.com/vitejs/vite/blob/744c1c3c6a98234674b51a081467c4c17e16337f/packages/vite/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`build`](#change-1) · The value caught from a failed build no longer carries the plugin failure code in its own code property · `>=8.0.0 <9.0.0`
- [`build.minify`](#change-2) · The default resolved build.minify value no longer matches the former default minifier name · `>=8.0.0 <9.0.0`
- [`build.target`](#change-3) · The default build.target no longer includes Chrome 107 · `>=8.0.0 <9.0.0`
- [`bundle`](#change-4) · The bundle object saved in one generateBundle hook is a different reference in the next plugin's generateBundle hook. · `>=8.0.0 <9.0.0`
- [`define`](#change-5) · Each use of the define name receives its own copy of the object. · `>=8.0.0 <9.0.0`
- [`generateBundle`](#change-6) · A file assigned to bundle in generateBundle is missing from the build output. · `>=8.0.0 <9.0.0`
- [`optimizeDeps.rollupOptions`](#change-7) · The optimizeDeps.rollupOptions property no longer exists on the dependency optimizer options type · `>=8.4.0 <9.0.0`
- [`renderDynamicImport`](#change-8) · The Plugin type no longer has a renderDynamicImport property · `>=8.0.0 <9.0.0`
- [`resolveImportMeta`](#change-9) · The Plugin type no longer accepts a resolveImportMeta property · `>=8.0.0 <9.0.0`
- [`shouldTransformCachedModule`](#change-10) · The Plugin type no longer declares shouldTransformCachedModule · `>=8.0.0 <9.0.0`
- [`target`](#change-11) · The resolved default for build.target no longer lists an older Chrome version · `>=8.0.0 <9.0.0`

## Other guides

[Guide 2](https://vite.dev/guide/migration)

### Change 1

`build` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Code that catches a build failure and reads code directly from the caught error
- **Why** The value caught from a failed build no longer carries the plugin failure code in its own code property
- **Fix** Read code from the individual entries in the errors array of the value caught from build

### Change 2

`build.minify` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Code that reads the resolved build.minify value and compares it with the former default minifier name
- **Why** The default resolved build.minify value no longer matches the former default minifier name
- **Fix** The comparison on the resolved build.minify value needs to recognize the name of the new default minifier

### Change 3

`build.target` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A Vite config that leaves build.target unset while the app still supports Chrome 107
- **Why** The default build.target no longer includes Chrome 107
- **Fix** Set build.target explicitly to the browser versions the app supports

### Change 4

`bundle` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Plugins that keep the bundle object from one hook and rely on its identity in another hook
- **Why** The bundle object saved in one generateBundle hook is a different reference in the next plugin's generateBundle hook.
- **Fix** Match output between hooks by file name and read from the bundle object passed to the current hook.

### Change 5

`define` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for An object passed to define whose name is used more than once in a module
- **Why** Each use of the define name receives its own copy of the object.
- **Fix** Assign the define value to one constant in the module and use that constant wherever the shared object is needed.

### Change 6

`generateBundle` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A plugin that adds an output file by assigning to a property of bundle inside generateBundle
- **Why** A file assigned to bundle in generateBundle is missing from the build output.
- **Fix** The plugin can add the file through this.emitFile inside generateBundle.

### Change 7

`optimizeDeps.rollupOptions` applies to `>=8.4.0 <9.0.0`. Checked through `8.4.6`. Guide 1.

- Look for optimizeDeps.rollupOptions
- **Why** The optimizeDeps.rollupOptions property no longer exists on the dependency optimizer options type
- **Fix** Move the dependency optimizer bundler settings to optimizeDeps.rolldownOptions

### Change 8

`renderDynamicImport` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Code typed with Plugin that uses the renderDynamicImport hook
- **Why** The Plugin type no longer has a renderDynamicImport property
- **Fix** Move the dynamic import replacement into the plugin transform hook

### Change 9

`resolveImportMeta` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A plugin object typed as Plugin that defines the resolveImportMeta hook
- **Why** The Plugin type no longer accepts a resolveImportMeta property
- **Fix** Remove resolveImportMeta from the plugin and do the text replacement in its transform hook

### Change 10

`shouldTransformCachedModule` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Code that reads or defines shouldTransformCachedModule on a Vite Plugin
- **Why** The Plugin type no longer declares shouldTransformCachedModule
- **Fix** Remove the shouldTransformCachedModule hook and keep the plugin logic in the transform hook

### Change 11

`target` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 1.

- Look for Vite configuration that leaves build.target unset
- **Why** The resolved default for build.target no longer lists an older Chrome version
- **Fix** Set build.target explicitly to the browser versions the app supports
