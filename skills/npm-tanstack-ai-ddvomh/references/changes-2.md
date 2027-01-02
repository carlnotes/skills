# @tanstack/ai changes

### Change 33

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects conversationId as an unknown property.
- **Fix** Rename the option to threadId and pass the thread id of the conversation.

### Change 34

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Code that reads or sets conversationId on a TextOptions value
- **Why** The TextOptions type no longer declares conversationId
- **Fix** Use the threadId property on TextOptions in place of conversationId

### Change 35

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Chat middleware that reads ctx.conversationId
- **Why** ctx.conversationId does not hold the conversation id inside chat middleware.
- **Fix** Pass threadId to chat and read ctx.threadId in the middleware.

### Change 36

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects conversationId as an unknown property.
- **Fix** The chat call compiles when the option is named threadId.

### Change 37

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to chat that pass the conversationId option
- **Why** The options type of chat no longer has a conversationId property
- **Fix** Rename the conversationId option of chat to threadId and review the value passed to it

### Change 38

`convertMessagesToModelMessages` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Code that reads content from convertMessagesToModelMessages as a string for a user message sent with empty text
- **Why** convertMessagesToModelMessages returns null content for a wire user message with empty text
- **Fix** Handle null content in the result of convertMessagesToModelMessages before using it as text

### Change 39

`durationSeconds` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Code that reads durationSeconds from a TokenUsage value
- **Why** The durationSeconds property no longer exists on the TokenUsage type
- **Fix** Read billed from TokenUsage and use its quantity when its unit is seconds

### Change 40

`durationSeconds` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads durationSeconds from a TokenUsage value
- **Why** TokenUsage no longer declares durationSeconds, so reading it fails type checking
- **Fix** Read billed from TokenUsage and use its quantity when its unit is seconds

### Change 41

`generateImage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for generateImage calls whose options have no threadId
- **Why** The options type of generateImage rejects an object that has no threadId.
- **Fix** The options passed to generateImage need a threadId. In a generation route it is available from generationParamsFromRequest.

### Change 42

`generateImage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generateImage calls whose options have no threadId
- **Why** The generateImage options type rejects an options object that has no threadId.
- **Fix** Pass threadId in the generateImage options.

### Change 43

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Place the generation input in forwardedProps and include threadId and runId in the body

### Change 44

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for generationParamsFromBody receiving a body that holds only the generation input, with no threadId
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Build the body as a RunAgentInput with string threadId and runId, and place the generation input in forwardedProps

### Change 45

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Include string threadId and runId values in the body and place the generation input under forwardedProps

### Change 46

`generationParamsFromRequest` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromRequest routes that receive a body with only the generation input
- **Why** generationParamsFromRequest throws for a body that holds only the input.
- **Fix** Have the caller post the AG-UI envelope with threadId and runId around the input.

### Change 47

`generationParamsFromRequest` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for generationParamsFromRequest reading a request body that holds only the generation input
- **Why** generationParamsFromRequest rejects a request body that has no AG-UI envelope
- **Fix** The request body needs an AG-UI envelope with threadId and runId around the generation input

### Change 48

`getVideo` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Classes extending BaseVideoAdapter that define getVideoUrl and have no getVideo method
- **Why** BaseVideoAdapter now requires getVideo, so a subclass without that method fails type checking
- **Fix** The adapter subclass can define getVideo in place of its getVideoUrl method

### Change 49

`getVideoJobStatus` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for getVideoJobStatus called with a self-written adapter that defines getVideoUrl but not getVideo
- **Why** getVideoJobStatus no longer returns the expected url when the adapter defines only getVideoUrl
- **Fix** The adapter needs a getVideo method in place of getVideoUrl, with the url included in its returned object

### Change 50

`getVideoJobStatus` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for getVideoJobStatus called with an adapter that implements getVideoUrl but not getVideo
- **Why** getVideoJobStatus no longer returns the url from an adapter that only implements getVideoUrl.
- **Fix** The adapter class needs its getVideoUrl method renamed to getVideo so that getVideoJobStatus can return the url.

### Change 51

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Calls to getVideoUrl on a value typed as BaseVideoAdapter
- **Why** BaseVideoAdapter no longer declares getVideoUrl, so the direct call fails type checking
- **Fix** Application code can call getVideoJobStatus with the adapter and jobId in place of adapter.getVideoUrl

### Change 52

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for App code that calls getVideoUrl on a value typed as VideoAdapter
- **Why** The VideoAdapter type no longer declares getVideoUrl
- **Fix** App code calls getVideoJobStatus with the adapter and jobId

### Change 53

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for App code that calls adapter.getVideoUrl on a VideoAdapter
- **Why** The VideoAdapter type no longer declares getVideoUrl
- **Fix** Call getVideoJobStatus with the adapter and jobId

### Change 54

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to getVideoUrl on a value typed as BaseVideoAdapter
- **Why** The BaseVideoAdapter type no longer declares getVideoUrl
- **Fix** Use getVideo on the BaseVideoAdapter value in adapter code

### Change 55

`onChunk` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Middleware whose onChunk handler records every chunk it receives
- **Why** The onChunk handler now receives STEP events for a model call
- **Fix** Return early from onChunk for STEP_STARTED and STEP_FINISHED before recording the chunk

### Change 56

`onMessagesChange` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Code that waits for onMessagesChange after each TOOL_CALL_RESULT event, including a repeated result
- **Why** The onMessagesChange callback is not called when TOOL_CALL_RESULT repeats a result the chat already shows
- **Fix** Read the current messages with StreamProcessor getMessages after processing the event

### Change 57

`onMessagesChange` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for onMessagesChange callbacks used to detect each MESSAGES_SNAPSHOT
- **Why** onMessagesChange stays silent when a MESSAGES_SNAPSHOT repeats the messages already held
- **Fix** Code that needs the messages after an unchanged MESSAGES_SNAPSHOT can read them from getMessages on the StreamProcessor

### Change 58

`outputSchema` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Code that treats the first RUN_FINISHED event from a streamed chat with outputSchema and tools as the end of the response
- **Why** The first RUN_FINISHED event now arrives after the tool turn and before the response text
- **Fix** Reading the chat stream until it completes includes the response text that follows the RUN_FINISHED event of a tool turn

### Change 59

`startAssistantMessage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Code that keeps the message id returned by startAssistantMessage on a StreamProcessor
- **Why** The removed startAssistantMessage method on StreamProcessor fails with a TypeError
- **Fix** Call prepareAssistantMessage, which returns nothing, and read the id from getMessages after the first content arrives

### Change 60

`startAssistantMessage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads the message id returned by startAssistantMessage
- **Why** Reading an id from startAssistantMessage throws because the method is gone.
- **Fix** Call prepareAssistantMessage, then read the id from the processor messages after the first content arrives.

### Change 61

`streamToText` applies to `>=1.12.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Calls to streamToText that expect the text of a subagent started by a tool call
- **Why** streamToText leaves out text events that carry subagentRunId from a subagent started by a tool call
- **Fix** Read the subagent text from the stream chunks that have subagentRunId and combine it with the streamToText result

### Change 62

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to summarize whose options object has no threadId.
- **Why** The options type of summarize requires threadId, so a call with only an adapter and text does not compile.
- **Fix** Pass threadId in the summarize options.

### Change 63

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for summarize calls whose options omit threadId
- **Why** The summarize options type rejects an options object that has no threadId
- **Fix** Pass a stable threadId for the conversation in the summarize options

### Change 64

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for summarize calls whose options have no threadId
- **Why** The summarize options type rejects an options object that has no threadId.
- **Fix** Pass the conversation id as threadId in the summarize options.
