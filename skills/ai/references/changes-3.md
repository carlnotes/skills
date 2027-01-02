# ai changes

### Change 65

`tool` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A tool with an async onInputStart callback that updates state read by onChunk in streamText
- **Why** The onChunk callback in streamText reads the shared state before the async onInputStart callback has updated it
- **Fix** The onChunk callback can await a promise that onInputStart resolves after it updates the shared state

### Change 66

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tool callbacks in generateText calls that depend on a shared experimental_context value
- **Why** The shared experimental_context value is absent from the options of a generateText tool callback
- **Fix** The value belongs in toolsContext under the tool name, with a contextSchema on the tool and the context property in its callback

### Change 67

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tools with a contextSchema whose toolsContext entry has a field of the wrong type
- **Why** The tool callback is no longer reached when its toolsContext entry fails contextSchema validation
- **Fix** The toolsContext entry for the tool needs to match the contextSchema declared on that tool
