# ai changes

### Change 65

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageStream calls without onError on streams where the model can produce an invalid tool call
- **Why** toUIMessageStream now puts the original invalid tool call error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps invalid tool call error text masked

### Change 66

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for toUIMessageStream calls without onError on streams where a tool can fail
- **Why** toUIMessageStream now puts the original tool execution error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps tool execution error text masked

### Change 67

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText callbacks that use state set by a tool while the model is still streaming text
- **Why** The tool has not executed when onChunk receives text that follows the tool call in the same model call.
- **Fix** Read state set by the tool when onChunk receives the tool result.

### Change 68

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A tool with an async onInputStart callback that updates state read by onChunk in streamText
- **Why** The onChunk callback in streamText reads the shared state before the async onInputStart callback has updated it
- **Fix** The onChunk callback can await a promise that onInputStart resolves after it updates the shared state

### Change 69

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Model middleware that expects inline file data in a tool result to be a plain string
- **Why** Inline file data in a tool result reaches model middleware as an object instead of a plain string.
- **Fix** Model middleware can take the encoded string from the nested data property of the file part in the tool result.

### Change 70

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Model middleware or custom providers that check the part type of file content in a tool result
- **Why** The file content in the tool result reaches the middleware with a different part type.
- **Fix** Match the file part type that top-level message file parts use when reading tool result content.

### Change 71

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tool callbacks in generateText calls that depend on a shared experimental_context value
- **Why** The shared experimental_context value is absent from the options of a generateText tool callback
- **Fix** The value belongs in toolsContext under the tool name, with a contextSchema on the tool and the context property in its callback

### Change 72

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tools with a contextSchema whose toolsContext entry has a field of the wrong type
- **Why** The tool callback is no longer reached when its toolsContext entry fails contextSchema validation
- **Fix** The toolsContext entry for the tool needs to match the contextSchema declared on that tool
