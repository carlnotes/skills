# @tanstack/ai changes

### Change 33

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to chat that pass an adapter and messages without threadId
- **Why** The chat options type rejects an object that has no threadId.
- **Fix** Include threadId in the chat options. In a chat route, take it from the params returned by chatParamsFromRequest.

### Change 34

`chat` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that treats the opening event of a chat stream as model output when a custom adapter sends no RUN_STARTED
- **Why** The opening event of the chat stream is now RUN_STARTED instead of the event the adapter yields
- **Fix** Skip the RUN_STARTED event before reading the opening model event from the chat stream

### Change 35

`chat` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for chat calls that omit threadId and rely on the server to create one
- **Why** The adapter receives no threadId when the chat call omits it.
- **Fix** Pass the threadId of the conversation in the chat options.

### Change 36

`chatParamsFromRequest` applies to `>=1.7.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Server code that reads app metadata from tool messages returned by chatParamsFromRequest
- **Why** chatParamsFromRequest no longer returns an app metadata key that the client put on a tool message
- **Fix** Carry client app data in forwardedProps and read it from the forwardedProps result of chatParamsFromRequest

### Change 37

`chatParamsFromRequestBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Server code that reads context from the result of chatParamsFromRequestBody
- **Why** The result of chatParamsFromRequestBody no longer holds the request context array under context
- **Fix** Read aguiContext from the result of chatParamsFromRequestBody

### Change 38

`chatParamsFromRequestBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Server code that reads context from the result of chatParamsFromRequestBody
- **Why** The result of chatParamsFromRequestBody no longer has the request context array under context
- **Fix** Read aguiContext from the result of chatParamsFromRequestBody

### Change 39

`chunkIndex` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Middleware whose onChunk handler uses ctx.chunkIndex to locate a message content chunk in the stream
- **Why** ctx.chunkIndex for a message content chunk now includes the STEP event that opens the model call
- **Fix** A separate count kept in onChunk can leave out the STEP events of each model call

### Change 40

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Middleware hooks that read ctx.conversationId during a chat call
- **Why** The middleware context no longer exposes the configured conversation identifier as conversationId.
- **Fix** Pass threadId to chat and read ctx.threadId in the middleware hook.

### Change 41

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Middleware that reads ctx.conversationId
- **Why** The middleware context type has no conversationId property.
- **Fix** Middleware reads the identifier from ctx.threadId.

### Change 42

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Calls to chat that pass conversationId and middleware that reads ctx.conversationId
- **Why** The middleware context no longer carries the conversationId value given to chat
- **Fix** Pass the identifier to chat as threadId and read ctx.threadId in the middleware

### Change 43

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects conversationId as an unknown property.
- **Fix** Rename the option to threadId and pass the thread id of the conversation.

### Change 44

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Code that reads or sets conversationId on a TextOptions value
- **Why** The TextOptions type no longer declares conversationId
- **Fix** Use the threadId property on TextOptions in place of conversationId

### Change 45

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for chat calls that pass conversationId to set the conversation identity
- **Why** chat does not pass the conversationId value to the adapter as its threadId
- **Fix** Pass the conversation identity to chat in the threadId option

### Change 46

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Chat middleware that reads ctx.conversationId
- **Why** ctx.conversationId does not hold the conversation id inside chat middleware.
- **Fix** Pass threadId to chat and read ctx.threadId in the middleware.

### Change 47

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for chat calls that pass the conversationId option
- **Why** The chat options type rejects conversationId as an unknown property.
- **Fix** The chat call compiles when the option is named threadId.

### Change 48

`conversationId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Calls to chat that pass the conversationId option
- **Why** The options type of chat no longer has a conversationId property
- **Fix** Rename the conversationId option of chat to threadId and review the value passed to it

### Change 49

`convertMessagesToModelMessages` applies to `>=1.17.0 <2.0.0`. Checked through `1.17.0`. Guide 5.

- Look for Code that reads content from convertMessagesToModelMessages as a string for a user message sent with empty text
- **Why** convertMessagesToModelMessages returns null content for a wire user message with empty text
- **Fix** Handle null content in the result of convertMessagesToModelMessages before using it as text

