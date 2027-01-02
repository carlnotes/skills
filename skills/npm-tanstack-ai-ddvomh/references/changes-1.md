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

`BaseVideoAdapter.prototype.getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Uses of BaseVideoAdapter.prototype.getVideoUrl.
- **Why** BaseVideoAdapter.prototype.getVideoUrl was removed.
- **Fix** getVideo method on BaseVideoAdapter subclasses, or getVideoJobStatus for app code

### Change 6

`ImageUsage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Type imports of ImageUsage from @tanstack/ai
- **Why** The package no longer exports the ImageUsage type.
- **Fix** Type image usage data with TokenUsage.

### Change 7

`ImageUsage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of ImageUsage from @tanstack/ai
- **Why** The ImageUsage import no longer compiles
- **Fix** Import TokenUsage and use it to type the image usage value

### Change 8

`OtelSpanKind` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Type imports of OtelSpanKind from @tanstack/ai/middlewares/otel
- **Why** The otel middleware module no longer exports the OtelSpanKind type.
- **Fix** Import OtelSpanScope from @tanstack/ai/middlewares/otel for this type.

### Change 9

`OtelSpanKind` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of OtelSpanKind from @tanstack/ai/middlewares/otel
- **Why** The OtelSpanKind import no longer compiles
- **Fix** Import OtelSpanScope from @tanstack/ai/middlewares/otel and use it in the type annotation

### Change 10

`RUN_ERROR` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Custom servers that stream RUN_ERROR with the message text only inside a nested error object
- **Why** The client does not read the message nested inside the error object of a RUN_ERROR event
- **Fix** Set the message text in the top-level message field of the RUN_ERROR event

### Change 11

`RUN_ERROR` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for RUN_ERROR events that hold their text only inside a nested error object
- **Why** The client ignores the text inside the nested error object of a RUN_ERROR event
- **Fix** The RUN_ERROR event needs its text in a message field at the top level of the event

### Change 12

`STEP_FINISHED` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Custom servers that stream thinking text in STEP_FINISHED events
- **Why** Thinking text in a STEP_FINISHED event does not produce a thinking part in the message
- **Fix** Stream the thinking text as REASONING_* events

### Change 13

`STEP_FINISHED` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Custom servers that stream thinking text in STEP_STARTED and STEP_FINISHED events
- **Why** The client does not add a thinking part from STEP_FINISHED text
- **Fix** The server sends thinking text as REASONING_* events

### Change 14

`STEP_FINISHED` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for STEP_FINISHED events with a model-call stepName in the middle of a streamed text message
- **Why** STEP_FINISHED for a model-call step splits one streamed text message into two messages
- **Fix** Reserve model-call step names for the end of a model call and give other steps a different stepName

### Change 15

`STEP_STARTED` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that treats a STEP_STARTED event in chat output as a sign of thinking
- **Why** The chat stream contains STEP_STARTED for a model call that produced no reasoning
- **Fix** Detect thinking from the reasoning events in the chat stream instead of STEP_STARTED

### Change 16

`StreamChunkType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Type imports of StreamChunkType from @tanstack/ai
- **Why** The package no longer exports the StreamChunkType type.
- **Fix** Type the chunk kind with the EventType enum.

### Change 17

`StreamChunkType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of StreamChunkType from @tanstack/ai
- **Why** The StreamChunkType import no longer compiles
- **Fix** Import EventType and use it to type the chunk type value

### Change 18

`StreamProcessor` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Code that expects one StreamProcessor message to hold earlier text and the thinking of a later model call
- **Why** StreamProcessor starts a new message for thinking that arrives after the STEP_FINISHED of a model call
- **Fix** Read text and thinking parts across all messages returned by getMessages

### Change 19

`ToolInputAvailableEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Type imports of ToolInputAvailableEvent from @tanstack/ai
- **Why** The package no longer exports the ToolInputAvailableEvent type.
- **Fix** Read the interrupt outcome on the RUN_FINISHED event.

### Change 20

`ToolInputAvailableEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of ToolInputAvailableEvent from @tanstack/ai
- **Why** The ToolInputAvailableEvent import no longer compiles
- **Fix** Type the event as RunFinishedEvent and read the interrupt from its outcome

### Change 21

`UsageTotals` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of UsageTotals from @tanstack/ai
- **Why** The UsageTotals import no longer compiles
- **Fix** Import TokenUsage and use it to type the usage value

### Change 22

`UsageTotals` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Type imports of UsageTotals from @tanstack/ai
- **Why** The package no longer exports the UsageTotals type.
- **Fix** Type usage data with TokenUsage.

### Change 23

`VideoAdapter` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Objects typed as VideoAdapter that do not define getVideo
- **Why** The VideoAdapter type rejects an adapter object that has no getVideo method.
- **Fix** Define getVideo on the adapter object and return the job id and url from it.

### Change 24

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that treats the first chat event as model output with an adapter that sends no RUN_STARTED
- **Why** The first event from chat is RUN_STARTED when the adapter sends none
- **Fix** Skip the RUN_STARTED event before reading the first model event

### Change 25

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Custom adapters for chat that yield their own STEP_STARTED events to report progress
- **Why** Middleware onChunk no longer receives a STEP_STARTED event that the adapter yields
- **Fix** The adapter can report progress as a custom event instead, and middleware onChunk can match on that event

### Change 26

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects the conversationId property.
- **Fix** Rename the conversationId option to threadId in the chat call and review the value it receives.

### Change 27

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Calls to chat that pass the conversationId option
- **Why** The chat options type rejects the conversationId property
- **Fix** Rename the conversationId option to threadId in the chat call and review the value passed to it

### Change 28

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for chat calls whose options omit threadId
- **Why** The chat options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the chat options

### Change 29

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Custom adapters that read user message content as a string in chatStream
- **Why** A string search on the content misses the text because the adapter receives an array of parts
- **Fix** The adapter can read the content of each text part when the message content is an array

### Change 30

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that expects tool events at the start of a chat stream that resumes a pending tool call
- **Why** The first event of the resumed chat stream is RUN_STARTED instead of a tool event
- **Fix** Read the tool events after the RUN_STARTED event

### Change 31

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Calls to chat that pass conversationId to identify the conversation
- **Why** The adapter does not receive the conversationId value as its threadId.
- **Fix** Pass the conversation identifier to chat in the threadId option.

### Change 32

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Calls to chat with options that have no threadId
- **Why** The chat options type rejects a call that omits threadId.
- **Fix** Include the conversation threadId in the options passed to chat.
