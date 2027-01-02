---
name: npm-tanstack-ai-ddvomh
description: Lists tested changes in the npm package @tanstack/ai, versions 1.0.0 to 1.17.0, with fixes. Use when writing, reviewing or upgrading code that imports @tanstack/ai.
---

# @tanstack/ai

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/ec4cb335-9500-4d88-89d4-26166bcb2dbe)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 85 of 410 listed changes. See the [official guide](https://github.com/TanStack/ai/blob/372be2998c006349bd08506a3d0e3c42f7d7a156/docs/migration/v1.md) (Guide 1) for details.

## Changes

- [`AGUIEventType`](references/changes-1.md#change-1) · The package no longer exports the AGUIEventType type. · `>=1.0.0 <2.0.0`
- [`AGUIEventType`](references/changes-1.md#change-2) · The AGUIEventType import no longer compiles · `>=1.0.0 <2.0.0`
- [`ApprovalRequestedEvent`](references/changes-1.md#change-3) · The package no longer exports the ApprovalRequestedEvent type. · `>=1.0.0 <2.0.0`
- [`ApprovalRequestedEvent`](references/changes-1.md#change-4) · The ApprovalRequestedEvent import no longer compiles · `>=1.0.0 <2.0.0`
- [`BaseVideoAdapter`](references/changes-1.md#change-5) · A concrete BaseVideoAdapter subclass without getVideo no longer compiles · `>=1.0.0 <2.0.0`
- [`ImageUsage`](references/changes-1.md#change-6) · The ImageUsage type is no longer exported from @tanstack/ai · `>=1.0.0 <2.0.0`
- [`ImageUsage`](references/changes-1.md#change-7) · The package no longer exports the ImageUsage type, so the import fails to compile. · `>=1.0.0 <2.0.0`
- [`OtelSpanKind`](references/changes-1.md#change-8) · The otel middleware module no longer exports the OtelSpanKind type. · `>=1.0.0 <2.0.0`
- [`OtelSpanKind`](references/changes-1.md#change-9) · The OtelSpanKind import no longer compiles · `>=1.0.0 <2.0.0`
- [`RUN_ERROR`](references/changes-1.md#change-10) · The client does not read the message nested inside the error object of a RUN_ERROR event · `>=1.0.0 <2.0.0`
- [`RUN_ERROR`](references/changes-1.md#change-11) · The client ignores the text inside the nested error object of a RUN_ERROR event · `>=1.0.0 <2.0.0`
- [`STEP_FINISHED`](references/changes-1.md#change-12) · StreamProcessor leaves model thoughts carried by a STEP_FINISHED event out of the message it builds · `>=1.0.0 <2.0.0`
- [`STEP_STARTED`](references/changes-1.md#change-13) · The chat stream contains a STEP_STARTED event for a model call that has no reasoning · `>=1.0.0 <2.0.0`
- [`StreamChunkType`](references/changes-1.md#change-14) · The package no longer exports the StreamChunkType type. · `>=1.0.0 <2.0.0`
- [`StreamChunkType`](references/changes-1.md#change-15) · The StreamChunkType import no longer compiles · `>=1.0.0 <2.0.0`
- [`StreamProcessor`](references/changes-1.md#change-16) · The message built by StreamProcessor does not carry the time given in metadata.tanstack.createdAt · `>=1.17.0 <2.0.0`
- [`StreamProcessor`](references/changes-1.md#change-17) · starts a new message for thinking that arrives after the STEP_FINISHED of a model call · `>=1.17.0 <2.0.0`
- [`ToolInputAvailableEvent`](references/changes-1.md#change-18) · The package no longer exports the ToolInputAvailableEvent type. · `>=1.0.0 <2.0.0`
- [`ToolInputAvailableEvent`](references/changes-1.md#change-19) · The ToolInputAvailableEvent import no longer compiles · `>=1.0.0 <2.0.0`
- [`UsageTotals`](references/changes-1.md#change-20) · The UsageTotals import no longer compiles · `>=1.0.0 <2.0.0`
- [`UsageTotals`](references/changes-1.md#change-21) · The package no longer exports the UsageTotals type. · `>=1.0.0 <2.0.0`
- [`VideoAdapter`](references/changes-1.md#change-22) · An object without getVideo is no longer assignable to VideoAdapter · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-1.md#change-23) · The text search on the message content misses because the content is now an array of parts · `>=1.17.0 <2.0.0`
- [`chat`](references/changes-1.md#change-24) · The chat options type rejects the conversationId property. · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-1.md#change-25) · The options type of chat rejects an object that has no threadId. · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-1.md#change-26) · The chat options type rejects an options object that has no threadId · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-1.md#change-27) · The text property no longer includes text events that carry subagentRunId from a subagent started by a tool call · `>=1.12.0 <2.0.0`
- [`chat`](references/changes-1.md#change-28) · The first event of the resumed chat stream is RUN_STARTED instead of a tool event · `>=1.17.0 <2.0.0`
- [`chat`](references/changes-1.md#change-29) · The chat stream contains a STEP_STARTED event for a model call that has no reasoning · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-1.md#change-30) · The event after RUN_STARTED is now STEP_STARTED instead of the start of the text message · `>=1.17.0 <2.0.0`
- [`chat`](references/changes-1.md#change-31) · The adapter receives no threadId when the caller of chat omits it. · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-1.md#change-32) · The STEP_STARTED event from the adapter no longer reaches the reader of the chat stream · `>=1.17.0 <2.0.0`
- [`chat`](references/changes-2.md#change-33) · The chat options type rejects an object that has no threadId. · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-2.md#change-34) · The opening event of the chat stream is now RUN_STARTED instead of the event the adapter yields · `>=1.17.0 <2.0.0`
- [`chat`](references/changes-2.md#change-35) · The adapter receives no threadId when the chat call omits it. · `>=1.0.0 <2.0.0`
- [`chatParamsFromRequest`](references/changes-2.md#change-36) · no longer returns an app metadata key that the client put on a tool message · `>=1.7.0 <2.0.0`
- [`chatParamsFromRequestBody`](references/changes-2.md#change-37) · The result of chatParamsFromRequestBody no longer holds the request context array under context · `>=1.0.0 <2.0.0`
- [`chatParamsFromRequestBody`](references/changes-2.md#change-38) · The result of chatParamsFromRequestBody no longer has the request context array under context · `>=1.0.0 <2.0.0`
- [`chunkIndex`](references/changes-2.md#change-39) · ctx.chunkIndex for a message content chunk now includes the STEP event that opens the model call · `>=1.17.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-40) · The middleware context no longer exposes the configured conversation identifier as conversationId. · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-41) · The middleware context type has no conversationId property. · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-42) · The middleware context no longer carries the conversationId value given to chat · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-43) · The chat options type rejects conversationId as an unknown property. · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-44) · The TextOptions type no longer declares conversationId · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-45) · chat does not pass the conversationId value to the adapter as its threadId · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-46) · ctx.conversationId does not hold the conversation id inside chat middleware. · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-47) · The chat options type rejects conversationId as an unknown property. · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-48) · The options type of chat no longer has a conversationId property · `>=1.0.0 <2.0.0`
- [`convertMessagesToModelMessages`](references/changes-2.md#change-49) · returns null content for a wire user message with empty text · `>=1.17.0 <2.0.0`
- [`defaultModelOptions`](references/changes-2.md#change-50) · The base adapter class now declares defaultModelOptions, so a subclass with a private field of that name fails type checking · `>=1.12.0 <2.0.0`
- [`durationSeconds`](references/changes-2.md#change-51) · The durationSeconds property no longer exists on the TokenUsage type · `>=1.0.0 <2.0.0`
- [`durationSeconds`](references/changes-2.md#change-52) · TokenUsage no longer declares durationSeconds, so reading it fails type checking · `>=1.0.0 <2.0.0`
- [`generateImage`](references/changes-2.md#change-53) · The options type of generateImage rejects an object that has no threadId. · `>=1.0.0 <2.0.0`
- [`generateImage`](references/changes-2.md#change-54) · The generateImage options type rejects an options object that has no threadId. · `>=1.0.0 <2.0.0`
- [`generationParamsFromBody`](references/changes-2.md#change-55) · rejects a body that holds only the generation input · `>=1.0.0 <2.0.0`
- [`generationParamsFromBody`](references/changes-2.md#change-56) · rejects a body that holds only the generation input · `>=1.0.0 <2.0.0`
- [`generationParamsFromBody`](references/changes-2.md#change-57) · rejects a body that holds only the generation input · `>=1.0.0 <2.0.0`
- [`generationParamsFromRequest`](references/changes-2.md#change-58) · throws for a body that holds only the input. · `>=1.0.0 <2.0.0`
- [`generationParamsFromRequest`](references/changes-2.md#change-59) · rejects a request body that has no AG-UI envelope · `>=1.0.0 <2.0.0`
- [`getVideo`](references/changes-2.md#change-60) · BaseVideoAdapter now requires getVideo, so a subclass without that method fails type checking · `>=1.0.0 <2.0.0`
- [`getVideoJobStatus`](references/changes-2.md#change-61) · no longer returns the expected url when the adapter defines only getVideoUrl · `>=1.0.0 <2.0.0`
- [`getVideoJobStatus`](references/changes-2.md#change-62) · no longer returns the url from an adapter that only implements getVideoUrl. · `>=1.0.0 <2.0.0`
- [`getVideoUrl`](references/changes-2.md#change-63) · BaseVideoAdapter no longer declares getVideoUrl, so the direct call fails type checking · `>=1.0.0 <2.0.0`
- [`getVideoUrl`](references/changes-2.md#change-64) · The VideoAdapter type no longer declares getVideoUrl · `>=1.0.0 <2.0.0`
- [`getVideoUrl`](references/changes-3.md#change-65) · The VideoAdapter type no longer declares getVideoUrl · `>=1.0.0 <2.0.0`
- [`getVideoUrl`](references/changes-3.md#change-66) · The BaseVideoAdapter type no longer declares getVideoUrl · `>=1.0.0 <2.0.0`
- [`onChunk`](references/changes-3.md#change-67) · The onChunk handler now receives STEP events for a model call · `>=1.17.0 <2.0.0`
- [`onMessagesChange`](references/changes-3.md#change-68) · The onMessagesChange callback is not called when TOOL_CALL_RESULT repeats a result the chat already shows · `>=1.17.0 <2.0.0`
- [`onMessagesChange`](references/changes-3.md#change-69) · stays silent when a MESSAGES_SNAPSHOT repeats the messages already held · `>=1.17.0 <2.0.0`
- [`onStreamEnd`](references/changes-3.md#change-70) · The onStreamEnd callback is not called for a standalone MESSAGES_SNAPSHOT passed to processChunk · `>=1.17.0 <2.0.0`
- [`outputSchema`](references/changes-3.md#change-71) · The first RUN_FINISHED event now arrives after the tool turn and before the response text · `>=1.17.0 <2.0.0`
- [`startAssistantMessage`](references/changes-3.md#change-72) · The removed startAssistantMessage method on StreamProcessor fails with a TypeError · `>=1.0.0 <2.0.0`
- [`startAssistantMessage`](references/changes-3.md#change-73) · Reading an id from startAssistantMessage throws because the method is gone. · `>=1.0.0 <2.0.0`
- [`streamToText`](references/changes-3.md#change-74) · leaves out text events that carry subagentRunId from a subagent started by a tool call · `>=1.12.0 <2.0.0`
- [`summarize`](references/changes-3.md#change-75) · The options type of summarize requires threadId, so a call with only an adapter and text does not compile. · `>=1.0.0 <2.0.0`
- [`summarize`](references/changes-3.md#change-76) · The summarize options type rejects an options object that has no threadId · `>=1.0.0 <2.0.0`
- [`summarize`](references/changes-3.md#change-77) · The summarize options type rejects an options object that has no threadId. · `>=1.0.0 <2.0.0`
- [`summarize`](references/changes-3.md#change-78) · The options type of summarize rejects an object that has no threadId. · `>=1.0.0 <2.0.0`
- [`threadId`](references/changes-3.md#change-79) · The chat options type rejects an options object that lacks threadId. · `>=1.0.0 <2.0.0`
- [`threadId`](references/changes-3.md#change-80) · The chat options type rejects an options object that has no threadId. · `>=1.0.0 <2.0.0`
- [`toolName`](references/changes-3.md#change-81) · The toolName property no longer exists on the TOOL_CALL_START chunk type · `>=1.0.0 <2.0.0`
- [`toolName`](references/changes-3.md#change-82) · The type of a TOOL_CALL_START chunk no longer declares the toolName property. · `>=1.0.0 <2.0.0`
- [`toolName`](references/changes-3.md#change-83) · The toolName property no longer exists on the ToolCallStartEvent type · `>=1.0.0 <2.0.0`
- [`unitsBilled`](references/changes-3.md#change-84) · The unitsBilled property no longer exists on the TokenUsage type · `>=1.0.0 <2.0.0`
- [`unitsBilled`](references/changes-3.md#change-85) · TokenUsage no longer declares unitsBilled, so reading it fails type checking · `>=1.0.0 <2.0.0`

## Other guides

[Guide 2](https://github.com/TanStack/ai/blob/372be2998c006349bd08506a3d0e3c42f7d7a156/packages/ai/CHANGELOG.md) · [Guide 3](https://github.com/TanStack/ai/blob/53d3fffee2c6e622a734baefaad667fd0f4f4505/packages/ai/CHANGELOG.md) · [Guide 4](https://github.com/TanStack/ai/blob/9ef238130d64ce40bb5a2f0f9b671ba9d82f1cec/docs/migration/v1.md)
[Guide 5](https://github.com/TanStack/ai/blob/9ef238130d64ce40bb5a2f0f9b671ba9d82f1cec/packages/ai/CHANGELOG.md) · [Guide 6](https://tanstack.com/ai/latest/docs/migration/v1)
