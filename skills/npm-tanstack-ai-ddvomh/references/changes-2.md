# @tanstack/ai changes

### Change 33

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects conversationId as an unknown property.
- **Fix** The chat call compiles when the option is named threadId.

### Change 34

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Chat middleware hooks that read ctx.conversationId
- **Why** The middleware context no longer carries the conversation identifier under conversationId.
- **Fix** Middleware can read ctx.threadId, with the identifier supplied as threadId in the chat options.

### Change 35

`convertMessagesToModelMessages` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that reads content from convertMessagesToModelMessages as a string for a user message sent with empty text
- **Why** convertMessagesToModelMessages returns null content for a wire user message with empty text
- **Fix** Handle null content in the result of convertMessagesToModelMessages before using it as text

### Change 36

`defaultModelOptions` applies to `>=1.12.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for A custom adapter class that extends a base adapter from @tanstack/ai/adapters and declares a private defaultModelOptions field
- **Why** The base adapter class now stores defaultModelOptions, so a private field with that name in the subclass is a type error
- **Fix** Remove the defaultModelOptions field from the subclass and read the inherited one. Pass the value to the base class in the constructor config

### Change 37

`durationSeconds` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads durationSeconds from a TokenUsage value
- **Why** The durationSeconds property no longer exists on the TokenUsage type
- **Fix** Read billed from TokenUsage and use its quantity when its unit is seconds

### Change 38

`durationSeconds` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that reads durationSeconds from a TokenUsage value
- **Why** TokenUsage no longer declares durationSeconds, so reading it fails type checking
- **Fix** Read billed from TokenUsage and use its quantity when its unit is seconds

### Change 39

`generateImage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for generateImage calls whose options have no threadId
- **Why** The options type of generateImage rejects an object that has no threadId.
- **Fix** The options passed to generateImage need a threadId. In a generation route it is available from generationParamsFromRequest.

### Change 40

`generateImage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Calls to generateImage with options that have no threadId
- **Why** The generateImage options type rejects a call that omits threadId.
- **Fix** Include a threadId in the options passed to generateImage.

### Change 41

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Place the generation input in forwardedProps and include threadId and runId in the body

### Change 42

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input, with no threadId
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Build the body as a RunAgentInput with string threadId and runId, and place the generation input in forwardedProps

### Change 43

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Include string threadId and runId values in the body and place the generation input under forwardedProps

### Change 44

`generationParamsFromRequest` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for generationParamsFromRequest reading a request body that holds only the generation input
- **Why** generationParamsFromRequest rejects a request body that has no AG-UI envelope
- **Fix** The request body needs an AG-UI envelope with threadId and runId around the generation input

### Change 45

`getVideo` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Classes extending BaseVideoAdapter that define getVideoUrl without getVideo
- **Why** A BaseVideoAdapter subclass without getVideo fails to compile
- **Fix** The BaseVideoAdapter subclass needs a getVideo method in place of getVideoUrl

### Change 46

`getVideo` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for A custom class that extends BaseVideoAdapter and has getVideoUrl but no getVideo
- **Why** A BaseVideoAdapter subclass without getVideo fails type checking
- **Fix** The custom adapter implements getVideo in place of getVideoUrl and returns the jobId and url

### Change 47

`getVideoJobStatus` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for getVideoJobStatus called with a self-written adapter that defines getVideoUrl but not getVideo
- **Why** getVideoJobStatus no longer returns the expected url when the adapter defines only getVideoUrl
- **Fix** The adapter needs a getVideo method in place of getVideoUrl, with the url included in its returned object

### Change 48

`getVideoJobStatus` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for getVideoJobStatus called with an adapter that implements getVideoUrl but not getVideo
- **Why** getVideoJobStatus no longer returns the url from an adapter that only implements getVideoUrl.
- **Fix** The adapter class needs its getVideoUrl method renamed to getVideo so that getVideoJobStatus can return the url.

### Change 49

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for App code that calls getVideoUrl on a value typed as VideoAdapter
- **Why** The VideoAdapter type no longer declares getVideoUrl
- **Fix** App code calls getVideoJobStatus with the adapter and jobId

### Change 50

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for App code that calls adapter.getVideoUrl on a VideoAdapter
- **Why** The VideoAdapter type no longer declares getVideoUrl
- **Fix** Call getVideoJobStatus with the adapter and jobId

### Change 51

`onMessagesChange` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that waits for onMessagesChange after each TOOL_CALL_RESULT event, including a repeated result
- **Why** The onMessagesChange callback is not called when TOOL_CALL_RESULT repeats a result the chat already shows
- **Fix** Read the current messages with StreamProcessor getMessages after processing the event

### Change 52

`onMessagesChange` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for onMessagesChange callbacks used to detect each MESSAGES_SNAPSHOT
- **Why** onMessagesChange stays silent when a MESSAGES_SNAPSHOT repeats the messages already held
- **Fix** Code that needs the messages after an unchanged MESSAGES_SNAPSHOT can read them from getMessages on the StreamProcessor

### Change 53

`outputSchema` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that treats the first RUN_FINISHED event from a streamed chat with outputSchema and tools as the end of the response
- **Why** The first RUN_FINISHED event now arrives after the tool turn and before the response text
- **Fix** Reading the chat stream until it completes includes the response text that follows the RUN_FINISHED event of a tool turn

### Change 54

`startAssistantMessage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that reads the message id returned by startAssistantMessage
- **Why** Reading an id from startAssistantMessage throws because the method is gone.
- **Fix** Call prepareAssistantMessage, then read the id from the processor messages after the first content arrives.

### Change 55

`streamToText` applies to `>=1.12.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for Code that calls streamToText and expects the text of a subagent that a tool call started
- **Why** streamToText leaves out text from events that have subagentRunId when a tool call started the subagent
- **Fix** Collect the subagent text from the chunks that have subagentRunId and read it beside the streamToText result

### Change 56

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for summarize calls whose options omit threadId
- **Why** The summarize options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the summarize options

### Change 57

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Calls to summarize with options that have no threadId
- **Why** The summarize options type rejects a call that omits threadId.
- **Fix** Include a threadId in the options passed to summarize.

### Change 58

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for chat calls whose options have no threadId
- **Why** The chat options type rejects an options object that has no threadId.
- **Fix** Each chat call needs a threadId in its options.

### Change 59

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for chat options built with no threadId
- **Why** The chat options type rejects an object that lacks threadId.
- **Fix** Include a threadId string in the options given to chat.

### Change 60

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Reads of toolName on TOOL_CALL_START chunks
- **Why** The toolName property no longer exists on the TOOL_CALL_START chunk type
- **Fix** The tool name is available on the toolCallName property of the chunk

### Change 61

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Reads of toolName on TOOL_CALL_START chunks
- **Why** The type of a TOOL_CALL_START chunk no longer declares the toolName property.
- **Fix** Read toolCallName from the chunk.

### Change 62

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads toolName from a ToolCallStartEvent
- **Why** The toolName property no longer exists on the ToolCallStartEvent type
- **Fix** Read toolCallName from the ToolCallStartEvent

### Change 63

`unitsBilled` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads unitsBilled from a TokenUsage value
- **Why** The unitsBilled property no longer exists on the TokenUsage type
- **Fix** Read the quantity from billed on TokenUsage and check its unit

### Change 64

`unitsBilled` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that reads unitsBilled from a TokenUsage value
- **Why** TokenUsage no longer declares unitsBilled, so reading it fails type checking
- **Fix** Read the quantity from billed on TokenUsage, which also holds its unit
