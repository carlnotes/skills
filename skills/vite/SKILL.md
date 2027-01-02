---
name: vite
description: Lists tested changes in the npm package vite, versions 8.0.0 to 8.4.6, with fixes. Use when writing, reviewing or upgrading code that imports vite.
---

# vite

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/70b094c4-cb6b-4b2c-ab3a-fde96a312319)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 7 of 376 listed changes. See the [official guide](https://github.com/vitejs/vite/blob/744c1c3c6a98234674b51a081467c4c17e16337f/packages/vite/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`build.minify`](#change-1) · The default resolved build.minify value no longer matches the former default minifier name · `>=8.0.0 <9.0.0`
- [`build.target`](#change-2) · The default build.target no longer includes Chrome 107 · `>=8.0.0 <9.0.0`
- [`optimizeDeps.rollupOptions`](#change-3) · The optimizeDeps.rollupOptions property no longer exists on the dependency optimizer options type · `>=8.4.0 <9.0.0`
- [`renderDynamicImport`](#change-4) · The Plugin type no longer has a renderDynamicImport property · `>=8.0.0 <9.0.0`
- [`resolveImportMeta`](#change-5) · The Plugin type no longer accepts a resolveImportMeta property · `>=8.0.0 <9.0.0`
- [`target`](#change-6) · The resolved default for build.target no longer lists an older Chrome version · `>=8.0.0 <9.0.0`
- [`transformWithEsbuild`](#change-7) · The transformWithEsbuild call rejects with Error when esbuild is absent from the project · `>=8.0.0 <9.0.0`

## Other guides

[Guide 2](https://vite.dev/guide/migration)

### Change 1

`build.minify` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Code that reads the resolved build.minify value and compares it with the former default minifier name
- **Why** The default resolved build.minify value no longer matches the former default minifier name
- **Fix** The comparison on the resolved build.minify value needs to recognize the name of the new default minifier

### Change 2

`build.target` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A Vite config that leaves build.target unset while the app still supports Chrome 107
- **Why** The default build.target no longer includes Chrome 107
- **Fix** Set build.target explicitly to the browser versions the app supports

### Change 3

`optimizeDeps.rollupOptions` applies to `>=8.4.0 <9.0.0`. Checked through `8.4.6`. Guide 1.

- Look for optimizeDeps.rollupOptions
- **Why** The optimizeDeps.rollupOptions property no longer exists on the dependency optimizer options type
- **Fix** Move the dependency optimizer bundler settings to optimizeDeps.rolldownOptions

### Change 4

`renderDynamicImport` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Code typed with Plugin that uses the renderDynamicImport hook
- **Why** The Plugin type no longer has a renderDynamicImport property
- **Fix** Move the dynamic import replacement into the plugin transform hook

### Change 5

`resolveImportMeta` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for A plugin object typed as Plugin that defines the resolveImportMeta hook
- **Why** The Plugin type no longer accepts a resolveImportMeta property
- **Fix** Remove resolveImportMeta from the plugin and do the text replacement in its transform hook

### Change 6

`target` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 1.

- Look for Vite configuration that leaves build.target unset
- **Why** The resolved default for build.target no longer lists an older Chrome version
- **Fix** Set build.target explicitly to the browser versions the app supports

### Change 7

`transformWithEsbuild` applies to `>=8.0.0 <9.0.0`. Checked through `8.4.6`. Guide 2.

- Look for Plugins or scripts that call transformWithEsbuild in a project that does not list esbuild as a devDependency
- **Why** The transformWithEsbuild call rejects with Error when esbuild is absent from the project
- **Fix** The caller can use transformWithOxc, which transforms the source without esbuild
