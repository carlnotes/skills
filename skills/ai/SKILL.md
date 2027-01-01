---
name: ai
description: Lists tested changes in the npm package ai, versions 7.0.0 to 7.1.23, with fixes. Use when writing, reviewing or upgrading code that imports ai.
---

# ai

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/2ead9679-13ac-4076-8b12-7974740f6b72)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 38 of 184 listed changes. See the [official guide](https://github.com/vercel/ai/blob/f86e2d714fbe346f845cd413a4f2bb346ee8bdbc/packages/ai/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`CallSettings`](#change-1) · The CallSettings type no longer declares the timeout property · `>=7.0.0 <8.0.0`
- [`CallSettings`](#change-2) · Reading timeout from a CallSettings value is a type error because the property was removed from the type · `>=7.0.0 <8.0.0`
- [`CommonJS`](#change-3) · The package entry point for ai now resolves to an ES module. · `>=7.0.0 <8.0.0`
- [`FinishReason`](#change-4) · The assertNever call in the default branch fails type checking on the interrupted member of FinishReason · `>=7.0.149 <8.0.0`
- [`OutputInterface`](#change-5) · The ai package no longer exports the OutputInterface type, so the import fails to compile · `>=7.0.0 <7.0.66`
- [`TelemetryIntegration`](#change-6) · The TelemetryIntegration type import no longer compiles because ai does not export that name · `>=7.0.0 <8.0.0`
- [`TelemetryIntegration`](#change-7) · The TelemetryIntegration type import no longer compiles · `>=7.0.0 <8.0.0`
- [`TelemetrySettings`](#change-8) · The ai package no longer exports a type named TelemetrySettings · `>=7.0.0 <8.0.0`
- [`TelemetrySettings`](#change-9) · The ai package no longer exports a type named TelemetrySettings · `>=7.0.0 <8.0.0`
- [`ToolResultOutput`](#change-10) · A ToolResultOutput value holding the deprecated media type part fails type checking · `>=7.0.0 <8.0.0`
- [`contextSchema`](#change-11) · The needsApproval callback is no longer reached when the toolsContext entry fails contextSchema validation · `>=7.0.0 <8.0.0`
- [`data`](#change-12) · The data property of a file part reaching middleware is no longer a plain string · `>=7.0.0 <8.0.0`
- [`experimental_activeTools`](#change-13) · streamText passes a tool left out of experimental_activeTools to the model · `>=7.0.0 <8.0.0`
- [`experimental_activeTools`](#change-14) · generateText passes a tool left out of experimental_activeTools to the model · `>=7.0.0 <8.0.0`
- [`experimental_activeTools`](#change-15) · generateText ignores experimental_activeTools and passes the full tool set to the model · `>=7.0.0 <8.0.0`
- [`experimental_context`](#change-16) · The options parameter of a tool callback no longer has an experimental_context property · `>=7.0.0 <8.0.0`
- [`experimental_generateImage`](#change-17) · was removed. · `>=7.0.0 <8.0.0`
- [`experimental_output`](#change-18) · generateText ignores the experimental_output option and returns output as a plain string · `>=7.0.0 <8.0.0`
- [`experimental_output`](#change-19) · Reading experimental_output on a generateText result gives undefined · `>=7.0.0 <8.0.0`
- [`experimental_output`](#change-20) · generateText ignores the experimental_output option and returns the output as a plain string · `>=7.0.0 <8.0.0`
- [`experimental_output`](#change-21) · The experimental_output property on the generateText result is undefined · `>=7.0.0 <8.0.0`
- [`experimental_prepareStep`](#change-22) · generateText no longer calls the callback passed as experimental_prepareStep · `>=7.0.0 <8.0.0`
- [`generateObject`](#change-23) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`generateText`](#change-24) · passes a string temperature call setting through to the model · `>=7.0.155 <8.0.0`
- [`generateText`](#change-25) · The file part data property seen by middleware is no longer the bare string passed to generateText · `>=7.0.0 <8.0.0`
- [`generateText`](#change-26) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`isToolOrDynamicToolUIPart`](#change-27) · was removed. · `>=7.0.0 <8.0.0`
- [`metadata`](#change-28) · The telemetry settings type rejects the metadata field during type checking · `>=7.0.0 <8.0.0`
- [`metadata`](#change-29) · The metadata field in telemetry settings no longer compiles · `>=7.0.0 <8.0.0`
- [`prepareToolsAndToolChoice`](#change-30) · was removed. · `>=7.0.0 <8.0.0`
- [`smoothStream`](#change-31) · accepts an unsupported chunking string at creation · `>=7.0.155 <8.0.0`
- [`streamObject`](#change-32) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`streamText`](#change-33) · now calls the model with a message whose text part is not a string · `>=7.0.155 <8.0.0`
- [`toUIMessageChunk`](#change-34) · includes the original tool execution error text in errorText by default · `>=7.0.171 <8.0.0`
- [`toUIMessageChunk`](#change-35) · includes the original invalid tool call error text in errorText by default · `>=7.0.171 <8.0.0`
- [`toUIMessageStream`](#change-36) · now puts the original invalid tool call error text in the UI message chunk · `>=7.0.171 <8.0.0`
- [`toUIMessageStream`](#change-37) · now puts the original tool execution error text in the UI message chunk · `>=7.0.171 <8.0.0`
- [`toolsContext`](#change-38) · The tool callback is no longer reached when its toolsContext entry fails contextSchema validation · `>=7.0.0 <8.0.0`

### Change 1

`CallSettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads timeout from a value typed as CallSettings
- **Why** The CallSettings type no longer declares the timeout property
- **Fix** Declare timeout in the application's own type alongside CallSettings where the code still reads it

### Change 2

`CallSettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads the timeout property from a value typed as CallSettings
- **Why** Reading timeout from a CallSettings value is a type error because the property was removed from the type
- **Fix** Declare timeout in your own settings type alongside CallSettings where your code reads it

### Change 3

`CommonJS` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that depends on a CommonJS build of ai.
- **Why** The package entry point for ai now resolves to an ES module.
- **Fix** Use the ES module build of ai.

### Change 4

`FinishReason` applies to `>=7.0.149 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A switch over FinishReason whose default branch passes the remaining value to an assertNever function
- **Why** The assertNever call in the default branch fails type checking on the interrupted member of FinishReason
- **Fix** The switch over FinishReason needs an interrupted case ahead of its default branch

### Change 5

`OutputInterface` applies to `>=7.0.0 <7.0.66`. Checked through `7.0.65`. Guide 1.

- Look for Type imports of OutputInterface from the ai package
- **Why** The ai package no longer exports the OutputInterface type, so the import fails to compile
- **Fix** Remove the OutputInterface import and infer the type from the value that Output.text returns

### Change 6

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type import no longer compiles because ai does not export that name
- **Fix** Telemetry is the new name of the exported type for custom telemetry objects

### Change 7

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type import no longer compiles
- **Fix** The type import uses the new name Telemetry

### Change 8

`TelemetrySettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetrySettings from the ai package
- **Why** The ai package no longer exports a type named TelemetrySettings
- **Fix** Import the TelemetryOptions type in place of TelemetrySettings

### Change 9

`TelemetrySettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetrySettings from the ai package
- **Why** The ai package no longer exports a type named TelemetrySettings
- **Fix** The type import and its annotations need the new name TelemetryOptions

### Change 10

`ToolResultOutput` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Tool results typed as ToolResultOutput that still include the deprecated media type part
- **Why** A ToolResultOutput value holding the deprecated media type part fails type checking
- **Fix** The caller can replace the deprecated media type part in ToolResultOutput with a file data part

### Change 11

`contextSchema` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Tools with a needsApproval callback whose toolsContext entry does not match their contextSchema
- **Why** The needsApproval callback is no longer reached when the toolsContext entry fails contextSchema validation
- **Fix** The toolsContext entry for the tool needs to match its contextSchema before the approval callback is reached

### Change 12

`data` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Middleware that reads the data property of a file part as a plain string
- **Why** The data property of a file part reaching middleware is no longer a plain string
- **Fix** Middleware reads the type tag on the data property of the file part

### Change 13

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls that set experimental_activeTools
- **Why** streamText passes a tool left out of experimental_activeTools to the model
- **Fix** The activeTools option limits which tools streamText passes to the model

### Change 14

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for experimental_activeTools passed to generateText with a list that leaves out a configured tool
- **Why** generateText passes a tool left out of experimental_activeTools to the model
- **Fix** Rename the experimental_activeTools option to activeTools in the generateText call

### Change 15

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for experimental_activeTools passed to generateText to limit the tools offered to the model
- **Why** generateText ignores experimental_activeTools and passes the full tool set to the model
- **Fix** Rename the experimental_activeTools option to activeTools in the generateText call

### Change 16

`experimental_context` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Tool callbacks that access experimental_context on their options parameter
- **Why** The options parameter of a tool callback no longer has an experimental_context property
- **Fix** The property on the tool callback options parameter is now named context

### Change 17

`experimental_generateImage` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Uses of experimental_generateImage.
- **Why** experimental_generateImage was removed.
- **Fix** generateImage in ai

### Change 18

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that pass the experimental_output option
- **Why** generateText ignores the experimental_output option and returns output as a plain string
- **Fix** Rename the experimental_output option to output in the generateText call

### Change 19

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Reads of experimental_output on a generateText result
- **Why** Reading experimental_output on a generateText result gives undefined
- **Fix** Read the output property on the generateText result

### Change 20

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that pass the experimental_output option
- **Why** generateText ignores the experimental_output option and returns the output as a plain string
- **Fix** Pass the output specification to generateText through the output option

### Change 21

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Reads of experimental_output on the result of generateText
- **Why** The experimental_output property on the generateText result is undefined
- **Fix** Read the output property on the generateText result

### Change 22

`experimental_prepareStep` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that pass the experimental_prepareStep option
- **Why** generateText no longer calls the callback passed as experimental_prepareStep
- **Fix** Rename the experimental_prepareStep option to prepareStep in generateText calls

### Change 23

`generateObject` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateObject calls that rely on a rejection for malformed messages from untyped sources
- **Why** generateObject now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach generateObject

### Change 24

`generateText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls whose temperature call setting comes from untyped input as a string
- **Why** generateText passes a string temperature call setting through to the model
- **Fix** Convert the temperature call setting to a number before it reaches generateText

### Change 25

`generateText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Model middleware used with generateText that reads file part data directly as a string
- **Why** The file part data property seen by middleware is no longer the bare string passed to generateText
- **Fix** Check the type tag on the file part data property and read the content from its nested data property

### Change 26

`generateText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that rely on a rejection for malformed messages from untyped sources
- **Why** generateText now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach generateText

### Change 27

`isToolOrDynamicToolUIPart` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Uses of isToolOrDynamicToolUIPart.
- **Why** isToolOrDynamicToolUIPart was removed.
- **Fix** No replacement named in the release notes

### Change 28

`metadata` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for metadata field in the telemetry settings of a generateText call
- **Why** The telemetry settings type rejects the metadata field during type checking
- **Fix** Remove the metadata field from the telemetry settings

### Change 29

`metadata` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Telemetry settings objects that include a metadata field
- **Why** The metadata field in telemetry settings no longer compiles
- **Fix** Remove the metadata field from the telemetry settings object

### Change 30

`prepareToolsAndToolChoice` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Uses of prepareToolsAndToolChoice.
- **Why** prepareToolsAndToolChoice was removed.
- **Fix** prepareTools and prepareToolChoice

### Change 31

`smoothStream` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for smoothStream calls whose chunking option comes from untyped input
- **Why** smoothStream accepts an unsupported chunking string at creation
- **Fix** Check that an untyped chunking string is a supported value before it reaches smoothStream

### Change 32

`streamObject` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamObject calls that rely on a rejection for malformed messages from untyped sources
- **Why** streamObject now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach streamObject

### Change 33

`streamText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls that rely on a rejection for malformed messages from untyped sources
- **Why** streamText now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach streamText

### Change 34

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for toUIMessageChunk converting failed tool executions without redactToolErrors
- **Why** toUIMessageChunk includes the original tool execution error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps tool execution error text out of the chunk from toUIMessageChunk

### Change 35

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for toUIMessageChunk converting invalid tool calls without redactToolErrors
- **Why** toUIMessageChunk includes the original invalid tool call error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps invalid tool call error text out of the chunk from toUIMessageChunk

### Change 36

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for toUIMessageStream calls without onError on streams where the model can produce an invalid tool call
- **Why** toUIMessageStream now puts the original invalid tool call error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps invalid tool call error text masked

### Change 37

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for toUIMessageStream calls without onError on streams where a tool can fail
- **Why** toUIMessageStream now puts the original tool execution error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps tool execution error text masked

### Change 38

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Tools with a contextSchema whose toolsContext entry has a field of the wrong type
- **Why** The tool callback is no longer reached when its toolsContext entry fails contextSchema validation
- **Fix** The toolsContext entry for the tool needs to match the contextSchema declared on that tool
