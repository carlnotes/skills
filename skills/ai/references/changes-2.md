# ai changes

### Change 33

`prepareToolsAndToolChoice` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Uses of prepareToolsAndToolChoice.
- **Why** prepareToolsAndToolChoice was removed.
- **Fix** prepareTools and prepareToolChoice

### Change 34

`runtimeContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that pass experimental_context and read it inside prepareStep
- **Why** prepareStep no longer receives the shared value under experimental_context
- **Fix** Pass the shared value as runtimeContext and read runtimeContext inside prepareStep

### Change 35

`smoothStream` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for smoothStream calls whose chunking option comes from untyped input
- **Why** smoothStream accepts an unsupported chunking string at creation
- **Fix** Check that an untyped chunking string is a supported value before it reaches smoothStream

### Change 36

`streamObject` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamObject calls that rely on a rejection for malformed messages from untyped sources
- **Why** streamObject now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach streamObject

### Change 37

`streamText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls that rely on a rejection for malformed messages from untyped sources
- **Why** streamText now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach streamText

### Change 38

`streamText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls whose messages contain a system role entry
- **Why** streamText does not reach the model for messages with a system role entry when allowSystemInMessages is unset
- **Fix** Set allowSystemInMessages to true on streamText for trusted system messages

### Change 39

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for toUIMessageChunk converting failed tool executions without redactToolErrors
- **Why** toUIMessageChunk includes the original tool execution error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps tool execution error text out of the chunk from toUIMessageChunk

### Change 40

`toUIMessageChunk` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for toUIMessageChunk converting invalid tool calls without redactToolErrors
- **Why** toUIMessageChunk includes the original invalid tool call error text in errorText by default
- **Fix** The redactToolErrors option set to true keeps invalid tool call error text out of the chunk from toUIMessageChunk

### Change 41

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for toUIMessageStream calls without onError on streams where the model can produce an invalid tool call
- **Why** toUIMessageStream now puts the original invalid tool call error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps invalid tool call error text masked

### Change 42

`toUIMessageStream` applies to `>=7.0.171 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for toUIMessageStream calls without onError on streams where a tool can fail
- **Why** toUIMessageStream now puts the original tool execution error text in the UI message chunk
- **Fix** The redactToolErrors: true option on toUIMessageStream keeps tool execution error text masked

### Change 43

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Tool callbacks in generateText calls that depend on a shared experimental_context value
- **Why** The shared experimental_context value is absent from the options of a generateText tool callback
- **Fix** The value belongs in toolsContext under the tool name, with a contextSchema on the tool and the context property in its callback

### Change 44

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Tools with a contextSchema whose toolsContext entry has a field of the wrong type
- **Why** The tool callback is no longer reached when its toolsContext entry fails contextSchema validation
- **Fix** The toolsContext entry for the tool needs to match the contextSchema declared on that tool
