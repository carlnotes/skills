# @tanstack/ai changes

### Change 65

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for App code that calls adapter.getVideoUrl on a VideoAdapter
- **Why** The VideoAdapter type no longer declares getVideoUrl
- **Fix** Call getVideoJobStatus with the adapter and jobId

### Change 66

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to getVideoUrl on a value typed as BaseVideoAdapter
- **Why** The BaseVideoAdapter type no longer declares getVideoUrl
- **Fix** Use getVideo on the BaseVideoAdapter value in adapter code

### Change 67

`onChunk` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Middleware whose onChunk handler records every chunk it receives
- **Why** The onChunk handler now receives STEP events for a model call
- **Fix** Return early from onChunk for STEP_STARTED and STEP_FINISHED before recording the chunk

### Change 68

`onMessagesChange` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Code that waits for onMessagesChange after each TOOL_CALL_RESULT event, including a repeated result
- **Why** The onMessagesChange callback is not called when TOOL_CALL_RESULT repeats a result the chat already shows
- **Fix** Read the current messages with StreamProcessor getMessages after processing the event

### Change 69

`onMessagesChange` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for onMessagesChange callbacks used to detect each MESSAGES_SNAPSHOT
- **Why** onMessagesChange stays silent when a MESSAGES_SNAPSHOT repeats the messages already held
- **Fix** Code that needs the messages after an unchanged MESSAGES_SNAPSHOT can read them from getMessages on the StreamProcessor

### Change 70

`onStreamEnd` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for A StreamProcessor with an onStreamEnd callback that handles a standalone MESSAGES_SNAPSHOT of stored messages
- **Why** The onStreamEnd callback is not called for a standalone MESSAGES_SNAPSHOT passed to processChunk
- **Fix** Handling for messages from a standalone MESSAGES_SNAPSHOT belongs in the onMessagesChange callback

### Change 71

`outputSchema` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Code that treats the first RUN_FINISHED event from a streamed chat with outputSchema and tools as the end of the response
- **Why** The first RUN_FINISHED event now arrives after the tool turn and before the response text
- **Fix** Reading the chat stream until it completes includes the response text that follows the RUN_FINISHED event of a tool turn

### Change 72

`startAssistantMessage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Code that keeps the message id returned by startAssistantMessage on a StreamProcessor
- **Why** The removed startAssistantMessage method on StreamProcessor fails with a TypeError
- **Fix** Call prepareAssistantMessage, which returns nothing, and read the id from getMessages after the first content arrives

### Change 73

`startAssistantMessage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads the message id returned by startAssistantMessage
- **Why** Reading an id from startAssistantMessage throws because the method is gone.
- **Fix** Call prepareAssistantMessage, then read the id from the processor messages after the first content arrives.

### Change 74

`streamToText` applies to `>=1.12.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Calls to streamToText that expect the text of a subagent started by a tool call
- **Why** streamToText leaves out text events that carry subagentRunId from a subagent started by a tool call
- **Fix** Read the subagent text from the stream chunks that have subagentRunId and combine it with the streamToText result

### Change 75

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to summarize whose options object has no threadId.
- **Why** The options type of summarize requires threadId, so a call with only an adapter and text does not compile.
- **Fix** Pass threadId in the summarize options.

### Change 76

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for summarize calls whose options omit threadId
- **Why** The summarize options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the summarize options

### Change 77

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for summarize calls whose options have no threadId
- **Why** The summarize options type rejects an options object that has no threadId.
- **Fix** Pass the conversation id as threadId in the summarize options.

### Change 78

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to summarize whose options object has no threadId
- **Why** The options type of summarize rejects an object that has no threadId.
- **Fix** Include the conversation id as threadId in the options passed to summarize.

### Change 79

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for chat calls whose options have no threadId
- **Why** The chat options type rejects an options object that lacks threadId.
- **Fix** Add threadId to the options passed to chat.

### Change 80

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for chat calls whose options have no threadId
- **Why** The chat options type rejects an options object that has no threadId.
- **Fix** Each chat call needs a threadId in its options.

### Change 81

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Reads of toolName on TOOL_CALL_START chunks
- **Why** The toolName property no longer exists on the TOOL_CALL_START chunk type
- **Fix** The tool name is available on the toolCallName property of the chunk

### Change 82

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Reads of toolName on TOOL_CALL_START chunks
- **Why** The type of a TOOL_CALL_START chunk no longer declares the toolName property.
- **Fix** Read toolCallName from the chunk.

### Change 83

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Code that reads toolName from a ToolCallStartEvent
- **Why** The toolName property no longer exists on the ToolCallStartEvent type
- **Fix** Read toolCallName from the ToolCallStartEvent

### Change 84

`unitsBilled` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Code that reads unitsBilled from a TokenUsage value
- **Why** The unitsBilled property no longer exists on the TokenUsage type
- **Fix** Read the quantity from billed on TokenUsage and check its unit

### Change 85

`unitsBilled` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads unitsBilled from a TokenUsage value
- **Why** TokenUsage no longer declares unitsBilled, so reading it fails type checking
- **Fix** Read the quantity from billed on TokenUsage, which also holds its unit
