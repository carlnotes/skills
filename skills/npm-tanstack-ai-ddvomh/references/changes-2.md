# @tanstack/ai changes

### Change 33

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input, with no threadId
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Build the body as a RunAgentInput with string threadId and runId, and place the generation input in forwardedProps

### Change 34

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Include string threadId and runId values in the body and place the generation input under forwardedProps

### Change 35

`generationParamsFromRequest` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for generationParamsFromRequest reading a request body that holds only the generation input
- **Why** generationParamsFromRequest rejects a request body that has no AG-UI envelope
- **Fix** The request body needs an AG-UI envelope with threadId and runId around the generation input

### Change 36

`getVideoJobStatus` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for getVideoJobStatus called with a self-written adapter that defines getVideoUrl but not getVideo
- **Why** getVideoJobStatus no longer returns the expected url when the adapter defines only getVideoUrl
- **Fix** The adapter needs a getVideo method in place of getVideoUrl, with the url included in its returned object

### Change 37

`getVideoJobStatus` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for getVideoJobStatus called with an adapter that implements getVideoUrl but not getVideo
- **Why** getVideoJobStatus no longer returns the url from an adapter that only implements getVideoUrl.
- **Fix** The adapter class needs its getVideoUrl method renamed to getVideo so that getVideoJobStatus can return the url.

### Change 38

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for App code that calls getVideoUrl on a value typed as VideoAdapter
- **Why** The VideoAdapter type no longer declares getVideoUrl
- **Fix** App code calls getVideoJobStatus with the adapter and jobId

### Change 39

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for App code that calls adapter.getVideoUrl on a VideoAdapter
- **Why** The VideoAdapter type no longer declares getVideoUrl
- **Fix** Call getVideoJobStatus with the adapter and jobId

### Change 40

`onMessagesChange` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that waits for onMessagesChange after each TOOL_CALL_RESULT event, including a repeated result
- **Why** The onMessagesChange callback is not called when TOOL_CALL_RESULT repeats a result the chat already shows
- **Fix** Read the current messages with StreamProcessor getMessages after processing the event

### Change 41

`onMessagesChange` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for onMessagesChange callbacks used to detect each MESSAGES_SNAPSHOT
- **Why** onMessagesChange stays silent when a MESSAGES_SNAPSHOT repeats the messages already held
- **Fix** Code that needs the messages after an unchanged MESSAGES_SNAPSHOT can read them from getMessages on the StreamProcessor

### Change 42

`outputSchema` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that treats the first RUN_FINISHED event from a streamed chat with outputSchema and tools as the end of the response
- **Why** The first RUN_FINISHED event now arrives after the tool turn and before the response text
- **Fix** Reading the chat stream until it completes includes the response text that follows the RUN_FINISHED event of a tool turn

### Change 43

`startAssistantMessage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that reads the message id returned by startAssistantMessage
- **Why** Reading an id from startAssistantMessage throws because the method is gone.
- **Fix** Call prepareAssistantMessage, then read the id from the processor messages after the first content arrives.

### Change 44

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for summarize calls whose options omit threadId
- **Why** The summarize options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the summarize options

### Change 45

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Calls to summarize with options that have no threadId
- **Why** The summarize call no longer compiles when its options contain only an adapter and text.
- **Fix** Include the conversation threadId in the options passed to summarize.

### Change 46

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for chat calls whose options have no threadId
- **Why** The chat options type rejects an options object that has no threadId.
- **Fix** Each chat call needs a threadId in its options.

### Change 47

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Reads of toolName on TOOL_CALL_START chunks
- **Why** The toolName property no longer exists on the TOOL_CALL_START chunk type
- **Fix** The tool name is available on the toolCallName property of the chunk

### Change 48

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Reads of toolName on TOOL_CALL_START chunks
- **Why** The type of a TOOL_CALL_START chunk no longer declares the toolName property.
- **Fix** Read toolCallName from the chunk.

### Change 49

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads toolName from a ToolCallStartEvent
- **Why** The toolName property no longer exists on the ToolCallStartEvent type
- **Fix** Read toolCallName from the ToolCallStartEvent

### Change 50

`unitsBilled` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads unitsBilled from a TokenUsage value
- **Why** The unitsBilled property no longer exists on the TokenUsage type
- **Fix** Read the quantity from billed on TokenUsage and check its unit

### Change 51

`unitsBilled` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that reads unitsBilled from a TokenUsage value
- **Why** TokenUsage no longer declares unitsBilled, so reading it fails type checking
- **Fix** Read the quantity from billed on TokenUsage, which also holds its unit
