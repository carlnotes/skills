---
name: vite
description: Lists tested changes in the npm package vite, versions 8.0.0 to 8.4.6, with fixes. Use when writing, reviewing or upgrading code that imports vite.
---

# vite

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/70b094c4-cb6b-4b2c-ab3a-fde96a312319)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 19 of 381 listed changes. See the [official guide](https://github.com/vitejs/vite/blob/744c1c3c6a98234674b51a081467c4c17e16337f/packages/vite/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`build`](#change-1) · The value caught from build does not expose the plugin error code on its own code property · `>=8.0.0 <9.0.0`
- [`build.minify`](#change-2) · The default resolved build.minify value no longer matches the former default minifier name · `>=8.0.0 <9.0.0`
- [`build.target`](#change-3) · The default build.target no longer includes Chrome 107 · `>=8.0.0 <9.0.0`
- [`build.target`](#change-4) · The default build.target resolves to a browser list without Edge 107 · `>=8.0.0 <9.0.0`
- [`build.target`](#change-5) · The default build.target no longer includes Firefox 104 · `>=8.0.0 <9.0.0`
- [`build.target`](#change-6) · The resolved default for build.target no longer contains Safari 16.0 · `>=8.0.0 <9.0.0`
- [`build.target`](#change-7) · The resolved build.target for 'baseline-widely-available' no longer contains chrome107 · `>=8.0.0 <9.0.0`
- [`define`](#change-8) · Each use of the define constant in the built code receives its own copy of the object · `>=8.0.0 <9.0.0`
- [`generateBundle`](#change-9) · A file assigned directly onto the bundle object in generateBundle is missing from the build output · `>=8.0.0 <9.0.0`
- [`generateBundle`](#change-10) · State stored under the bundle object in one generateBundle hook is not found with the bundle object of a later hook · `>=8.0.0 <9.0.0`
- [`manualChunks`](#change-11) · The type of output.manualChunks no longer accepts an object · `>=8.0.0 <9.0.0`
- [`moduleType`](#change-12) · Rolldown sets the module type from the .txt extension, so the JavaScript returned by the load hook is missing from the bundle as running code · `>=8.0.0 <9.0.0`
- [`optimizeDeps.rollupOptions`](#change-13) · The optimizeDeps.rollupOptions property no longer exists on the dependency optimizer options type · `>=8.4.0 <9.0.0`
- [`renderChunk`](#change-14) · The renderChunk hook receives chunk code after ordinary comments have been removed · `>=8.0.0 <9.0.0`
- [`renderDynamicImport`](#change-15) · The Plugin type no longer has a renderDynamicImport property · `>=8.0.0 <9.0.0`
- [`resolveImportMeta`](#change-16) · The Plugin type no longer accepts a resolveImportMeta property · `>=8.0.0 <9.0.0`
- [`shouldTransformCachedModule`](#change-17) · The Plugin type has no shouldTransformCachedModule property · `>=8.0.0 <9.0.0`
- [`target`](#change-18) · The resolved default for build.target no longer lists an older Chrome version · `>=8.0.0 <9.0.0`
- [`transformWithEsbuild`](#change-19) · The transformWithEsbuild call rejects with Error when esbuild is absent from the project · `>=8.0.0 <9.0.0`

## Other guides

[Guide 2](https://vite.dev/guide/migration)

### Change 1

`build` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Catch blocks around build that read code directly on the caught error
- **Why** The value caught from build does not expose the plugin error code on its own code property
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

`build.target` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A Vite config with no build.target value in an app that still supports Edge 107
- **Why** The default build.target resolves to a browser list without Edge 107
- **Fix** An explicit build.target list in the Vite config can include Edge 107

### Change 5

`build.target` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A Vite config that leaves build.target unset for an app that supports Firefox 104
- **Why** The default build.target no longer includes Firefox 104
- **Fix** An explicit build.target browser list that names Firefox 104 keeps it in the resolved config

### Change 6

`build.target` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A Vite config with no build.target value in an app that supports Safari 16.0
- **Why** The resolved default for build.target no longer contains Safari 16.0
- **Fix** An explicit build.target browser list that names Safari 16.0 keeps that version in the resolved config

### Change 7

`build.target` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A Vite config where build.target is 'baseline-widely-available' and the app still supports Chrome 107
- **Why** The resolved build.target for 'baseline-widely-available' no longer contains chrome107
- **Fix** An explicit browser list in build.target that names chrome107 keeps that version in the resolved config

### Change 8

`define` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for An object passed as a define value and used in several places that rely on one shared object
- **Why** Each use of the define constant in the built code receives its own copy of the object
- **Fix** Assign the define constant to one variable in the source and reuse that variable wherever the same object is needed

### Change 9

`generateBundle` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A plugin generateBundle hook that adds an output file by assigning a property on the bundle object
- **Why** A file assigned directly onto the bundle object in generateBundle is missing from the build output
- **Fix** Emit the extra file with this.emitFile inside the generateBundle hook

### Change 10

`generateBundle` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Plugins that use the generateBundle bundle object as a map key or compare its identity between hooks
- **Why** State stored under the bundle object in one generateBundle hook is not found with the bundle object of a later hook
- **Fix** Key state shared between generateBundle hooks by output file name rather than by the bundle object

### Change 11

`manualChunks` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for An object assigned to output.manualChunks that maps chunk names to module lists
- **Why** The type of output.manualChunks no longer accepts an object
- **Fix** Chunk groups move from the manualChunks object to the codeSplitting option

### Change 12

`moduleType` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Plugin load hooks that return JavaScript for a .txt id without moduleType
- **Why** Rolldown sets the module type from the .txt extension, so the JavaScript returned by the load hook is missing from the bundle as running code
- **Fix** Add moduleType: 'js' to the object returned by the load hook

### Change 13

`optimizeDeps.rollupOptions` applies to `>=8.4.0 <9.0.0`. Checked through `8.4.6`. Guide 1.

- Look for optimizeDeps.rollupOptions
- **Why** The optimizeDeps.rollupOptions property no longer exists on the dependency optimizer options type
- **Fix** Move the dependency optimizer bundler settings to optimizeDeps.rolldownOptions

### Change 14

`renderChunk` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A plugin renderChunk hook that searches the chunk code for ordinary comments
- **Why** The renderChunk hook receives chunk code after ordinary comments have been removed
- **Fix** A plugin can read comments in its transform hook and keep the result for use in renderChunk

### Change 15

`renderDynamicImport` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Code typed with Plugin that uses the renderDynamicImport hook
- **Why** The Plugin type no longer has a renderDynamicImport property
- **Fix** Move the dynamic import replacement into the plugin transform hook

### Change 16

`resolveImportMeta` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A plugin object typed as Plugin that defines the resolveImportMeta hook
- **Why** The Plugin type no longer accepts a resolveImportMeta property
- **Fix** Remove resolveImportMeta from the plugin and do the text replacement in its transform hook

### Change 17

`shouldTransformCachedModule` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Plugin code that reads or defines the shouldTransformCachedModule hook
- **Why** The Plugin type has no shouldTransformCachedModule property
- **Fix** Remove use of shouldTransformCachedModule and keep plugin code on hooks the Plugin type still declares, such as transform

### Change 18

`target` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 1.

- Look for Vite configuration that leaves build.target unset
- **Why** The resolved default for build.target no longer lists an older Chrome version
- **Fix** Set build.target explicitly to the browser versions the app supports

### Change 19

`transformWithEsbuild` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Plugins or scripts that call transformWithEsbuild in a project that does not list esbuild as a devDependency
- **Why** The transformWithEsbuild call rejects with Error when esbuild is absent from the project
- **Fix** The caller can use transformWithOxc, which transforms the source without esbuild
