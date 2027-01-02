# ai changes

### Change 65

`reasoning` applies to `>=7.0.129 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An exhaustive Record keyed by every level of the reasoning option type
- **Why** The reasoning type now includes max, so a Record without a max key fails to compile
- **Fix** The exhaustive Record needs a max entry beside the existing reasoning levels

### Change 66

`runtimeContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass experimental_context and read it inside prepareStep
- **Why** prepareStep no longer receives the shared value under experimental_context
- **Fix** Pass the shared value as runtimeContext and read runtimeContext inside prepareStep

### Change 67

`runtimeContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that pass experimental_context and read it from the onFinish event
- **Why** The onFinish event no longer contains the shared value under experimental_context
- **Fix** Pass the shared value as runtimeContext and read runtimeContext from the onFinish event

### Change 68

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads the error cause issues from safeValidateUIMessages to list every invalid message
- **Why** The issues from a single safeValidateUIMessages call cover only the first invalid message
- **Fix** Call safeValidateUIMessages separately for each message when the app needs to report every invalid message

### Change 69

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads the nested errors array on an issue from safeValidateUIMessages for an invalid text part
- **Why** The issue for an invalid text part has no nested errors array
- **Fix** Read the path of the issue from safeValidateUIMessages to find the invalid field of the text part

### Change 70

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads the nested errors array of an issue from safeValidateUIMessages when providerMetadata holds a value that is not JSON
- **Why** The issue for a non-JSON value in providerMetadata no longer has a nested errors array
- **Fix** Read the message of the issue itself in place of its nested errors array

### Change 71

`safeValidateUIMessages` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that counts or lists the issues from safeValidateUIMessages for a message with several invalid parts
- **Why** safeValidateUIMessages stops at the first invalid part of a message
- **Fix** Validate each part in its own safeValidateUIMessages call when the issues of every invalid part are needed

### Change 72

`smoothStream` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for smoothStream calls whose chunking option comes from untyped input
- **Why** smoothStream accepts an unsupported chunking string at creation
- **Fix** Check that an untyped chunking string is a supported value before it reaches smoothStream

### Change 73

`streamObject` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamObject calls that rely on a rejection for malformed messages from untyped sources
- **Why** streamObject now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach streamObject

### Change 74

`streamText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamText calls that rely on a rejection for malformed messages from untyped sources
- **Why** streamText now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach streamText

### Change 75

