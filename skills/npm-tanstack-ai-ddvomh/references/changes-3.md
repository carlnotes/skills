# @tanstack/ai changes

### Change 65

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Reads of toolName on TOOL_CALL_START chunks
- **Why** The type of a TOOL_CALL_START chunk no longer declares the toolName property.
- **Fix** Read toolCallName from the chunk.

### Change 66

`toolName` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Code that reads toolName from a ToolCallStartEvent
- **Why** The toolName property no longer exists on the ToolCallStartEvent type
- **Fix** Read toolCallName from the ToolCallStartEvent

### Change 67

`unitsBilled` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 6.

- Look for Code that reads unitsBilled from a TokenUsage value
- **Why** The unitsBilled property no longer exists on the TokenUsage type
- **Fix** Read the quantity from billed on TokenUsage and check its unit

### Change 68

`unitsBilled` applies to `>=1.0.0 <2.0.0`. Checked through `1.17.0`. Guide 4.

- Look for Code that reads unitsBilled from a TokenUsage value
- **Why** TokenUsage no longer declares unitsBilled, so reading it fails type checking
- **Fix** Read the quantity from billed on TokenUsage, which also holds its unit
