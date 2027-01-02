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

`BaseVideoAdapter` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Classes that extend BaseVideoAdapter and implement getVideoUrl without getVideo
- **Why** A concrete BaseVideoAdapter subclass without getVideo no longer compiles
- **Fix** Rename the getVideoUrl method to getVideo in the subclass

### Change 6

`ImageUsage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Type imports of ImageUsage from @tanstack/ai
- **Why** The ImageUsage type is no longer exported from @tanstack/ai
- **Fix** Import the TokenUsage type and use it where ImageUsage was used

### Change 7

`ImageUsage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for A type import of ImageUsage from @tanstack/ai
- **Why** The package no longer exports the ImageUsage type, so the import fails to compile.
- **Fix** Import the TokenUsage type and use it where the code named ImageUsage.

### Change 8

`OtelSpanKind` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of OtelSpanKind from @tanstack/ai/middlewares/otel
- **Why** The otel middleware module no longer exports the OtelSpanKind type.
- **Fix** Import OtelSpanScope from @tanstack/ai/middlewares/otel for this type.

### Change 9

`OtelSpanKind` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Type imports of OtelSpanKind from @tanstack/ai/middlewares/otel
- **Why** The OtelSpanKind import no longer compiles
- **Fix** Import OtelSpanScope from @tanstack/ai/middlewares/otel and use it in the type annotation

### Change 10

`RUN_ERROR` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Custom servers that stream RUN_ERROR with the message text only inside a nested error object
- **Why** The client does not read the message nested inside the error object of a RUN_ERROR event
- **Fix** Set the message text in the top-level message field of the RUN_ERROR event

### Change 11

`RUN_ERROR` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for RUN_ERROR events that hold their text only inside a nested error object
- **Why** The client ignores the text inside the nested error object of a RUN_ERROR event
- **Fix** The RUN_ERROR event needs its text in a message field at the top level of the event

### Change 12

`STEP_FINISHED` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Custom servers that stream model thoughts in STEP_FINISHED events
- **Why** StreamProcessor leaves model thoughts carried by a STEP_FINISHED event out of the message it builds
- **Fix** Move model thoughts from STEP_FINISHED to the REASONING events that StreamProcessor reads

### Change 13

`STEP_STARTED` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Code that treats a STEP_STARTED event from chat as the start of thinking
- **Why** The chat stream contains a STEP_STARTED event for a model call that has no reasoning
- **Fix** Detect thinking from the REASONING_MESSAGE_START event

### Change 14

`StreamChunkType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of StreamChunkType from @tanstack/ai
- **Why** The package no longer exports the StreamChunkType type.
- **Fix** Type the chunk kind with the EventType enum.

### Change 15

`StreamChunkType` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Type imports of StreamChunkType from @tanstack/ai
- **Why** The StreamChunkType import no longer compiles
- **Fix** Import EventType and use it to type the chunk type value

### Change 16

`StreamProcessor` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Stream events that set the message time through metadata.tanstack.createdAt
- **Why** The message built by StreamProcessor does not carry the time given in metadata.tanstack.createdAt
- **Fix** The supplied time can be read from the stream event itself

### Change 17

`StreamProcessor` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that expects one StreamProcessor message to hold earlier text and the thinking of a later model call
- **Why** StreamProcessor starts a new message for thinking that arrives after the STEP_FINISHED of a model call
- **Fix** Read text and thinking parts across all messages returned by getMessages

### Change 18

`ToolInputAvailableEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of ToolInputAvailableEvent from @tanstack/ai
- **Why** The package no longer exports the ToolInputAvailableEvent type.
- **Fix** Read the interrupt outcome on the RUN_FINISHED event.

### Change 19

`ToolInputAvailableEvent` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Type imports of ToolInputAvailableEvent from @tanstack/ai
- **Why** The ToolInputAvailableEvent import no longer compiles
- **Fix** Type the event as RunFinishedEvent and read the interrupt from its outcome

### Change 20

`UsageTotals` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Type imports of UsageTotals from @tanstack/ai
- **Why** The UsageTotals import no longer compiles
- **Fix** Import TokenUsage and use it to type the usage value

### Change 21

`UsageTotals` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Type imports of UsageTotals from @tanstack/ai
- **Why** The package no longer exports the UsageTotals type.
- **Fix** Type usage data with TokenUsage.

### Change 22

`VideoAdapter` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Custom objects typed as VideoAdapter that have no getVideo method
- **Why** An object without getVideo is no longer assignable to VideoAdapter
- **Fix** Add a getVideo method that returns the job id and url to the custom VideoAdapter object

### Change 23

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for A custom adapter that searches user message content as a string when chat receives several text parts
- **Why** The text search on the message content misses because the content is now an array of parts
- **Fix** Handle array content in the adapter and search the content of each text part

### Change 24

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects the conversationId property.
- **Fix** Rename the conversationId option to threadId in the chat call and review the value it receives.

### Change 25

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to chat whose options object has no threadId
- **Why** The options type of chat rejects an object that has no threadId.
- **Fix** Include the conversation id as threadId in the options passed to chat.

### Change 26

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for chat calls whose options omit threadId
- **Why** The chat options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the chat options

### Change 27

`chat` applies to `>=1.12.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that calls chat with stream set to false and reads subagent output from the text property
- **Why** The text property no longer includes text events that carry subagentRunId from a subagent started by a tool call
- **Fix** Subagent text can be read from the chunks property by selecting text events that have subagentRunId

### Change 28

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Code that expects tool events at the start of a chat stream that resumes a pending tool call
- **Why** The first event of the resumed chat stream is RUN_STARTED instead of a tool event
- **Fix** Read the tool events after the RUN_STARTED event

### Change 29

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Code that reads the chat stream and treats STEP_STARTED as the start of thinking
- **Why** The chat stream contains a STEP_STARTED event for a model call that has no reasoning
- **Fix** Detect thinking in the chat stream from its reasoning events instead of STEP_STARTED

### Change 30

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that reads events from a chat stream by position
- **Why** The event after RUN_STARTED is now STEP_STARTED instead of the start of the text message
- **Fix** Skip the STEP_STARTED event before reading the start of the text message

### Change 31

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to chat that omit threadId and rely on a generated conversation id.
- **Why** The adapter receives no threadId when the caller of chat omits it.
- **Fix** Pass the conversation id of the app as threadId in the chat options.

### Change 32

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for A custom adapter that yields its own STEP_STARTED event through chat
- **Why** The STEP_STARTED event from the adapter no longer reaches the reader of the chat stream
- **Fix** Yield adapter progress as a custom event and read it by its name in the chat stream
