# ai changes

### Change 65

`streamText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamText calls that rely on a rejection for malformed messages from untyped sources
- **Why** streamText now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach streamText

### Change 66

`streamText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamText calls whose messages contain a system role entry
- **Why** streamText does not reach the model for messages with a system role entry when allowSystemInMessages is unset
- **Fix** Set allowSystemInMessages to true on streamText for trusted system messages

### Change 67

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A generateText finish callback that reads the telemetry function identifier from its event
- **Why** The event passed to the finish callback no longer contains the telemetry function identifier
- **Fix** Keep the function identifier in a variable in the calling code and read that variable inside the callback

### Change 68

`telemetry` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText onFinish callbacks that read telemetry metadata from event.metadata
- **Why** The onFinish event of generateText no longer carries the metadata from the telemetry settings
- **Fix** Keep the metadata in an application variable and read that variable inside the onFinish callback

### Change 69

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageChunk converting failed tool executions without redactToolErrors
- **Why** toUIMessageChunk includes the original tool execution error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps tool execution error text out of the chunk from toUIMessageChunk

### Change 70

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageChunk converting invalid tool calls without redactToolErrors
- **Why** toUIMessageChunk includes the original invalid tool call error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps invalid tool call error text out of the chunk from toUIMessageChunk

### Change 71

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageStream calls without onError on streams where the model can produce an invalid tool call
- **Why** toUIMessageStream now puts the original invalid tool call error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps invalid tool call error text masked

### Change 72

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageStream calls without onError on streams where a tool can fail
- **Why** toUIMessageStream now puts the original tool execution error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps tool execution error text masked

### Change 73

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A tool with an async onInputStart callback that updates state read by onChunk in streamText
- **Why** The onChunk callback in streamText reads the shared state before the async onInputStart callback has updated it
- **Fix** The onChunk callback can await a promise that onInputStart resolves after it updates the shared state

### Change 74

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tool callbacks in generateText calls that depend on a shared experimental_context value
- **Why** The shared experimental_context value is absent from the options of a generateText tool callback
- **Fix** The value belongs in toolsContext under the tool name, with a contextSchema on the tool and the context property in its callback

### Change 75

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tools with a contextSchema whose toolsContext entry has a field of the wrong type
- **Why** The tool callback is no longer reached when its toolsContext entry fails contextSchema validation
- **Fix** The toolsContext entry for the tool needs to match the contextSchema declared on that tool
