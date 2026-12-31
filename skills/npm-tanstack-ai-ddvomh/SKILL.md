---
name: npm-tanstack-ai-ddvomh
description: Lists tested changes in the npm package @tanstack/ai, versions 1.0.0 to 1.17.0, with fixes. Use when writing, reviewing or upgrading code that imports @tanstack/ai.
---

# @tanstack/ai

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/ec4cb335-9500-4d88-89d4-26166bcb2dbe)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 20 of 649 listed changes. See the [official guide](https://github.com/TanStack/ai/blob/53d3fffee2c6e622a734baefaad667fd0f4f4505/packages/ai/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`StreamProcessor`](#change-1) · starts a new message for text that arrives after the STEP_FINISHED of a model call · `>=1.17.0 <2.0.0`
- [`chat`](#change-2) · The chat options type rejects an options object that has no threadId · `>=1.0.0 <2.0.0`
- [`chat`](#change-3) · A streamed result that does not satisfy the Standard Schema in outputSchema now produces RUN_ERROR. · `>=1.0.0 <2.0.0`
- [`chat`](#change-4) · gives the adapter an array of text parts, so a string search on the user content misses the text · `>=1.17.0 <2.0.0`
- [`chat`](#change-5) · drops the STEP_STARTED event that the adapter yields before onChunk can observe it · `>=1.17.0 <2.0.0`
- [`chunkIndex`](#change-6) · ctx.chunkIndex in onChunk is one higher for the text chunk of a single model call · `>=1.17.0 <2.0.0`
- [`defaultModelOptions`](#change-7) · A private defaultModelOptions field in the subclass conflicts with the field now declared by the base adapter class · `>=1.12.0 <2.0.0`
- [`generationParamsFromBody`](#change-8) · rejects a body that holds only the generation input · `>=1.0.0 <2.0.0`
- [`generationParamsFromBody`](#change-9) · rejects a body without threadId · `>=1.0.0 <2.0.0`
- [`generationParamsFromBody`](#change-10) · rejects a body without runId · `>=1.0.0 <2.0.0`
- [`onMessagesChange`](#change-11) · stays silent when a MESSAGES_SNAPSHOT repeats the messages already held · `>=1.17.0 <2.0.0`
- [`onStreamEnd`](#change-12) · is not called when StreamProcessor receives a standalone MESSAGES_SNAPSHOT · `>=1.17.0 <2.0.0`
- [`outputSchema`](#change-13) · With outputSchema and tools, RUN_FINISHED arrives after a tool turn and ahead of the structured result · `>=1.17.0 <2.0.0`
- [`summarize`](#change-14) · The summarize options type rejects an options object that has no threadId · `>=1.0.0 <2.0.0`
- [`threadId`](#change-15) · The generateImage options type now requires threadId · `>=1.0.0 <2.0.0`
- [`threadId`](#change-16) · The generateAudio options type now requires threadId · `>=1.0.0 <2.0.0`
- [`threadId`](#change-17) · The generateVideo options type now requires threadId · `>=1.0.0 <2.0.0`
- [`threadId`](#change-18) · The generateSpeech options type now requires threadId · `>=1.0.0 <2.0.0`
- [`threadId`](#change-19) · The generateTranscription options type now requires threadId · `>=1.0.0 <2.0.0`
- [`toolName`](#change-20) · The toolName field on a TOOL_CALL_START chunk no longer has a string type · `>=1.0.0 <2.0.0`

### Change 1

`StreamProcessor` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Code that expects one StreamProcessor message to hold the text of several model calls
- **Why** StreamProcessor starts a new message for text that arrives after the STEP_FINISHED of a model call
- **Fix** Read the text across all messages returned by getMessages

### Change 2

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for chat calls whose options omit threadId
- **Why** The chat options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the chat options

### Change 3

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for chat calls with outputSchema and stream: true where the model result can differ from the schema
- **Why** A streamed result that does not satisfy the Standard Schema in outputSchema now produces RUN_ERROR.
- **Fix** Change outputSchema so its validation accepts the result shape the model actually returns.

### Change 4

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Custom chat adapters that read user message content as a string
- **Why** chat gives the adapter an array of text parts, so a string search on the user content misses the text
- **Fix** Read the content of each text part in the adapter when chat supplies an array

### Change 5

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Custom adapters that yield STEP_STARTED events for onChunk middleware to observe
- **Why** chat drops the STEP_STARTED event that the adapter yields before onChunk can observe it
- **Fix** Adapter progress reaches onChunk when the adapter yields it as a custom event instead of STEP_STARTED

### Change 6

`chunkIndex` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for ctx.chunkIndex read in middleware onChunk to get the position of a text chunk
- **Why** ctx.chunkIndex in onChunk is one higher for the text chunk of a single model call
- **Fix** A counter in onChunk that skips STEP_STARTED and STEP_FINISHED gives the text chunk its earlier position

### Change 7

`defaultModelOptions` applies to `>=1.12.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for A custom adapter subclass that declares its own private defaultModelOptions field
- **Why** A private defaultModelOptions field in the subclass conflicts with the field now declared by the base adapter class
- **Fix** Remove the subclass field and read the inherited defaultModelOptions

### Change 8

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Place the generation input in forwardedProps and include threadId and runId in the body

### Change 9

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body with forwardedProps and no threadId
- **Why** generationParamsFromBody rejects a body without threadId
- **Fix** Include a string threadId in the body

### Change 10

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body with forwardedProps and no runId
- **Why** generationParamsFromBody rejects a body without runId
- **Fix** Include a string runId in the body

### Change 11

`onMessagesChange` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for onMessagesChange callbacks used to detect each MESSAGES_SNAPSHOT
- **Why** onMessagesChange stays silent when a MESSAGES_SNAPSHOT repeats the messages already held
- **Fix** Code that needs the messages after an unchanged MESSAGES_SNAPSHOT can read them from getMessages on the StreamProcessor

### Change 12

`onStreamEnd` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for onStreamEnd callbacks that detect history loaded by a standalone MESSAGES_SNAPSHOT
- **Why** onStreamEnd is not called when StreamProcessor receives a standalone MESSAGES_SNAPSHOT
- **Fix** Loaded history is observable through the onMessagesChange callback, which fires when the snapshot changes the messages

### Change 13

`outputSchema` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for A streamed chat call with outputSchema and tools whose reader stops at the earliest RUN_FINISHED event
- **Why** With outputSchema and tools, RUN_FINISHED arrives after a tool turn and ahead of the structured result
- **Fix** The structured result for outputSchema is available to a reader that continues past RUN_FINISHED until the stream is done

### Change 14

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for summarize calls whose options omit threadId
- **Why** The summarize options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the summarize options

### Change 15

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Options for generateImage that omit threadId
- **Why** The generateImage options type now requires threadId
- **Fix** The generateImage options need a stable threadId for the conversation

### Change 16

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Options for generateAudio that omit threadId
- **Why** The generateAudio options type now requires threadId
- **Fix** The generateAudio options need a stable threadId for the conversation

### Change 17

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Options for generateVideo that omit threadId
- **Why** The generateVideo options type now requires threadId
- **Fix** The generateVideo options need a stable threadId for the conversation

### Change 18

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Options for generateSpeech that omit threadId
- **Why** The generateSpeech options type now requires threadId
- **Fix** The generateSpeech options need a stable threadId for the conversation

### Change 19

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Options for generateTranscription that omit threadId
- **Why** The generateTranscription options type now requires threadId
- **Fix** The generateTranscription options need a stable threadId for the conversation

### Change 20

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Reads of toolName on TOOL_CALL_START chunks
- **Why** The toolName field on a TOOL_CALL_START chunk no longer has a string type
- **Fix** The tool name is available as a string on toolCallName
