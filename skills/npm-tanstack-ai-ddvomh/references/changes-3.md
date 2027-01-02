# @tanstack/ai changes

### Change 65

`summarize` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Calls to summarize with options that have no threadId
- **Why** The summarize options type rejects a call that omits threadId.
- **Fix** Include a threadId in the options passed to summarize.

### Change 66

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for chat calls whose options have no threadId
- **Why** The chat options type rejects an options object that has no threadId.
- **Fix** Each chat call needs a threadId in its options.

### Change 67

`threadId` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for chat options built with no threadId
- **Why** The chat options type rejects an object that lacks threadId.
- **Fix** Include a threadId string in the options given to chat.

### Change 68

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 1.

- Look for Reads of toolName on TOOL_CALL_START chunks
- **Why** The toolName property no longer exists on the TOOL_CALL_START chunk type
- **Fix** The tool name is available on the toolCallName property of the chunk

### Change 69

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Reads of toolName on TOOL_CALL_START chunks
- **Why** The toolName field on a TOOL_CALL_START chunk no longer type checks as a string.
- **Fix** Read toolCallName from the chunk.

### Change 70

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads toolName from a ToolCallStartEvent as a string
- **Why** The toolName field is no longer declared as a string on ToolCallStartEvent
- **Fix** Read toolCallName from the ToolCallStartEvent

### Change 71

`unitsBilled` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads unitsBilled from a TokenUsage value
- **Why** The unitsBilled property no longer exists on the TokenUsage type
- **Fix** Read the quantity from billed on TokenUsage and check its unit

### Change 72

`unitsBilled` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 2.

- Look for Code that reads unitsBilled from a TokenUsage value
- **Why** TokenUsage no longer declares unitsBilled, so reading it fails type checking
- **Fix** Read the quantity from billed on TokenUsage, which also holds its unit
