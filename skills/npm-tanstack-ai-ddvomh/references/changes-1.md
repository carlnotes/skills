# @tanstack/ai changes

### Change 1

`AGUIEventType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of AGUIEventType from @tanstack/ai
- **Why** The package no longer exports the AGUIEventType type.
- **Fix** Type the event kind with the EventType enum.

### Change 2

`AGUIEventType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Type imports of AGUIEventType from @tanstack/ai
- **Why** The AGUIEventType import no longer compiles
- **Fix** Import EventType and use it to type the event type value

### Change 3

`ApprovalRequestedEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of ApprovalRequestedEvent from @tanstack/ai
- **Why** The package no longer exports the ApprovalRequestedEvent type.
- **Fix** Read the interrupt outcome on the RUN_FINISHED event.

### Change 4

`ApprovalRequestedEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Type imports of ApprovalRequestedEvent from @tanstack/ai
- **Why** The ApprovalRequestedEvent import no longer compiles
- **Fix** Type the event as RunFinishedEvent and read the interrupt from its outcome

### Change 5

`OtelSpanKind` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of OtelSpanKind from @tanstack/ai/middlewares/otel
- **Why** The otel middleware module no longer exports the OtelSpanKind type.
- **Fix** Import OtelSpanScope from @tanstack/ai/middlewares/otel for this type.

### Change 6

`OtelSpanKind` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Type imports of OtelSpanKind from @tanstack/ai/middlewares/otel
- **Why** The OtelSpanKind import no longer compiles
- **Fix** Import OtelSpanScope from @tanstack/ai/middlewares/otel and use it in the type annotation

### Change 7

`RUN_ERROR` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Custom servers that stream RUN_ERROR with the message text only inside a nested error object
- **Why** The client does not read the message nested inside the error object of a RUN_ERROR event
- **Fix** Set the message text in the top-level message field of the RUN_ERROR event

### Change 8

`RUN_ERROR` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for RUN_ERROR events that hold their text only inside a nested error object
- **Why** The client ignores the text inside the nested error object of a RUN_ERROR event
- **Fix** The RUN_ERROR event needs its text in a message field at the top level of the event

### Change 9

`STEP_STARTED` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Code that treats a STEP_STARTED event from chat as the start of thinking
- **Why** The chat stream contains a STEP_STARTED event for a model call that has no reasoning
- **Fix** Detect thinking from event types that start with REASONING_

### Change 10

`StreamChunkType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of StreamChunkType from @tanstack/ai
- **Why** The package no longer exports the StreamChunkType type.
- **Fix** Type the chunk kind with the EventType enum.

### Change 11

`StreamChunkType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Type imports of StreamChunkType from @tanstack/ai
- **Why** The StreamChunkType import no longer compiles
- **Fix** Import EventType and use it to type the chunk type value

### Change 12

`StreamProcessor` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Stream events that set the message time through metadata.tanstack.createdAt
- **Why** The message built by StreamProcessor does not carry the time given in metadata.tanstack.createdAt
- **Fix** The supplied time can be read from the stream event itself

### Change 13

`StreamProcessor` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that expects one StreamProcessor message to hold earlier text and the thinking of a later model call
- **Why** StreamProcessor starts a new message for thinking that arrives after the STEP_FINISHED of a model call
- **Fix** Read text and thinking parts across all messages returned by getMessages

### Change 14

`ToolInputAvailableEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of ToolInputAvailableEvent from @tanstack/ai
- **Why** The package no longer exports the ToolInputAvailableEvent type.
- **Fix** Read the interrupt outcome on the RUN_FINISHED event.

### Change 15

`ToolInputAvailableEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Type imports of ToolInputAvailableEvent from @tanstack/ai
- **Why** The ToolInputAvailableEvent import no longer compiles
- **Fix** Type the event as RunFinishedEvent and read the interrupt from its outcome

### Change 16

`UsageTotals` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Type imports of UsageTotals from @tanstack/ai
- **Why** The UsageTotals import no longer compiles
- **Fix** Import TokenUsage and use it to type the usage value

### Change 17

`UsageTotals` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of UsageTotals from @tanstack/ai
- **Why** The package no longer exports the UsageTotals type.
- **Fix** Type usage data with TokenUsage.

### Change 18

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects the conversationId property.
- **Fix** Rename the conversationId option to threadId in the chat call and review the value it receives.

### Change 19

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to chat whose options object has no threadId
- **Why** The options type of chat rejects an object that has no threadId.
- **Fix** Include the conversation id as threadId in the options passed to chat.

### Change 20

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for chat calls whose options omit threadId
- **Why** The chat options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the chat options

### Change 21

`chat` applies to `>=1.12.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that calls chat with stream set to false and reads subagent output from the text property
- **Why** The text property no longer includes text events that carry subagentRunId from a subagent started by a tool call
- **Fix** Subagent text can be read from the chunks property by selecting text events that have subagentRunId

### Change 22

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Code that expects tool events at the start of a chat stream that resumes a pending tool call
- **Why** The first event of the resumed chat stream is RUN_STARTED instead of a tool event
- **Fix** Read the tool events after the RUN_STARTED event

### Change 23

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to chat that pass an adapter and messages without threadId
- **Why** The chat options type rejects an object that has no threadId.
- **Fix** Include threadId in the chat options. In a chat route, take it from the params returned by chatParamsFromRequest.

### Change 24

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that treats the opening event of a chat stream as model output when a custom adapter sends no RUN_STARTED
- **Why** The opening event of the chat stream is now RUN_STARTED instead of the event the adapter yields
- **Fix** Skip the RUN_STARTED event before reading the opening model event from the chat stream

### Change 25

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for chat calls that omit threadId and rely on the server to create one
- **Why** The chat call throws an Error when its options omit threadId.
- **Fix** Pass the threadId of the conversation in the chat options.

### Change 26

`chatParamsFromRequest` applies to `>=1.7.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Server code that reads app metadata from tool messages returned by chatParamsFromRequest
- **Why** chatParamsFromRequest no longer returns an app metadata key that the client put on a tool message
- **Fix** Carry client app data in forwardedProps and read it from the forwardedProps result of chatParamsFromRequest

### Change 27

`chatParamsFromRequestBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Server code that reads context from the result of chatParamsFromRequestBody
- **Why** The result of chatParamsFromRequestBody no longer holds the request context array under context
- **Fix** Read aguiContext from the result of chatParamsFromRequestBody

### Change 28

`chatParamsFromRequestBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Server code that reads context from the result of chatParamsFromRequestBody
- **Why** The result of chatParamsFromRequestBody no longer has the request context array under context
- **Fix** Read aguiContext from the result of chatParamsFromRequestBody

### Change 29

`chunkIndex` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Middleware whose onChunk handler uses ctx.chunkIndex to locate a message content chunk in the stream
- **Why** ctx.chunkIndex for a message content chunk now includes the STEP event that opens the model call
- **Fix** A separate count kept in onChunk can leave out the STEP events of each model call

### Change 30

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Middleware hooks that read ctx.conversationId during a chat call
- **Why** The middleware context no longer exposes the configured conversation identifier as conversationId.
- **Fix** Pass threadId to chat and read ctx.threadId in the middleware hook.

### Change 31

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Middleware that reads ctx.conversationId
- **Why** The middleware context type has no conversationId property.
- **Fix** Middleware reads the identifier from ctx.threadId.

### Change 32

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects conversationId as an unknown property.
- **Fix** Rename the option to threadId and pass the thread id of the conversation.
