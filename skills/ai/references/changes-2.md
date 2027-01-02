# ai changes

### Change 33

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass the experimental_output option
- **Why** generateText ignores the experimental_output option and returns output as a plain string
- **Fix** Rename the experimental_output option to output in the generateText call

### Change 34

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Reads of experimental_output on a generateText result
- **Why** Reading experimental_output on a generateText result gives undefined
- **Fix** Read the output property on the generateText result

### Change 35

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls that pass the experimental_output option
- **Why** The output of streamText resolves to a plain string when the specification is passed as experimental_output
- **Fix** Pass the same output specification to streamText through the output option

### Change 36

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls that pass an output specification in the experimental_output option
- **Why** streamText ignores experimental_output and its output promise resolves to a plain string
- **Fix** Pass the output specification to streamText in the output option

### Change 37

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass the experimental_output option
- **Why** generateText ignores the experimental_output option and returns the output as a plain string
- **Fix** Pass the output specification to generateText through the output option

### Change 38

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Reads of experimental_output on the result of generateText
- **Why** The experimental_output property on the generateText result is undefined
- **Fix** Read the output property on the generateText result

### Change 39

`experimental_prepareStep` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass the experimental_prepareStep option
- **Why** generateText no longer calls the callback passed as experimental_prepareStep
- **Fix** Rename the experimental_prepareStep option to prepareStep in generateText calls

### Change 40

`experimental_prepareStep` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls in TypeScript that include the experimental_prepareStep option
- **Why** The generateText options type no longer accepts the experimental_prepareStep property
- **Fix** Rename the experimental_prepareStep option to prepareStep in the generateText call

### Change 41

`generateObject` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateObject calls that rely on a rejection for malformed messages from untyped sources
- **Why** generateObject now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach generateObject

### Change 42

`generateText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls whose temperature call setting comes from untyped input as a string
- **Why** generateText passes a string temperature call setting through to the model
- **Fix** Convert the temperature call setting to a number before it reaches generateText

### Change 43

`generateText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Model middleware used with generateText that reads file part data directly as a string
- **Why** The file part data property seen by middleware is no longer the bare string passed to generateText
- **Fix** Check the type tag on the file part data property and read the content from its nested data property

### Change 44

`generateText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that rely on a rejection for malformed messages from untyped sources
- **Why** generateText now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach generateText

### Change 45

`generateText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls whose messages include a system role entry
- **Why** generateText rejects a system role entry in messages when allowSystemInMessages is unset
- **Fix** Set allowSystemInMessages to true on generateText calls whose system messages come only from trusted server code

### Change 46

`isToolOrDynamicToolUIPart` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Uses of isToolOrDynamicToolUIPart.
- **Why** isToolOrDynamicToolUIPart was removed.
- **Fix** No replacement named in the release notes

### Change 47

`mediaType` applies to `>=7.0.163 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Telemetry code that assigns TranscriptionEndEvent audio.mediaType to a string
- **Why** The type of audio.mediaType now includes undefined
- **Fix** Handle a missing audio.mediaType before using it as a string

### Change 48

`metadata` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for metadata field in the telemetry settings of a generateText call
- **Why** The telemetry settings type rejects the metadata field during type checking
- **Fix** Remove the metadata field from the telemetry settings

### Change 49

`metadata` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Telemetry settings objects that include a metadata field
- **Why** The metadata field in telemetry settings no longer compiles
- **Fix** Remove the metadata field from the telemetry settings object

### Change 50

`onFinish` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for createUIMessageStream options that include an onFinish callback
- **Why** The onFinish callback passed to createUIMessageStream is not called when the stream ends
- **Fix** Rename the onFinish option of createUIMessageStream to onEnd

### Change 51

`onFinish` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for createUIMessageStream calls that pass an onFinish callback
- **Why** The onFinish callback passed to createUIMessageStream is not called when the stream completes
- **Fix** Rename the onFinish option to onEnd in the createUIMessageStream options

### Change 52

`onStepFinish` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Calls to generateText that supply an onStepFinish callback
- **Why** generateText does not call a callback supplied under the old option name onStepFinish
- **Fix** Rename the onStepFinish option to onStepEnd so the callback is called when a step ends

### Change 53

`ping` applies to `>=7.0.163 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Exhaustive stream part handling that has no case for the ping variant
- **Why** The stream part union now includes a ping variant that the exhaustive handling does not accept
- **Fix** Handle the ping variant before the exhaustive handling of the other stream parts

### Change 54

`prepareReconnectToStreamRequest` applies to `>=7.0.122 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Stream reconnection where prepareReconnectToStreamRequest returns no api value and the chat ID is a standalone dot
- **Why** Reconnection with the default URL throws when the chat ID is a standalone dot
- **Fix** Return a custom URL as api from prepareReconnectToStreamRequest for a chat whose ID is a standalone dot

### Change 55

`prepareToolsAndToolChoice` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Uses of prepareToolsAndToolChoice.
- **Why** prepareToolsAndToolChoice was removed.
- **Fix** prepareTools and prepareToolChoice

### Change 56

`reasoning` applies to `>=7.0.129 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An exhaustive Record keyed by the reasoning option type of generateText with no max key
- **Why** The reasoning type now includes max, so a Record that lacks that key fails type checking
- **Fix** Add a max entry to the Record keyed by the reasoning type

### Change 57

`runtimeContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass experimental_context and read it inside prepareStep
- **Why** prepareStep no longer receives the shared value under experimental_context
- **Fix** Pass the shared value as runtimeContext and read runtimeContext inside prepareStep

### Change 58

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads the error cause issues from safeValidateUIMessages to list every invalid message
- **Why** The issues from a single safeValidateUIMessages call cover only the first invalid message
- **Fix** Call safeValidateUIMessages separately for each message when the app needs to report every invalid message

### Change 59

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads the nested errors array on an issue from safeValidateUIMessages for an invalid text part
- **Why** The issue for an invalid text part has no nested errors array
- **Fix** Read the path of the issue from safeValidateUIMessages to find the invalid field of the text part

### Change 60

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads the nested errors array of an issue from safeValidateUIMessages when providerMetadata holds a value that is not JSON
- **Why** The issue for a non-JSON value in providerMetadata no longer has a nested errors array
- **Fix** Read the message of the issue itself in place of its nested errors array

### Change 61

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that counts or lists the issues from safeValidateUIMessages for a message with several invalid parts
- **Why** safeValidateUIMessages stops at the first invalid part of a message
- **Fix** Validate each part in its own safeValidateUIMessages call when the issues of every invalid part are needed

### Change 62

`smoothStream` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for smoothStream calls whose chunking option comes from untyped input
- **Why** smoothStream accepts an unsupported chunking string at creation
- **Fix** Check that an untyped chunking string is a supported value before it reaches smoothStream

### Change 63

`stepCountIs` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Uses of stepCountIs.
- **Why** stepCountIs was removed.
- **Fix** isStepCount in ai

### Change 64

`streamObject` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamObject calls that rely on a rejection for malformed messages from untyped sources
- **Why** streamObject now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach streamObject
