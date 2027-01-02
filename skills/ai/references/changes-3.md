# ai changes

### Change 65

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An experimental_onStart callback of generateText that reads metadata from its event
- **Why** The experimental_onStart event no longer contains the metadata set in the telemetry settings
- **Fix** Keep the metadata in application scope and read that variable inside the experimental_onStart callback

### Change 66

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An onStepFinish callback of generateText that reads metadata from its event
- **Why** The onStepFinish event no longer contains the metadata from the telemetry settings
- **Fix** The onStepFinish callback can read the metadata from a variable declared in the scope around the generateText call

### Change 67

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that pass a tracer in experimental_telemetry
- **Why** The tracer in experimental_telemetry receives no span from generateText.
- **Fix** Supply an entry in the integrations option of telemetry to receive events from generateText.

### Change 68

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An experimental_onStart callback of generateText that reads functionId from its event
- **Why** The experimental_onStart event no longer contains the functionId set in the telemetry settings
- **Fix** Keep the function identifier in application scope and read that variable inside the experimental_onStart callback

### Change 69

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText onFinish callbacks that read telemetry metadata from event.metadata
- **Why** The onFinish event of generateText no longer carries the metadata from the telemetry settings
- **Fix** Keep the metadata in an application variable and read that variable inside the onFinish callback

### Change 70

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageChunk converting failed tool executions without redactToolErrors
- **Why** toUIMessageChunk includes the original tool execution error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps tool execution error text out of the chunk from toUIMessageChunk

### Change 71

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageChunk converting invalid tool calls without redactToolErrors
- **Why** toUIMessageChunk includes the original invalid tool call error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps invalid tool call error text out of the chunk from toUIMessageChunk

### Change 72

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageStream calls without onError on streams where the model can produce an invalid tool call
- **Why** toUIMessageStream now puts the original invalid tool call error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps invalid tool call error text masked

### Change 73

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageStream calls without onError on streams where a tool can fail
- **Why** toUIMessageStream now puts the original tool execution error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps tool execution error text masked

### Change 74

`tool` applies to `>=7.0.83 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that passes saved messages to validateUIMessages and matches the static part type of a tool missing from the current tools
- **Why** validateUIMessages returns a saved finished call to an unavailable tool as a dynamic tool part, so a match on its static part type fails
- **Fix** The caller can check for the dynamic tool part type and read toolName to recognize a saved call to an unavailable tool

### Change 75

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A tool with an async onInputStart callback that updates state read by onChunk in streamText
- **Why** The onChunk callback in streamText reads the shared state before the async onInputStart callback has updated it
- **Fix** The onChunk callback can await a promise that onInputStart resolves after it updates the shared state

### Change 76

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Model middleware that expects inline file data in a tool result to be a plain string
- **Why** Inline file data in a tool result reaches model middleware as an object instead of a plain string.
- **Fix** Model middleware can take the encoded string from the nested data property of the file part in the tool result.

### Change 77

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Model middleware or custom providers that check the part type of file content in a tool result
- **Why** The file content in the tool result reaches the middleware with a different part type.
- **Fix** Match the file part type that top-level message file parts use when reading tool result content.

### Change 78

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tool callbacks in generateText calls that depend on a shared experimental_context value
- **Why** The shared experimental_context value is absent from the options of a generateText tool callback
- **Fix** The value belongs in toolsContext under the tool name, with a contextSchema on the tool and the context property in its callback

### Change 79

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tools with a contextSchema whose toolsContext entry has a field of the wrong type
- **Why** The tool callback is no longer reached when its toolsContext entry fails contextSchema validation
- **Fix** The toolsContext entry for the tool needs to match the contextSchema declared on that tool

### Change 80

`validateUIMessages` applies to `>=7.0.174 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that edits nested providerMetadata values on messages returned by validateUIMessages and later reads the input messages
- **Why** Editing a nested providerMetadata value on the validated message changes the same object in the input messages
- **Fix** Make a deep copy of the messages returned by validateUIMessages before editing nested providerMetadata values
