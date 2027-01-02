# @tanstack/ai changes

### Change 1

`AGUIEventType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Type imports of AGUIEventType from @tanstack/ai
- **Why** The package no longer exports the AGUIEventType type.
- **Fix** Type the event kind with the EventType enum.

### Change 2

`AGUIEventType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of AGUIEventType from @tanstack/ai
- **Why** The AGUIEventType import no longer compiles
- **Fix** Import EventType and use it to type the event type value

### Change 3

`ApprovalRequestedEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Type imports of ApprovalRequestedEvent from @tanstack/ai
- **Why** The package no longer exports the ApprovalRequestedEvent type.
- **Fix** Read the interrupt outcome on the RUN_FINISHED event.

### Change 4

`ApprovalRequestedEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of ApprovalRequestedEvent from @tanstack/ai
- **Why** The ApprovalRequestedEvent import no longer compiles
- **Fix** Type the event as RunFinishedEvent and read the interrupt from its outcome

### Change 5

`OtelSpanKind` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Type imports of OtelSpanKind from @tanstack/ai/middlewares/otel
- **Why** The otel middleware module no longer exports the OtelSpanKind type.
- **Fix** Import OtelSpanScope from @tanstack/ai/middlewares/otel for this type.

### Change 6

`OtelSpanKind` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of OtelSpanKind from @tanstack/ai/middlewares/otel
- **Why** The OtelSpanKind import no longer compiles
- **Fix** Import OtelSpanScope from @tanstack/ai/middlewares/otel and use it in the type annotation

### Change 7

`RUN_ERROR` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Custom servers that stream RUN_ERROR with the message text only inside a nested error object
- **Why** The client does not read the message nested inside the error object of a RUN_ERROR event
- **Fix** Set the message text in the top-level message field of the RUN_ERROR event

### Change 8

`RUN_ERROR` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for RUN_ERROR events that hold their text only inside a nested error object
- **Why** The client ignores the text inside the nested error object of a RUN_ERROR event
- **Fix** The RUN_ERROR event needs its text in a message field at the top level of the event

### Change 9

`StreamChunkType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Type imports of StreamChunkType from @tanstack/ai
- **Why** The package no longer exports the StreamChunkType type.
- **Fix** Type the chunk kind with the EventType enum.

### Change 10

`StreamChunkType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of StreamChunkType from @tanstack/ai
- **Why** The StreamChunkType import no longer compiles
- **Fix** Import EventType and use it to type the chunk type value

### Change 11

`StreamProcessor` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Code that expects one StreamProcessor message to hold earlier text and the thinking of a later model call
- **Why** StreamProcessor starts a new message for thinking that arrives after the STEP_FINISHED of a model call
- **Fix** Read text and thinking parts across all messages returned by getMessages

### Change 12

`ToolInputAvailableEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Type imports of ToolInputAvailableEvent from @tanstack/ai
- **Why** The package no longer exports the ToolInputAvailableEvent type.
- **Fix** Read the interrupt outcome on the RUN_FINISHED event.

### Change 13

`ToolInputAvailableEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of ToolInputAvailableEvent from @tanstack/ai
- **Why** The ToolInputAvailableEvent import no longer compiles
- **Fix** Type the event as RunFinishedEvent and read the interrupt from its outcome

### Change 14

`UsageTotals` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of UsageTotals from @tanstack/ai
- **Why** The UsageTotals import no longer compiles
- **Fix** Import TokenUsage and use it to type the usage value

### Change 15

`UsageTotals` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Type imports of UsageTotals from @tanstack/ai
- **Why** The package no longer exports the UsageTotals type.
- **Fix** Type usage data with TokenUsage.

### Change 16

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects the conversationId property.
- **Fix** Rename the conversationId option to threadId in the chat call and review the value it receives.

### Change 17

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for chat calls whose options omit threadId
- **Why** The chat options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the chat options

### Change 18

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that expects tool events at the start of a chat stream that resumes a pending tool call
- **Why** The first event of the resumed chat stream is RUN_STARTED instead of a tool event
- **Fix** Read the tool events after the RUN_STARTED event

### Change 19

`chatParamsFromRequest` applies to `>=1.7.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Server code that reads app metadata from tool messages returned by chatParamsFromRequest
- **Why** chatParamsFromRequest no longer returns an app metadata key that the client put on a tool message
- **Fix** Carry client app data in forwardedProps and read it from the forwardedProps result of chatParamsFromRequest

### Change 20

`chatParamsFromRequestBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Server code that reads context from the result of chatParamsFromRequestBody
- **Why** The result of chatParamsFromRequestBody no longer holds the request context array under context
- **Fix** Read aguiContext from the result of chatParamsFromRequestBody

### Change 21

`chatParamsFromRequestBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Server code that reads context from the result of chatParamsFromRequestBody
- **Why** The result of chatParamsFromRequestBody no longer has the request context array under context
- **Fix** Read aguiContext from the result of chatParamsFromRequestBody

### Change 22

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Middleware that reads ctx.conversationId
- **Why** The middleware context type has no conversationId property.
- **Fix** Middleware reads the identifier from ctx.threadId.

### Change 23

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects conversationId as an unknown property.
- **Fix** The chat call compiles when the option is named threadId.

### Change 24

`convertMessagesToModelMessages` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that reads content from convertMessagesToModelMessages as a string for a user message sent with empty text
- **Why** convertMessagesToModelMessages returns null content for a wire user message with empty text
- **Fix** Handle null content in the result of convertMessagesToModelMessages before using it as text

### Change 25

`durationSeconds` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads durationSeconds from a TokenUsage value
- **Why** The durationSeconds property no longer exists on the TokenUsage type
- **Fix** Read billed from TokenUsage and use its quantity when its unit is seconds

### Change 26

`durationSeconds` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that reads durationSeconds from a TokenUsage value
- **Why** TokenUsage no longer declares durationSeconds, so reading it fails type checking
- **Fix** Read billed from TokenUsage and use its quantity when its unit is seconds

### Change 27

`generateImage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for generateImage calls whose options have no threadId
- **Why** The options type of generateImage rejects an object that has no threadId.
- **Fix** The options passed to generateImage need a threadId. In a generation route it is available from generationParamsFromRequest.

### Change 28

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Place the generation input in forwardedProps and include threadId and runId in the body

### Change 29

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input, with no threadId
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Build the body as a RunAgentInput with string threadId and runId, and place the generation input in forwardedProps

### Change 30

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Include string threadId and runId values in the body and place the generation input under forwardedProps

### Change 31

`generationParamsFromRequest` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for generationParamsFromRequest reading a request body that holds only the generation input
- **Why** generationParamsFromRequest rejects a request body that has no AG-UI envelope
- **Fix** The request body needs an AG-UI envelope with threadId and runId around the generation input

### Change 32

`getVideoJobStatus` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for getVideoJobStatus called with a self-written adapter that defines getVideoUrl but not getVideo
- **Why** getVideoJobStatus no longer returns the expected url when the adapter defines only getVideoUrl
- **Fix** The adapter needs a getVideo method in place of getVideoUrl, with the url included in its returned object
