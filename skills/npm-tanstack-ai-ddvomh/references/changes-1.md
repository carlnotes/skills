# @tanstack/ai changes

### Change 1

`AGUIEventType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Type imports of AGUIEventType from @tanstack/ai
- **Why** The package no longer exports the AGUIEventType type.
- **Fix** Type the event kind with the EventType enum.

### Change 2

`AGUIEventType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Type imports of AGUIEventType from @tanstack/ai
- **Why** The AGUIEventType import no longer compiles
- **Fix** Import EventType and use it to type the event type value

### Change 3

`ApprovalRequestedEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Type imports of ApprovalRequestedEvent from @tanstack/ai
- **Why** The package no longer exports the ApprovalRequestedEvent type.
- **Fix** Read the interrupt outcome on the RUN_FINISHED event.

### Change 4

`ApprovalRequestedEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Type imports of ApprovalRequestedEvent from @tanstack/ai
- **Why** The ApprovalRequestedEvent import no longer compiles
- **Fix** Type the event as RunFinishedEvent and read the interrupt from its outcome

### Change 5

`BaseVideoAdapter` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Classes that extend BaseVideoAdapter and implement getVideoUrl without getVideo
- **Why** A concrete BaseVideoAdapter subclass without getVideo no longer compiles
- **Fix** Rename the getVideoUrl method to getVideo in the subclass

### Change 6

`ImageUsage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Type imports of ImageUsage from @tanstack/ai
- **Why** The ImageUsage type is no longer exported from @tanstack/ai
- **Fix** Import the TokenUsage type and use it where ImageUsage was used

### Change 7

`ImageUsage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for A type import of ImageUsage from @tanstack/ai
- **Why** The package no longer exports the ImageUsage type, so the import fails to compile.
- **Fix** Import the TokenUsage type and use it where the code named ImageUsage.

### Change 8

`OtelSpanKind` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Type imports of OtelSpanKind from @tanstack/ai/middlewares/otel
- **Why** The otel middleware module no longer exports the OtelSpanKind type.
- **Fix** Import OtelSpanScope from @tanstack/ai/middlewares/otel for this type.

### Change 9

`OtelSpanKind` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Type imports of OtelSpanKind from @tanstack/ai/middlewares/otel
- **Why** The OtelSpanKind import no longer compiles
- **Fix** Import OtelSpanScope from @tanstack/ai/middlewares/otel and use it in the type annotation

### Change 10

`RUN_ERROR` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Custom servers that stream RUN_ERROR with the message text only inside a nested error object
- **Why** The client does not read the message nested inside the error object of a RUN_ERROR event
- **Fix** Set the message text in the top-level message field of the RUN_ERROR event

### Change 11

`RUN_ERROR` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for RUN_ERROR events that hold their text only inside a nested error object
- **Why** The client ignores the text inside the nested error object of a RUN_ERROR event
- **Fix** The RUN_ERROR event needs its text in a message field at the top level of the event

### Change 12

`StreamChunkType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Type imports of StreamChunkType from @tanstack/ai
- **Why** The package no longer exports the StreamChunkType type.
- **Fix** Type the chunk kind with the EventType enum.

### Change 13

`StreamChunkType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Type imports of StreamChunkType from @tanstack/ai
- **Why** The StreamChunkType import no longer compiles
- **Fix** Import EventType and use it to type the chunk type value

### Change 14

`StreamProcessor` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that expects one StreamProcessor message to hold earlier text and the thinking of a later model call
- **Why** StreamProcessor starts a new message for thinking that arrives after the STEP_FINISHED of a model call
- **Fix** Read text and thinking parts across all messages returned by getMessages

### Change 15

`ToolInputAvailableEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Type imports of ToolInputAvailableEvent from @tanstack/ai
- **Why** The package no longer exports the ToolInputAvailableEvent type.
- **Fix** Read the interrupt outcome on the RUN_FINISHED event.

### Change 16

`ToolInputAvailableEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Type imports of ToolInputAvailableEvent from @tanstack/ai
- **Why** The ToolInputAvailableEvent import no longer compiles
- **Fix** Type the event as RunFinishedEvent and read the interrupt from its outcome

### Change 17

`UsageTotals` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Type imports of UsageTotals from @tanstack/ai
- **Why** The UsageTotals import no longer compiles
- **Fix** Import TokenUsage and use it to type the usage value

### Change 18

`UsageTotals` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Type imports of UsageTotals from @tanstack/ai
- **Why** The package no longer exports the UsageTotals type.
- **Fix** Type usage data with TokenUsage.

### Change 19

`VideoAdapter` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Custom objects typed as VideoAdapter that have no getVideo method
- **Why** An object without getVideo is no longer assignable to VideoAdapter
- **Fix** Add a getVideo method that returns the job id and url to the custom VideoAdapter object

### Change 20

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects the conversationId property.
- **Fix** Rename the conversationId option to threadId in the chat call and review the value it receives.

### Change 21

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Calls to chat whose options object has no threadId
- **Why** The options type of chat rejects an object that has no threadId.
- **Fix** Include the conversation id as threadId in the options passed to chat.

### Change 22

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for chat calls whose options omit threadId
- **Why** The chat options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the chat options

### Change 23

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that expects tool events at the start of a chat stream that resumes a pending tool call
- **Why** The first event of the resumed chat stream is RUN_STARTED instead of a tool event
- **Fix** Read the tool events after the RUN_STARTED event

### Change 24

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Code that reads the chat stream and treats STEP_STARTED as the start of thinking
- **Why** The chat stream contains a STEP_STARTED event for a model call that has no reasoning
- **Fix** Detect thinking in the chat stream from its reasoning events instead of STEP_STARTED

### Change 25

`chatParamsFromRequest` applies to `>=1.7.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Server code that reads app metadata from tool messages returned by chatParamsFromRequest
- **Why** chatParamsFromRequest no longer returns an app metadata key that the client put on a tool message
- **Fix** Carry client app data in forwardedProps and read it from the forwardedProps result of chatParamsFromRequest

### Change 26

`chatParamsFromRequestBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Server code that reads context from the result of chatParamsFromRequestBody
- **Why** The result of chatParamsFromRequestBody no longer holds the request context array under context
- **Fix** Read aguiContext from the result of chatParamsFromRequestBody

### Change 27

`chatParamsFromRequestBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Server code that reads context from the result of chatParamsFromRequestBody
- **Why** The result of chatParamsFromRequestBody no longer has the request context array under context
- **Fix** Read aguiContext from the result of chatParamsFromRequestBody

### Change 28

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Middleware that reads ctx.conversationId
- **Why** The middleware context type has no conversationId property.
- **Fix** Middleware reads the identifier from ctx.threadId.

### Change 29

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects conversationId as an unknown property.
- **Fix** Rename the option to threadId and pass the thread id of the conversation.

### Change 30

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Code that reads or sets conversationId on a TextOptions value
- **Why** The TextOptions type no longer declares conversationId
- **Fix** Use the threadId property on TextOptions in place of conversationId

### Change 31

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Chat middleware that reads ctx.conversationId
- **Why** ctx.conversationId does not hold the conversation id inside chat middleware.
- **Fix** Pass threadId to chat and read ctx.threadId in the middleware.

### Change 32

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects conversationId as an unknown property.
- **Fix** The chat call compiles when the option is named threadId.
