---
name: ai
description: Lists tested changes in the npm package ai, versions 7.0.0 to 7.1.23, with fixes. Use when writing, reviewing or upgrading code that imports ai.
---

# ai

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/2ead9679-13ac-4076-8b12-7974740f6b72)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 52 of 182 listed changes. See the [official guide](https://github.com/vercel/ai/blob/f86e2d714fbe346f845cd413a4f2bb346ee8bdbc/packages/ai/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`CallSettings`](references/changes-1.md#change-1) · The CallSettings type no longer declares the timeout property · `>=7.0.0 <8.0.0`
- [`CallSettings`](references/changes-1.md#change-2) · The CallSettings type import from ai fails to compile · `>=7.0.0 <8.0.0`
- [`CallSettings`](references/changes-1.md#change-3) · Reading timeout from a CallSettings value is a type error because the property was removed from the type · `>=7.0.0 <8.0.0`
- [`CommonJS`](references/changes-1.md#change-4) · The package entry point for ai now resolves to an ES module. · `>=7.0.0 <8.0.0`
- [`FinishReason`](references/changes-1.md#change-5) · A Record keyed by FinishReason without an interrupted property fails type checking · `>=7.0.149 <8.0.0`
- [`FinishReason`](references/changes-1.md#change-6) · The assertNever call in the default branch fails type checking on the interrupted member of FinishReason · `>=7.0.149 <8.0.0`
- [`ModelCallStreamPart`](references/changes-1.md#change-7) · The ModelCallStreamPart type import fails to compile because ai no longer exports that name · `>=7.0.0 <8.0.0`
- [`OutputInterface`](references/changes-1.md#change-8) · The ai package no longer exports the OutputInterface type, so the import fails to compile · `>=7.0.0 <8.0.0`
- [`TelemetryIntegration`](references/changes-1.md#change-9) · The TelemetryIntegration type import no longer compiles because ai does not export that name · `>=7.0.0 <8.0.0`
- [`TelemetryIntegration`](references/changes-1.md#change-10) · The TelemetryIntegration type import no longer compiles · `>=7.0.0 <8.0.0`
- [`TelemetrySettings`](references/changes-1.md#change-11) · The ai package no longer exports a type named TelemetrySettings · `>=7.0.0 <8.0.0`
- [`TelemetrySettings`](references/changes-1.md#change-12) · The ai package no longer exports a type named TelemetrySettings · `>=7.0.0 <8.0.0`
- [`ToolCallOptions`](references/changes-1.md#change-13) · The ai package no longer exports the ToolCallOptions type · `>=7.0.0 <8.0.0`
- [`ToolResultOutput`](references/changes-1.md#change-14) · A ToolResultOutput value holding the deprecated media type part fails type checking · `>=7.0.0 <8.0.0`
- [`ToolResultOutput`](references/changes-1.md#change-15) · content that uses the removed media part no longer type checks · `>=7.0.0 <8.0.0`
- [`contextSchema`](references/changes-1.md#change-16) · The needsApproval callback is no longer reached when the toolsContext entry fails contextSchema validation · `>=7.0.0 <8.0.0`
- [`data`](references/changes-1.md#change-17) · The data property of a file part reaching middleware is no longer a plain string · `>=7.0.0 <8.0.0`
- [`evaluate`](references/changes-1.md#change-18) · was removed. · `>=7.0.128 <8.0.0`
- [`experimental_activeTools`](references/changes-1.md#change-19) · streamText passes a tool left out of experimental_activeTools to the model · `>=7.0.0 <8.0.0`
- [`experimental_activeTools`](references/changes-1.md#change-20) · generateText passes a tool left out of experimental_activeTools to the model · `>=7.0.0 <8.0.0`
- [`experimental_activeTools`](references/changes-1.md#change-21) · generateText ignores experimental_activeTools and passes the full tool set to the model · `>=7.0.0 <8.0.0`
- [`experimental_context`](references/changes-1.md#change-22) · The experimental_context property is missing from the options that the tool callback receives · `>=7.0.0 <8.0.0`
- [`experimental_context`](references/changes-1.md#change-23) · The options parameter of a tool callback no longer has an experimental_context property · `>=7.0.0 <8.0.0`
- [`experimental_generateImage`](references/changes-1.md#change-24) · was removed. · `>=7.0.0 <8.0.0`
- [`experimental_output`](references/changes-1.md#change-25) · generateText ignores the experimental_output option and returns output as a plain string · `>=7.0.0 <8.0.0`
- [`experimental_output`](references/changes-1.md#change-26) · Reading experimental_output on a generateText result gives undefined · `>=7.0.0 <8.0.0`
- [`experimental_output`](references/changes-1.md#change-27) · generateText ignores the experimental_output option and returns the output as a plain string · `>=7.0.0 <8.0.0`
- [`experimental_output`](references/changes-1.md#change-28) · The experimental_output property on the generateText result is undefined · `>=7.0.0 <8.0.0`
- [`experimental_prepareStep`](references/changes-1.md#change-29) · generateText ignores the callback supplied as experimental_prepareStep · `>=7.0.0 <8.0.0`
- [`experimental_prepareStep`](references/changes-1.md#change-30) · generateText no longer calls the callback passed as experimental_prepareStep · `>=7.0.0 <8.0.0`
- [`generateObject`](references/changes-1.md#change-31) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`generateText`](references/changes-1.md#change-32) · passes a string temperature call setting through to the model · `>=7.0.155 <8.0.0`
- [`generateText`](references/changes-2.md#change-33) · The file part data property seen by middleware is no longer the bare string passed to generateText · `>=7.0.0 <8.0.0`
- [`generateText`](references/changes-2.md#change-34) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`isToolOrDynamicToolUIPart`](references/changes-2.md#change-35) · was removed. · `>=7.0.0 <8.0.0`
- [`metadata`](references/changes-2.md#change-36) · The telemetry settings type rejects the metadata field during type checking · `>=7.0.0 <8.0.0`
- [`metadata`](references/changes-2.md#change-37) · The metadata field in telemetry settings no longer compiles · `>=7.0.0 <8.0.0`
- [`onFinish`](references/changes-2.md#change-38) · The onFinish callback is not called when the UI message stream completes · `>=7.0.0 <8.0.0`
- [`onFinish`](references/changes-2.md#change-39) · The onFinish callback is not called when the ui message stream ends · `>=7.0.0 <8.0.0`
- [`onStepFinish`](references/changes-2.md#change-40) · generateText does not call the callback supplied as onStepFinish · `>=7.0.0 <8.0.0`
- [`prepareToolsAndToolChoice`](references/changes-2.md#change-41) · was removed. · `>=7.0.0 <8.0.0`
- [`reasoning`](references/changes-2.md#change-42) · A Record keyed by the reasoning option type fails to compile when it has no max entry · `>=7.0.129 <8.0.0`
- [`smoothStream`](references/changes-2.md#change-43) · accepts an unsupported chunking string at creation · `>=7.0.155 <8.0.0`
- [`stepCountIs`](references/changes-2.md#change-44) · was removed. · `>=7.0.0 <8.0.0`
- [`streamObject`](references/changes-2.md#change-45) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`streamText`](references/changes-2.md#change-46) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`toUIMessageChunk`](references/changes-2.md#change-47) · includes the original tool execution error text in errorText by default · `>=7.0.171 <8.0.0`
- [`toUIMessageChunk`](references/changes-2.md#change-48) · includes the original invalid tool call error text in errorText by default · `>=7.0.171 <8.0.0`
- [`toUIMessageStream`](references/changes-2.md#change-49) · now puts the original invalid tool call error text in the UI message chunk · `>=7.0.171 <8.0.0`
- [`toUIMessageStream`](references/changes-2.md#change-50) · now puts the original tool error text in the errorText sent to the client · `>=7.0.171 <8.0.0`
- [`toUIMessageStream`](references/changes-2.md#change-51) · now puts the original tool execution error text in the UI message chunk · `>=7.0.171 <8.0.0`
- [`toolsContext`](references/changes-2.md#change-52) · The tool callback is no longer reached when its toolsContext entry fails contextSchema validation · `>=7.0.0 <8.0.0`
