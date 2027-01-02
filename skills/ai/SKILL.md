---
name: ai
description: Lists tested changes in the npm package ai, versions 7.0.0 to 7.1.23, with fixes. Use when writing, reviewing or upgrading code that imports ai.
---

# ai

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/2ead9679-13ac-4076-8b12-7974740f6b72)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 80 of 567 listed changes. See the [official guide](https://github.com/vercel/ai/blob/e41be63e22146a69a7984c87ffa13d500832bb49/packages/ai/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`CallSettings`](references/changes-1.md#change-1) · The CallSettings type no longer declares the timeout property · `>=7.0.0 <8.0.0`
- [`CallSettings`](references/changes-1.md#change-2) · Reading timeout from a CallSettings value is a type error because the property was removed from the type · `>=7.0.0 <8.0.0`
- [`CommonJS`](references/changes-1.md#change-3) · The package entry point for ai now resolves to an ES module. · `>=7.0.0 <8.0.0`
- [`FinishReason`](references/changes-1.md#change-4) · The assignment fails type checking because FinishReason now includes interrupted and the hand-written union does not · `>=7.0.149 <8.0.0`
- [`FinishReason`](references/changes-1.md#change-5) · The assertNever call in the default branch fails type checking on the interrupted member of FinishReason · `>=7.0.149 <8.0.0`
- [`OutputInterface`](references/changes-1.md#change-6) · The ai package no longer exports the OutputInterface type, so the import fails to compile · `>=7.0.0 <7.0.66`
- [`TelemetryIntegration`](references/changes-1.md#change-7) · The TelemetryIntegration type is no longer exported from ai · `>=7.0.0 <8.0.0`
- [`TelemetryIntegration`](references/changes-1.md#change-8) · The TelemetryIntegration type import no longer compiles because ai does not export that name · `>=7.0.0 <8.0.0`
- [`TelemetryIntegration`](references/changes-1.md#change-9) · The TelemetryIntegration type is no longer exported from ai under that name. · `>=7.0.0 <8.0.0`
- [`TelemetryIntegration`](references/changes-1.md#change-10) · The TelemetryIntegration type import no longer compiles · `>=7.0.0 <8.0.0`
- [`TelemetrySettings`](references/changes-1.md#change-11) · The ai package no longer exports a type named TelemetrySettings · `>=7.0.0 <8.0.0`
- [`TelemetrySettings`](references/changes-1.md#change-12) · The ai package no longer exports a type named TelemetrySettings · `>=7.0.0 <8.0.0`
- [`ToolCallOptions`](references/changes-1.md#change-13) · The ai package no longer exports the ToolCallOptions type · `>=7.0.0 <8.0.0`
- [`ToolExecutionOptions`](references/changes-1.md#change-14) · A bare ToolExecutionOptions annotation fails to compile because the type is now generic over the context · `>=7.0.0 <8.0.0`
- [`ToolResultOutput`](references/changes-1.md#change-15) · A ToolResultOutput value holding the deprecated media type part fails type checking · `>=7.0.0 <8.0.0`
- [`ToolResultOutput`](references/changes-1.md#change-16) · Schema validation rejects a ToolResultOutput that holds the removed media type part · `>=7.0.0 <8.0.0`
- [`byteLength`](references/changes-1.md#change-17) · The type of audio.byteLength now includes undefined · `>=7.0.163 <8.0.0`
- [`contextSchema`](references/changes-1.md#change-18) · The needsApproval callback is no longer reached when the toolsContext entry fails contextSchema validation · `>=7.0.0 <8.0.0`
- [`custom`](references/changes-1.md#change-19) · The type of a ContentPart no longer fits a closed list that leaves out custom · `>=7.0.0 <8.0.0`
- [`data`](references/changes-1.md#change-20) · The data property of a file part reaching middleware is no longer a plain string · `>=7.0.0 <8.0.0`
- [`experimental_activeTools`](references/changes-1.md#change-21) · The generateText options type no longer accepts experimental_activeTools · `>=7.0.0 <8.0.0`
- [`experimental_activeTools`](references/changes-1.md#change-22) · streamText passes a tool left out of experimental_activeTools to the model · `>=7.0.0 <8.0.0`
- [`experimental_activeTools`](references/changes-1.md#change-23) · generateText passes a tool left out of experimental_activeTools to the model · `>=7.0.0 <8.0.0`
- [`experimental_activeTools`](references/changes-1.md#change-24) · The streamText options type no longer accepts experimental_activeTools · `>=7.0.0 <8.0.0`
- [`experimental_activeTools`](references/changes-1.md#change-25) · generateText ignores experimental_activeTools and passes the full tool set to the model · `>=7.0.0 <8.0.0`
- [`experimental_context`](references/changes-1.md#change-26) · The onFinish event no longer has the experimental_context value given to generateText · `>=7.0.0 <8.0.0`
- [`experimental_context`](references/changes-1.md#change-27) · The options parameter of a tool callback no longer has an experimental_context property · `>=7.0.0 <8.0.0`
- [`experimental_context`](references/changes-1.md#change-28) · Reading experimental_context through ToolExecutionOptions fails type checking when the type argument is left out · `>=7.0.0 <8.0.0`
- [`experimental_generateImage`](references/changes-1.md#change-29) · was removed. · `>=7.0.0 <8.0.0`
- [`experimental_output`](references/changes-1.md#change-30) · generateText ignores the experimental_output option and returns output as a plain string · `>=7.0.0 <8.0.0`
- [`experimental_output`](references/changes-1.md#change-31) · Reading experimental_output on a generateText result gives undefined · `>=7.0.0 <8.0.0`
- [`experimental_output`](references/changes-1.md#change-32) · The output of streamText resolves to a plain string when the specification is passed as experimental_output · `>=7.0.0 <8.0.0`
- [`experimental_output`](references/changes-2.md#change-33) · streamText ignores experimental_output and its output promise resolves to a plain string · `>=7.0.0 <8.0.0`
- [`experimental_output`](references/changes-2.md#change-34) · generateText ignores the experimental_output option and returns the output as a plain string · `>=7.0.0 <8.0.0`
- [`experimental_output`](references/changes-2.md#change-35) · The experimental_output property on the generateText result is undefined · `>=7.0.0 <8.0.0`
- [`experimental_prepareStep`](references/changes-2.md#change-36) · generateText no longer calls the callback passed as experimental_prepareStep · `>=7.0.0 <8.0.0`
- [`experimental_prepareStep`](references/changes-2.md#change-37) · The generateText options type no longer accepts the experimental_prepareStep property · `>=7.0.0 <8.0.0`
- [`experimental_telemetry`](references/changes-2.md#change-38) · The onStepFinish event no longer contains the functionId set in experimental_telemetry · `>=7.0.0 <8.0.0`
- [`experimental_telemetry`](references/changes-2.md#change-39) · The onStepFinish event no longer contains the metadata set in experimental_telemetry · `>=7.0.0 <8.0.0`
- [`generateObject`](references/changes-2.md#change-40) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`generateText`](references/changes-2.md#change-41) · passes a string temperature call setting through to the model · `>=7.0.155 <8.0.0`
- [`generateText`](references/changes-2.md#change-42) · The file part data property seen by middleware is no longer the bare string passed to generateText · `>=7.0.0 <8.0.0`
- [`generateText`](references/changes-2.md#change-43) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`generateText`](references/changes-2.md#change-44) · rejects a system role entry in messages when allowSystemInMessages is unset · `>=7.0.0 <8.0.0`
- [`generateText`](references/changes-2.md#change-45) · The onStepFinish event of generateText no longer carries functionId from the telemetry settings · `>=7.0.0 <8.0.0`
- [`isToolOrDynamicToolUIPart`](references/changes-2.md#change-46) · was removed. · `>=7.0.0 <8.0.0`
- [`mediaType`](references/changes-2.md#change-47) · The type of audio.mediaType now includes undefined · `>=7.0.163 <8.0.0`
- [`metadata`](references/changes-2.md#change-48) · The telemetry settings type rejects the metadata field during type checking · `>=7.0.0 <8.0.0`
- [`metadata`](references/changes-2.md#change-49) · The metadata field in telemetry settings no longer compiles · `>=7.0.0 <8.0.0`
- [`prepareToolsAndToolChoice`](references/changes-2.md#change-50) · was removed. · `>=7.0.0 <8.0.0`
- [`runtimeContext`](references/changes-2.md#change-51) · prepareStep no longer receives the shared value under experimental_context · `>=7.0.0 <8.0.0`
- [`runtimeContext`](references/changes-2.md#change-52) · The onFinish event no longer contains the shared value under experimental_context · `>=7.0.0 <8.0.0`
- [`safeValidateUIMessages`](references/changes-2.md#change-53) · The issues from a single safeValidateUIMessages call cover only the first invalid message · `>=7.0.171 <8.0.0`
- [`safeValidateUIMessages`](references/changes-2.md#change-54) · The issue for an invalid text part has no nested errors array · `>=7.0.171 <8.0.0`
- [`safeValidateUIMessages`](references/changes-2.md#change-55) · The issue for a non-JSON value in providerMetadata no longer has a nested errors array · `>=7.0.171 <8.0.0`
- [`safeValidateUIMessages`](references/changes-2.md#change-56) · stops at the first invalid part of a message · `>=7.0.171 <8.0.0`
- [`smoothStream`](references/changes-2.md#change-57) · accepts an unsupported chunking string at creation · `>=7.0.155 <8.0.0`
- [`streamObject`](references/changes-2.md#change-58) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`streamText`](references/changes-2.md#change-59) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`streamText`](references/changes-2.md#change-60) · does not reach the model for messages with a system role entry when allowSystemInMessages is unset · `>=7.0.0 <8.0.0`
- [`telemetry`](references/changes-2.md#change-61) · The experimental_onStepStart event no longer contains the metadata set in the telemetry settings · `>=7.0.0 <8.0.0`
- [`telemetry`](references/changes-2.md#change-62) · The onStepFinish event no longer contains the function identifier from the telemetry settings · `>=7.0.0 <8.0.0`
- [`telemetry`](references/changes-2.md#change-63) · The event passed to the finish callback no longer contains the telemetry function identifier · `>=7.0.0 <8.0.0`
- [`telemetry`](references/changes-2.md#change-64) · The experimental_onStepStart event no longer contains the functionId set in the telemetry settings · `>=7.0.0 <8.0.0`
- [`telemetry`](references/changes-3.md#change-65) · The experimental_onStart event no longer contains the metadata set in the telemetry settings · `>=7.0.0 <8.0.0`
- [`telemetry`](references/changes-3.md#change-66) · The onStepFinish event no longer contains the metadata from the telemetry settings · `>=7.0.0 <8.0.0`
- [`telemetry`](references/changes-3.md#change-67) · The tracer in experimental_telemetry receives no span from generateText. · `>=7.0.0 <8.0.0`
- [`telemetry`](references/changes-3.md#change-68) · The experimental_onStart event no longer contains the functionId set in the telemetry settings · `>=7.0.0 <8.0.0`
- [`telemetry`](references/changes-3.md#change-69) · The onFinish event of generateText no longer carries the metadata from the telemetry settings · `>=7.0.0 <8.0.0`
- [`toUIMessageChunk`](references/changes-3.md#change-70) · includes the original tool execution error text in errorText by default · `>=7.0.171 <8.0.0`
- [`toUIMessageChunk`](references/changes-3.md#change-71) · includes the original invalid tool call error text in errorText by default · `>=7.0.171 <8.0.0`
- [`toUIMessageStream`](references/changes-3.md#change-72) · now puts the original invalid tool call error text in the UI message chunk · `>=7.0.171 <8.0.0`
- [`toUIMessageStream`](references/changes-3.md#change-73) · now puts the original tool execution error text in the UI message chunk · `>=7.0.171 <8.0.0`
- [`tool`](references/changes-3.md#change-74) · validateUIMessages returns a saved finished call to an unavailable tool as a dynamic tool part, so a match on its static part type fails · `>=7.0.83 <8.0.0`
- [`tool`](references/changes-3.md#change-75) · The onChunk callback in streamText reads the shared state before the async onInputStart callback has updated it · `>=7.0.0 <8.0.0`
- [`tool`](references/changes-3.md#change-76) · Inline file data in a tool result reaches model middleware as an object instead of a plain string. · `>=7.0.0 <8.0.0`
- [`tool`](references/changes-3.md#change-77) · The file content in the tool result reaches the middleware with a different part type. · `>=7.0.0 <8.0.0`
- [`toolsContext`](references/changes-3.md#change-78) · The shared experimental_context value is absent from the options of a generateText tool callback · `>=7.0.0 <8.0.0`
- [`toolsContext`](references/changes-3.md#change-79) · The tool callback is no longer reached when its toolsContext entry fails contextSchema validation · `>=7.0.0 <8.0.0`
- [`validateUIMessages`](references/changes-3.md#change-80) · Editing a nested providerMetadata value on the validated message changes the same object in the input messages · `>=7.0.174 <8.0.0`

## Other guides

[Guide 2](https://github.com/vercel/ai/blob/f86e2d714fbe346f845cd413a4f2bb346ee8bdbc/packages/ai/CHANGELOG.md)
