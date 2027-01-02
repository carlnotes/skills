# ai changes

### Change 33

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass the experimental_output option
- **Why** generateText ignores the experimental_output option and returns the output as a plain string
- **Fix** Pass the output specification to generateText through the output option

### Change 34

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Reads of experimental_output on the result of generateText
- **Why** The experimental_output property on the generateText result is undefined
- **Fix** Read the output property on the generateText result

### Change 35

`experimental_prepareStep` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass the experimental_prepareStep option
- **Why** generateText no longer calls the callback passed as experimental_prepareStep
- **Fix** Rename the experimental_prepareStep option to prepareStep in generateText calls

### Change 36

`experimental_prepareStep` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls in TypeScript that include the experimental_prepareStep option
- **Why** The generateText options type no longer accepts the experimental_prepareStep property
- **Fix** Rename the experimental_prepareStep option to prepareStep in the generateText call

### Change 37

`generateObject` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateObject calls that rely on a rejection for malformed messages from untyped sources
- **Why** generateObject now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach generateObject

### Change 38

`generateText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls whose temperature call setting comes from untyped input as a string
- **Why** generateText passes a string temperature call setting through to the model
- **Fix** Convert the temperature call setting to a number before it reaches generateText

### Change 39

`generateText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Model middleware used with generateText that reads file part data directly as a string
- **Why** The file part data property seen by middleware is no longer the bare string passed to generateText
- **Fix** Check the type tag on the file part data property and read the content from its nested data property

### Change 40

`generateText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that rely on a rejection for malformed messages from untyped sources
- **Why** generateText now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach generateText

### Change 41

`generateText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls whose messages include a system role entry
- **Why** generateText rejects a system role entry in messages when allowSystemInMessages is unset
- **Fix** Set allowSystemInMessages to true on generateText calls whose system messages come only from trusted server code

### Change 42

`isToolOrDynamicToolUIPart` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Uses of isToolOrDynamicToolUIPart.
- **Why** isToolOrDynamicToolUIPart was removed.
- **Fix** No replacement named in the release notes

### Change 43

`mediaType` applies to `>=7.0.163 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Telemetry code that assigns TranscriptionEndEvent audio.mediaType to a string
- **Why** The type of audio.mediaType now includes undefined
- **Fix** Handle a missing audio.mediaType before using it as a string

### Change 44

`metadata` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for metadata field in the telemetry settings of a generateText call
- **Why** The telemetry settings type rejects the metadata field during type checking
- **Fix** Remove the metadata field from the telemetry settings

### Change 45

`metadata` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Telemetry settings objects that include a metadata field
- **Why** The metadata field in telemetry settings no longer compiles
- **Fix** Remove the metadata field from the telemetry settings object

### Change 46

`ping` applies to `>=7.0.163 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Exhaustive stream part handling that has no case for the ping variant
- **Why** The stream part type now includes a ping variant that the exhaustive handling does not accept
- **Fix** Handle the ping variant before the exhaustive handling of the other stream part types

### Change 47

`prepareToolsAndToolChoice` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Uses of prepareToolsAndToolChoice.
- **Why** prepareToolsAndToolChoice was removed.
- **Fix** prepareTools and prepareToolChoice

### Change 48

`reasoning` applies to `>=7.0.129 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An exhaustive Record keyed by the reasoning call option type of a model returned by wrapLanguageModel with no max key
- **Why** The reasoning type now includes max, so a Record that lacks that key fails type checking
- **Fix** Add a max entry to the Record keyed by the reasoning type

### Change 49

`runtimeContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass experimental_context and read it inside prepareStep
- **Why** prepareStep no longer receives the shared value under experimental_context
- **Fix** Pass the shared value as runtimeContext and read runtimeContext inside prepareStep

### Change 50

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads the error cause issues from safeValidateUIMessages to list every invalid message
- **Why** The issues from a single safeValidateUIMessages call cover only the first invalid message
- **Fix** Call safeValidateUIMessages separately for each message when the app needs to report every invalid message

### Change 51

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads the nested errors array on an issue from safeValidateUIMessages for an invalid text part
- **Why** The issue for an invalid text part has no nested errors array
- **Fix** Read the path of the issue from safeValidateUIMessages to find the invalid field of the text part

### Change 52

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads the nested errors array of an issue from safeValidateUIMessages when providerMetadata holds a value that is not JSON
- **Why** The issue for a non-JSON value in providerMetadata no longer has a nested errors array
- **Fix** Read the message of the issue itself in place of its nested errors array

### Change 53

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that counts or lists the issues from safeValidateUIMessages for a message with several invalid parts
- **Why** safeValidateUIMessages stops at the first invalid part of a message
- **Fix** Validate each part in its own safeValidateUIMessages call when the issues of every invalid part are needed

### Change 54

`smoothStream` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for smoothStream calls whose chunking option comes from untyped input
- **Why** smoothStream accepts an unsupported chunking string at creation
- **Fix** Check that an untyped chunking string is a supported value before it reaches smoothStream

### Change 55

`streamObject` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamObject calls that rely on a rejection for malformed messages from untyped sources
- **Why** streamObject now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach streamObject

### Change 56

`streamText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamText calls that rely on a rejection for malformed messages from untyped sources
- **Why** streamText now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach streamText

### Change 57

`streamText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamText calls whose messages contain a system role entry
- **Why** streamText does not reach the model for messages with a system role entry when allowSystemInMessages is unset
- **Fix** Set allowSystemInMessages to true on streamText for trusted system messages

### Change 58

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A generateText finish callback that reads the telemetry function identifier from its event
- **Why** The event passed to the finish callback no longer contains the telemetry function identifier
- **Fix** Keep the function identifier in a variable in the calling code and read that variable inside the callback

### Change 59

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText onFinish callbacks that read telemetry metadata from event.metadata
- **Why** The onFinish event of generateText no longer carries the metadata from the telemetry settings
- **Fix** Keep the metadata in an application variable and read that variable inside the onFinish callback

### Change 60

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageChunk converting failed tool executions without redactToolErrors
- **Why** toUIMessageChunk includes the original tool execution error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps tool execution error text out of the chunk from toUIMessageChunk

### Change 61

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageChunk converting invalid tool calls without redactToolErrors
- **Why** toUIMessageChunk includes the original invalid tool call error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps invalid tool call error text out of the chunk from toUIMessageChunk

### Change 62

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageStream calls without onError on streams where the model can produce an invalid tool call
- **Why** toUIMessageStream now puts the original invalid tool call error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps invalid tool call error text masked

### Change 63

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageStream calls without onError on streams where a tool can fail
- **Why** toUIMessageStream now puts the original tool execution error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps tool execution error text masked

### Change 64

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A tool with an async onInputStart callback that updates state read by onChunk in streamText
- **Why** The onChunk callback in streamText reads the shared state before the async onInputStart callback has updated it
- **Fix** The onChunk callback can await a promise that onInputStart resolves after it updates the shared state
