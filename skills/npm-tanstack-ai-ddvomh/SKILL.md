---
name: npm-tanstack-ai-ddvomh
description: Lists tested changes in the npm package @tanstack/ai, versions 1.0.0 to 1.17.0, with fixes. Use when writing, reviewing or upgrading code that imports @tanstack/ai.
---

# @tanstack/ai

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/ec4cb335-9500-4d88-89d4-26166bcb2dbe)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 9 of 648 listed changes. See the [official guide](https://github.com/TanStack/ai/blob/53d3fffee2c6e622a734baefaad667fd0f4f4505/packages/ai/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`StreamProcessor`](#change-1) · starts a new message for thinking that arrives after the STEP_FINISHED of a model call · `>=1.17.0 <2.0.0`
- [`chat`](#change-2) · The chat options type rejects the conversationId property · `>=1.0.0 <2.0.0`
- [`chat`](#change-3) · The chat options type rejects an options object that has no threadId · `>=1.0.0 <2.0.0`
- [`generationParamsFromBody`](#change-4) · rejects a body that holds only the generation input · `>=1.0.0 <2.0.0`
- [`generationParamsFromBody`](#change-5) · rejects a body that holds only the generation input · `>=1.0.0 <2.0.0`
- [`generationParamsFromBody`](#change-6) · rejects a body that holds only the generation input · `>=1.0.0 <2.0.0`
- [`onMessagesChange`](#change-7) · stays silent when a MESSAGES_SNAPSHOT repeats the messages already held · `>=1.17.0 <2.0.0`
- [`summarize`](#change-8) · The summarize options type rejects an options object that has no threadId · `>=1.0.0 <2.0.0`
- [`toolName`](#change-9) · The toolName property no longer exists on the TOOL_CALL_START chunk type · `>=1.0.0 <2.0.0`

## Other guides

[Guide 2](https://tanstack.com/ai/latest/docs/migration/v1)

### Change 1

`StreamProcessor` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Code that expects one StreamProcessor message to hold earlier text and the thinking of a later model call
- **Why** StreamProcessor starts a new message for thinking that arrives after the STEP_FINISHED of a model call
- **Fix** Read text and thinking parts across all messages returned by getMessages

### Change 2

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Calls to chat that pass the conversationId option
- **Why** The chat options type rejects the conversationId property
- **Fix** Rename the conversationId option to threadId in the chat call and review the value passed to it

### Change 3

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for chat calls whose options omit threadId
- **Why** The chat options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the chat options

### Change 4

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Place the generation input in forwardedProps and include threadId and runId in the body

### Change 5

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input, with no threadId
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Build the body as a RunAgentInput with string threadId and runId, and place the generation input in forwardedProps

### Change 6

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Include string threadId and runId values in the body and place the generation input under forwardedProps

### Change 7

`onMessagesChange` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for onMessagesChange callbacks used to detect each MESSAGES_SNAPSHOT
- **Why** onMessagesChange stays silent when a MESSAGES_SNAPSHOT repeats the messages already held
- **Fix** Code that needs the messages after an unchanged MESSAGES_SNAPSHOT can read them from getMessages on the StreamProcessor

### Change 8

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for summarize calls whose options omit threadId
- **Why** The summarize options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the summarize options

### Change 9

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Reads of toolName on TOOL_CALL_START chunks
- **Why** The toolName property no longer exists on the TOOL_CALL_START chunk type
- **Fix** The tool name is available on the toolCallName property of the chunk
