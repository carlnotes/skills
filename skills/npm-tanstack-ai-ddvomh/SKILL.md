---
name: npm-tanstack-ai-ddvomh
description: Lists tested changes in the npm package @tanstack/ai, versions 1.0.0 to 1.17.0, with fixes. Use when writing, reviewing or upgrading code that imports @tanstack/ai.
---

# @tanstack/ai

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/ec4cb335-9500-4d88-89d4-26166bcb2dbe)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 72 of 403 listed changes. See the [official guide](https://github.com/TanStack/ai/blob/53d3fffee2c6e622a734baefaad667fd0f4f4505/packages/ai/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`AGUIEventType`](references/changes-1.md#change-1) · The package no longer exports the AGUIEventType type. · `>=1.0.0 <2.0.0`
- [`AGUIEventType`](references/changes-1.md#change-2) · The AGUIEventType import no longer compiles · `>=1.0.0 <2.0.0`
- [`ApprovalRequestedEvent`](references/changes-1.md#change-3) · The package no longer exports the ApprovalRequestedEvent type. · `>=1.0.0 <2.0.0`
- [`ApprovalRequestedEvent`](references/changes-1.md#change-4) · The ApprovalRequestedEvent import no longer compiles · `>=1.0.0 <2.0.0`
- [`BaseVideoAdapter.prototype.getVideoUrl`](references/changes-1.md#change-5) · was removed. · `>=1.0.0 <2.0.0`
- [`ImageUsage`](references/changes-1.md#change-6) · The package no longer exports the ImageUsage type. · `>=1.0.0 <2.0.0`
- [`ImageUsage`](references/changes-1.md#change-7) · The ImageUsage import no longer compiles · `>=1.0.0 <2.0.0`
- [`OtelSpanKind`](references/changes-1.md#change-8) · The otel middleware module no longer exports the OtelSpanKind type. · `>=1.0.0 <2.0.0`
- [`OtelSpanKind`](references/changes-1.md#change-9) · The OtelSpanKind import no longer compiles · `>=1.0.0 <2.0.0`
- [`RUN_ERROR`](references/changes-1.md#change-10) · The client does not read the message nested inside the error object of a RUN_ERROR event · `>=1.0.0 <2.0.0`
- [`RUN_ERROR`](references/changes-1.md#change-11) · The client ignores the text inside the nested error object of a RUN_ERROR event · `>=1.0.0 <2.0.0`
- [`STEP_FINISHED`](references/changes-1.md#change-12) · Thinking text in a STEP_FINISHED event does not produce a thinking part in the message · `>=1.0.0 <2.0.0`
- [`STEP_FINISHED`](references/changes-1.md#change-13) · The client does not add a thinking part from STEP_FINISHED text · `>=1.0.0 <2.0.0`
- [`STEP_FINISHED`](references/changes-1.md#change-14) · for a model-call step splits one streamed text message into two messages · `>=1.0.0 <2.0.0`
- [`STEP_STARTED`](references/changes-1.md#change-15) · The chat stream contains STEP_STARTED for a model call that produced no reasoning · `>=1.0.0 <2.0.0`
- [`StreamChunkType`](references/changes-1.md#change-16) · The package no longer exports the StreamChunkType type. · `>=1.0.0 <2.0.0`
- [`StreamChunkType`](references/changes-1.md#change-17) · The StreamChunkType import no longer compiles · `>=1.0.0 <2.0.0`
- [`StreamProcessor`](references/changes-1.md#change-18) · starts a new message for thinking that arrives after the STEP_FINISHED of a model call · `>=1.17.0 <2.0.0`
- [`ToolInputAvailableEvent`](references/changes-1.md#change-19) · The package no longer exports the ToolInputAvailableEvent type. · `>=1.0.0 <2.0.0`
- [`ToolInputAvailableEvent`](references/changes-1.md#change-20) · The ToolInputAvailableEvent import no longer compiles · `>=1.0.0 <2.0.0`
- [`UsageTotals`](references/changes-1.md#change-21) · The UsageTotals import no longer compiles · `>=1.0.0 <2.0.0`
- [`UsageTotals`](references/changes-1.md#change-22) · The package no longer exports the UsageTotals type. · `>=1.0.0 <2.0.0`
- [`VideoAdapter`](references/changes-1.md#change-23) · The VideoAdapter type rejects an adapter object that has no getVideo method. · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-1.md#change-24) · The first event from chat is RUN_STARTED when the adapter sends none · `>=1.17.0 <2.0.0`
- [`chat`](references/changes-1.md#change-25) · Middleware onChunk no longer receives a STEP_STARTED event that the adapter yields · `>=1.17.0 <2.0.0`
- [`chat`](references/changes-1.md#change-26) · The chat options type rejects the conversationId property. · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-1.md#change-27) · The chat options type rejects the conversationId property · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-1.md#change-28) · The chat options type rejects an options object that has no threadId · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-1.md#change-29) · A string search on the content misses the text because the adapter receives an array of parts · `>=1.17.0 <2.0.0`
- [`chat`](references/changes-1.md#change-30) · The first event of the resumed chat stream is RUN_STARTED instead of a tool event · `>=1.17.0 <2.0.0`
- [`chat`](references/changes-1.md#change-31) · The adapter does not receive the conversationId value as its threadId. · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-1.md#change-32) · The chat options type rejects a call that omits threadId. · `>=1.0.0 <2.0.0`
- [`chat`](references/changes-2.md#change-33) · emits STEP_STARTED for each model call even when the adapter produces no reasoning · `>=1.0.0 <2.0.0`
- [`chatParamsFromRequest`](references/changes-2.md#change-34) · no longer returns an app metadata key that the client put on a tool message · `>=1.7.0 <2.0.0`
- [`chatParamsFromRequestBody`](references/changes-2.md#change-35) · The result of chatParamsFromRequestBody no longer holds the request context array under context · `>=1.0.0 <2.0.0`
- [`chatParamsFromRequestBody`](references/changes-2.md#change-36) · The result of chatParamsFromRequestBody no longer has the request context array under context · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-37) · The middleware context no longer carries the thread identifier in ctx.conversationId. · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-38) · The middleware context type has no conversationId property. · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-39) · The chat options type no longer has a conversationId property. · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-40) · The chat options type rejects conversationId as an unknown property. · `>=1.0.0 <2.0.0`
- [`conversationId`](references/changes-2.md#change-41) · The middleware context no longer carries the conversation identifier under conversationId. · `>=1.0.0 <2.0.0`
- [`convertMessagesToModelMessages`](references/changes-2.md#change-42) · returns null content for a wire user message with empty text · `>=1.17.0 <2.0.0`
- [`defaultModelOptions`](references/changes-2.md#change-43) · The base adapter class now stores defaultModelOptions, so a private field with that name in the subclass is a type error · `>=1.12.0 <2.0.0`
- [`durationSeconds`](references/changes-2.md#change-44) · The durationSeconds property no longer exists on the TokenUsage type · `>=1.0.0 <2.0.0`
- [`durationSeconds`](references/changes-2.md#change-45) · TokenUsage no longer declares durationSeconds, so reading it fails type checking · `>=1.0.0 <2.0.0`
- [`generateImage`](references/changes-2.md#change-46) · The options type of generateImage rejects an object that has no threadId. · `>=1.0.0 <2.0.0`
- [`generateImage`](references/changes-2.md#change-47) · The generateImage options type rejects a call that omits threadId. · `>=1.0.0 <2.0.0`
- [`generationParamsFromBody`](references/changes-2.md#change-48) · rejects a body that holds only the generation input · `>=1.0.0 <2.0.0`
- [`generationParamsFromBody`](references/changes-2.md#change-49) · rejects a body that holds only the generation input · `>=1.0.0 <2.0.0`
- [`generationParamsFromBody`](references/changes-2.md#change-50) · rejects a body that holds only the generation input · `>=1.0.0 <2.0.0`
- [`generationParamsFromRequest`](references/changes-2.md#change-51) · rejects a request body that has no AG-UI envelope · `>=1.0.0 <2.0.0`
- [`getVideo`](references/changes-2.md#change-52) · A BaseVideoAdapter subclass without getVideo fails to compile · `>=1.0.0 <2.0.0`
- [`getVideo`](references/changes-2.md#change-53) · A BaseVideoAdapter subclass without getVideo fails type checking · `>=1.0.0 <2.0.0`
- [`getVideoJobStatus`](references/changes-2.md#change-54) · no longer returns the expected url when the adapter defines only getVideoUrl · `>=1.0.0 <2.0.0`
- [`getVideoJobStatus`](references/changes-2.md#change-55) · no longer returns the url from an adapter that only implements getVideoUrl. · `>=1.0.0 <2.0.0`
- [`getVideoUrl`](references/changes-2.md#change-56) · The VideoAdapter type no longer declares getVideoUrl · `>=1.0.0 <2.0.0`
- [`getVideoUrl`](references/changes-2.md#change-57) · The VideoAdapter type no longer declares getVideoUrl · `>=1.0.0 <2.0.0`
- [`onMessagesChange`](references/changes-2.md#change-58) · The onMessagesChange callback is not called when TOOL_CALL_RESULT repeats a result the chat already shows · `>=1.17.0 <2.0.0`
- [`onMessagesChange`](references/changes-2.md#change-59) · stays silent when a MESSAGES_SNAPSHOT repeats the messages already held · `>=1.17.0 <2.0.0`
- [`onStreamEnd`](references/changes-2.md#change-60) · The onStreamEnd callback is not called when MESSAGES_SNAPSHOT loads chat history outside an active stream · `>=1.17.0 <2.0.0`
- [`outputSchema`](references/changes-2.md#change-61) · A streamed chat with outputSchema and tools contains an extra RUN_FINISHED event for the tool turn · `>=1.17.0 <2.0.0`
- [`startAssistantMessage`](references/changes-2.md#change-62) · Reading an id from startAssistantMessage throws because the method is gone. · `>=1.0.0 <2.0.0`
- [`streamToText`](references/changes-2.md#change-63) · leaves out text from events that have subagentRunId when a tool call started the subagent · `>=1.12.0 <2.0.0`
- [`summarize`](references/changes-2.md#change-64) · The summarize options type rejects an options object that has no threadId · `>=1.0.0 <2.0.0`
- [`summarize`](references/changes-3.md#change-65) · The summarize options type rejects a call that omits threadId. · `>=1.0.0 <2.0.0`
- [`threadId`](references/changes-3.md#change-66) · The chat options type rejects an options object that has no threadId. · `>=1.0.0 <2.0.0`
- [`threadId`](references/changes-3.md#change-67) · The chat options type rejects an object that lacks threadId. · `>=1.0.0 <2.0.0`
- [`toolName`](references/changes-3.md#change-68) · The toolName property no longer exists on the TOOL_CALL_START chunk type · `>=1.0.0 <2.0.0`
- [`toolName`](references/changes-3.md#change-69) · The toolName field on a TOOL_CALL_START chunk no longer type checks as a string. · `>=1.0.0 <2.0.0`
- [`toolName`](references/changes-3.md#change-70) · The toolName field is no longer declared as a string on ToolCallStartEvent · `>=1.0.0 <2.0.0`
- [`unitsBilled`](references/changes-3.md#change-71) · The unitsBilled property no longer exists on the TokenUsage type · `>=1.0.0 <2.0.0`
- [`unitsBilled`](references/changes-3.md#change-72) · TokenUsage no longer declares unitsBilled, so reading it fails type checking · `>=1.0.0 <2.0.0`

## Other guides

[Guide 2](https://github.com/TanStack/ai/blob/9ef238130d64ce40bb5a2f0f9b671ba9d82f1cec/docs/migration/v1.md) · [Guide 3](https://github.com/TanStack/ai/blob/9ef238130d64ce40bb5a2f0f9b671ba9d82f1cec/packages/ai/CHANGELOG.md) · [Guide 4](https://tanstack.com/ai/latest/docs/migration/v1)