### Change 50

`defaultModelOptions` applies to `>=1.12.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Custom adapter classes that extend a base adapter from @tanstack/ai/adapters and declare their own private defaultModelOptions field
- **Why** The base adapter class now declares defaultModelOptions, so a subclass with a private field of that name fails type checking
- **Fix** Remove the defaultModelOptions field from the subclass and read the one stored by the base adapter class

### Change 51

`durationSeconds` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Code that reads durationSeconds from a TokenUsage value
- **Why** The durationSeconds property no longer exists on the TokenUsage type
- **Fix** Read billed from TokenUsage and use its quantity when its unit is seconds

### Change 52

`durationSeconds` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads durationSeconds from a TokenUsage value
- **Why** TokenUsage no longer declares durationSeconds, so reading it fails type checking
- **Fix** Read billed from TokenUsage and use its quantity when its unit is seconds

### Change 53

`generateImage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for generateImage calls whose options have no threadId
- **Why** The options type of generateImage rejects an object that has no threadId.
- **Fix** The options passed to generateImage need a threadId. In a generation route it is available from generationParamsFromRequest.

### Change 54

`generateImage` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generateImage calls whose options have no threadId
- **Why** The generateImage options type rejects an options object that has no threadId.
- **Fix** Pass threadId in the generateImage options.

### Change 55

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Place the generation input in forwardedProps and include threadId and runId in the body

### Change 56

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for generationParamsFromBody receiving a body that holds only the generation input, with no threadId
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Build the body as a RunAgentInput with string threadId and runId, and place the generation input in forwardedProps

### Change 57

`generationParamsFromBody` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 3.

- Look for generationParamsFromBody receiving a body that holds only the generation input
- **Why** generationParamsFromBody rejects a body that holds only the generation input
- **Fix** Include string threadId and runId values in the body and place the generation input under forwardedProps

### Change 58

`generationParamsFromRequest` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for generationParamsFromRequest routes that receive a body with only the generation input
- **Why** generationParamsFromRequest throws for a body that holds only the input.
- **Fix** Have the caller post the AG-UI envelope with threadId and runId around the input.

### Change 59

`generationParamsFromRequest` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for generationParamsFromRequest reading a request body that holds only the generation input
- **Why** generationParamsFromRequest rejects a request body that has no AG-UI envelope
- **Fix** The request body needs an AG-UI envelope with threadId and runId around the generation input

### Change 60

`getVideo` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Classes extending BaseVideoAdapter that define getVideoUrl and have no getVideo method
- **Why** BaseVideoAdapter now requires getVideo, so a subclass without that method fails type checking
- **Fix** The adapter subclass can define getVideo in place of its getVideoUrl method

### Change 61

`getVideoJobStatus` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for getVideoJobStatus called with a self-written adapter that defines getVideoUrl but not getVideo
- **Why** getVideoJobStatus no longer returns the expected url when the adapter defines only getVideoUrl
- **Fix** The adapter needs a getVideo method in place of getVideoUrl, with the url included in its returned object

### Change 62

`getVideoJobStatus` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for getVideoJobStatus called with an adapter that implements getVideoUrl but not getVideo
- **Why** getVideoJobStatus no longer returns the url from an adapter that only implements getVideoUrl.
- **Fix** The adapter class needs its getVideoUrl method renamed to getVideo so that getVideoJobStatus can return the url.

### Change 63

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Calls to getVideoUrl on a value typed as BaseVideoAdapter
- **Why** BaseVideoAdapter no longer declares getVideoUrl, so the direct call fails type checking
- **Fix** Application code can call getVideoJobStatus with the adapter and jobId in place of adapter.getVideoUrl

### Change 64

`getVideoUrl` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for App code that calls getVideoUrl on a value typed as VideoAdapter
- **Why** The VideoAdapter type no longer declares getVideoUrl
- **Fix** App code calls getVideoJobStatus with the adapter and jobId
