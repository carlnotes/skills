# ai changes

### Change 33

`experimental_context` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tool callbacks that access experimental_context on their options parameter
- **Why** The options parameter of a tool callback no longer has an experimental_context property
- **Fix** The property on the tool callback options parameter is now named context

### Change 34

`experimental_context` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An onStepFinish callback on generateText that reads experimental_context from its event
- **Why** The onStepFinish event no longer carries the experimental_context value passed to generateText
- **Fix** Read the context from the variable the caller already holds instead of from the onStepFinish event

### Change 35

`experimental_context` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A tool callback that reads experimental_context from a parameter typed as ToolExecutionOptions with no type argument
- **Why** Reading experimental_context through ToolExecutionOptions fails type checking when the type argument is left out
- **Fix** Supply the context type as the type argument of ToolExecutionOptions and read the value from its context property

### Change 36

`experimental_generateImage` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Uses of experimental_generateImage.
- **Why** experimental_generateImage was removed.
- **Fix** generateImage in ai

### Change 37

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass the experimental_output option
- **Why** generateText ignores the experimental_output option and returns output as a plain string
- **Fix** Rename the experimental_output option to output in the generateText call

### Change 38

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Reads of experimental_output on a generateText result
- **Why** Reading experimental_output on a generateText result gives undefined
- **Fix** Read the output property on the generateText result

### Change 39

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls that pass the experimental_output option
- **Why** The output of streamText resolves to a plain string when the specification is passed as experimental_output
- **Fix** Pass the same output specification to streamText through the output option

### Change 40

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls that pass an output specification in the experimental_output option
- **Why** streamText ignores experimental_output and its output promise resolves to a plain string
- **Fix** Pass the output specification to streamText in the output option

### Change 41

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass the experimental_output option
- **Why** generateText ignores the experimental_output option and returns the output as a plain string
- **Fix** Pass the output specification to generateText through the output option

### Change 42

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Reads of experimental_output on the result of generateText
- **Why** The experimental_output property on the generateText result is undefined
- **Fix** Read the output property on the generateText result

### Change 43

`experimental_prepareStep` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass the experimental_prepareStep option
- **Why** generateText no longer calls the callback passed as experimental_prepareStep
- **Fix** Rename the experimental_prepareStep option to prepareStep in generateText calls

### Change 44

`experimental_prepareStep` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls in TypeScript that include the experimental_prepareStep option
- **Why** The generateText options type no longer accepts the experimental_prepareStep property
- **Fix** Rename the experimental_prepareStep option to prepareStep in the generateText call

### Change 45

`experimental_telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for onStepFinish callbacks of generateText that read functionId from the event
- **Why** The onStepFinish event no longer contains the functionId set in experimental_telemetry
- **Fix** Keep the function identifier in a variable of the calling code and read that variable inside onStepFinish

### Change 46

`experimental_telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for onStepFinish callbacks of generateText that read metadata from the event
- **Why** The onStepFinish event no longer contains the metadata set in experimental_telemetry
- **Fix** Keep the metadata object in a variable of the calling code and read that variable inside onStepFinish

### Change 47

`generateObject` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateObject calls that rely on a rejection for malformed messages from untyped sources
- **Why** generateObject now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach generateObject

### Change 48

`generateText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Custom models that check for an image part type in tool result content received from generateText
- **Why** The model no longer receives an image part type for image content in a tool result
- **Fix** Check for the file part type when the model reads image content in a tool result

### Change 49

`generateText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls whose temperature call setting comes from untyped input as a string
- **Why** generateText passes a string temperature call setting through to the model
- **Fix** Convert the temperature call setting to a number before it reaches generateText

### Change 50

`generateText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Model middleware used with generateText that reads file part data directly as a string
- **Why** The file part data property seen by middleware is no longer the bare string passed to generateText
- **Fix** Check the type tag on the file part data property and read the content from its nested data property

### Change 51

`generateText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that rely on a rejection for malformed messages from untyped sources
- **Why** generateText now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach generateText

### Change 52

`generateText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls whose messages include a system role entry
- **Why** generateText rejects a system role entry in messages when allowSystemInMessages is unset
- **Fix** Set allowSystemInMessages to true on generateText calls whose system messages come only from trusted server code

### Change 53

`generateText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An onStepFinish callback passed to generateText that reads functionId from its event
- **Why** The onStepFinish event of generateText no longer carries functionId from the telemetry settings
- **Fix** Keep the function identifier in a variable in the calling code and read that variable inside onStepFinish

### Change 54

`isToolOrDynamicToolUIPart` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Uses of isToolOrDynamicToolUIPart.
- **Why** isToolOrDynamicToolUIPart was removed.
- **Fix** No replacement named in the release notes

### Change 55

`mediaType` applies to `>=7.0.163 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Telemetry code that assigns TranscriptionEndEvent audio.mediaType to a string
- **Why** The type of audio.mediaType now includes undefined
- **Fix** Handle a missing audio.mediaType before using it as a string

### Change 56

`metadata` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for metadata field in the telemetry settings of a generateText call
- **Why** The telemetry settings type rejects the metadata field during type checking
- **Fix** Remove the metadata field from the telemetry settings

### Change 57

`metadata` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Telemetry settings objects that include a metadata field
- **Why** The metadata field in telemetry settings no longer compiles
- **Fix** Remove the metadata field from the telemetry settings object

### Change 58

`onFinish` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An onFinish callback passed as an option when creating a ui message stream
- **Why** The onFinish callback is not called when the ui message stream completes
- **Fix** Rename the onFinish option of the ui message stream to onEnd

### Change 59

`onFinish` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for UI message streams created with an onFinish callback
- **Why** The onFinish callback on a UI message stream is not called when the stream completes
- **Fix** Rename the onFinish option of the UI message stream to onEnd

### Change 60

`onStepFinish` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Calls to generateText that pass an onStepFinish callback
- **Why** The onStepFinish callback passed to generateText is not called when a step completes
- **Fix** Rename the onStepFinish option to onStepEnd in the generateText call

### Change 61

`ping` applies to `>=7.0.163 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Exhaustive handling of the type field on TextStreamPart values with no ping case
- **Why** The type field of a stream part now includes ping, which a closed list of the earlier part types does not accept
- **Fix** Handle the ping variant before passing the part type to code that accepts only the earlier part types

### Change 62

`prepareReconnectToStreamRequest` applies to `>=7.0.122 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for DefaultChatTransport calls to reconnectToStream where chatId is only dots and no prepareReconnectToStreamRequest option is set
- **Why** The default reconnectToStream call throws for a chatId that is a standalone dot segment
- **Fix** Return a custom URL from prepareReconnectToStreamRequest when a chatId can be a standalone dot segment

### Change 63

`prepareToolsAndToolChoice` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Uses of prepareToolsAndToolChoice.
- **Why** prepareToolsAndToolChoice was removed.
- **Fix** prepareTools and prepareToolChoice

### Change 64

`reasoning` applies to `>=7.0.129 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An exhaustive switch over the reasoning type of generateText that has no max case
- **Why** The widened reasoning type leaves max unhandled in the exhaustive switch
- **Fix** Add a max case to the exhaustive switch over the reasoning type