`streamText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamText calls whose messages contain a system role entry
- **Why** streamText does not reach the model for messages with a system role entry when allowSystemInMessages is unset
- **Fix** Set allowSystemInMessages to true on streamText for trusted system messages

### Change 76

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An experimental_onStepStart callback of generateText that reads metadata from its event
- **Why** The experimental_onStepStart event no longer contains the metadata set in the telemetry settings
- **Fix** Keep the metadata in application scope and read that variable inside the experimental_onStepStart callback

### Change 77

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An onStepFinish callback of generateText that reads functionId from its event
- **Why** The onStepFinish event no longer contains the function identifier from the telemetry settings
- **Fix** The caller can hold the function identifier in its own variable and read that variable inside the onStepFinish callback

### Change 78

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A generateText finish callback that reads the telemetry function identifier from its event
- **Why** The event passed to the finish callback no longer contains the telemetry function identifier
- **Fix** Keep the function identifier in a variable in the calling code and read that variable inside the callback

### Change 79

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An experimental_onStepStart callback of generateText that reads functionId from its event
- **Why** The experimental_onStepStart event no longer contains the functionId set in the telemetry settings
- **Fix** Keep the function identifier in application scope and read that variable inside the experimental_onStepStart callback

### Change 80

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An experimental_onStart callback of generateText that reads metadata from its event
- **Why** The experimental_onStart event no longer contains the metadata set in the telemetry settings
- **Fix** Keep the metadata in application scope and read that variable inside the experimental_onStart callback

### Change 81

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An onStepFinish callback of generateText that reads metadata from its event
- **Why** The onStepFinish event no longer contains the metadata from the telemetry settings
- **Fix** The onStepFinish callback can read the metadata from a variable declared in the scope around the generateText call

### Change 82

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that pass a tracer in experimental_telemetry
- **Why** The tracer in experimental_telemetry receives no span from generateText.
- **Fix** Supply an entry in the integrations option of telemetry to receive events from generateText.

### Change 83

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An experimental_onStart callback of generateText that reads functionId from its event
- **Why** The experimental_onStart event no longer contains the functionId set in the telemetry settings
- **Fix** Keep the function identifier in application scope and read that variable inside the experimental_onStart callback

### Change 84

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText onFinish callbacks that read telemetry metadata from event.metadata
- **Why** The onFinish event of generateText no longer carries the metadata from the telemetry settings
- **Fix** Keep the metadata in an application variable and read that variable inside the onFinish callback

### Change 85

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageChunk converting failed tool executions without redactToolErrors
- **Why** toUIMessageChunk includes the original tool execution error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps tool execution error text out of the chunk from toUIMessageChunk

### Change 86

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageChunk converting invalid tool calls without redactToolErrors
- **Why** toUIMessageChunk includes the original invalid tool call error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps invalid tool call error text out of the chunk from toUIMessageChunk

### Change 87

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageStream calls without onError on streams where the model can produce an invalid tool call
- **Why** toUIMessageStream now puts the original invalid tool call error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps invalid tool call error text masked

### Change 88

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageStream calls without onError on streams where a tool can fail
- **Why** toUIMessageStream now puts the original tool execution error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps tool execution error text masked

### Change 89

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An onChunk callback in streamText that depends on state a tool sets during the model stream
- **Why** The state from the tool is not yet set when onChunk in streamText receives a text chunk
- **Fix** State from the tool is available once the toolResults promise on the streamText result has resolved

### Change 90

`tool` applies to `>=7.0.83 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that passes saved messages to validateUIMessages and matches the static part type of a tool missing from the current tools
- **Why** validateUIMessages returns a saved finished call to an unavailable tool as a dynamic tool part, so a match on its static part type fails
- **Fix** The caller can check for the dynamic tool part type and read toolName to recognize a saved call to an unavailable tool

### Change 91

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText callbacks that use state set by a tool while the model is still streaming text
- **Why** The tool has not executed when onChunk receives text that follows the tool call in the same model call.
- **Fix** Read state set by the tool when onChunk receives the tool result.

### Change 92

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A tool with an async onInputStart callback that updates state read by onChunk in streamText
- **Why** The onChunk callback in streamText reads the shared state before the async onInputStart callback has updated it
- **Fix** The onChunk callback can await a promise that onInputStart resolves after it updates the shared state

### Change 93

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Model middleware that expects inline file data in a tool result to be a plain string
- **Why** Inline file data in a tool result reaches model middleware as an object instead of a plain string.
- **Fix** Model middleware can take the encoded string from the nested data property of the file part in the tool result.

### Change 94

`tool` applies to `>=7.0.83 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that loads saved messages with validateUIMessages and matches the static part type of a tool whose saved error has no input
- **Why** A saved tool error with a missing required input loads as a dynamic tool part, so a match on its static part type fails
- **Fix** Identify the saved part with isToolUIPart and getToolName in place of a match on the static part type

### Change 95

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Model middleware or custom providers that check the part type of file content in a tool result
- **Why** The file content in the tool result reaches the middleware with a different part type.
- **Fix** Match the file part type that top-level message file parts use when reading tool result content.

### Change 96

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tool callbacks in generateText calls that depend on a shared experimental_context value
- **Why** The shared experimental_context value is absent from the options of a generateText tool callback
- **Fix** The value belongs in toolsContext under the tool name, with a contextSchema on the tool and the context property in its callback
