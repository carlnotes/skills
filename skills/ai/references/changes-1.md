# ai changes

### Change 1

`CallSettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads timeout from a value typed as CallSettings
- **Why** The CallSettings type no longer declares the timeout property
- **Fix** Declare timeout in the application's own type alongside CallSettings where the code still reads it

### Change 2

`CallSettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that reads the timeout property from a value typed as CallSettings
- **Why** Reading timeout from a CallSettings value is a type error because the property was removed from the type
- **Fix** Declare timeout in your own settings type alongside CallSettings where your code reads it

### Change 3

`CommonJS` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that depends on a CommonJS build of ai.
- **Why** The package entry point for ai now resolves to an ES module.
- **Fix** Use the ES module build of ai.

### Change 4

`FinishReason` applies to `>=7.0.149 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Object maps typed as a Record keyed by FinishReason that list every finish reason by hand
- **Why** The Record keyed by FinishReason fails type checking because its interrupted property is missing
- **Fix** Add an interrupted entry to the Record keyed by FinishReason

### Change 5

`FinishReason` applies to `>=7.0.149 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A switch over FinishReason whose default branch passes the remaining value to an assertNever function
- **Why** The assertNever call in the default branch fails type checking on the interrupted member of FinishReason
- **Fix** The switch over FinishReason needs an interrupted case ahead of its default branch

### Change 6

`ModelCallStreamPart` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of ModelCallStreamPart from ai
- **Why** The ModelCallStreamPart type import no longer resolves to an exported member of ai
- **Fix** Import LanguageModelStreamPart from ai and use it in the type annotation

### Change 7

`OutputInterface` applies to `>=7.0.0 <7.0.66`. Checked through `7.0.65`. Guide 1.

- Look for Type imports of OutputInterface from the ai package
- **Why** The ai package no longer exports the OutputInterface type, so the import fails to compile
- **Fix** Remove the OutputInterface import and infer the type from the value that Output.text returns

### Change 8

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type import no longer compiles because ai does not export that name
- **Fix** Telemetry is the new name of the exported type for custom telemetry objects

### Change 9

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type import no longer compiles
- **Fix** The type import uses the new name Telemetry

### Change 10

`TelemetrySettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetrySettings from the ai package
- **Why** The ai package no longer exports a type named TelemetrySettings
- **Fix** Import the TelemetryOptions type in place of TelemetrySettings

### Change 11

`TelemetrySettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetrySettings from the ai package
- **Why** The ai package no longer exports a type named TelemetrySettings
- **Fix** The type import and its annotations need the new name TelemetryOptions

### Change 12

`ToolCallOptions` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of ToolCallOptions from the ai package
- **Why** The ai package no longer exports the ToolCallOptions type
- **Fix** Change the imported type name from ToolCallOptions to ToolExecutionOptions

### Change 13

`ToolLoopAgent` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for ToolLoopAgent calls whose messages contain a system role entry
- **Why** ToolLoopAgent rejects a system role entry in messages when allowSystemInMessages is unset
- **Fix** Set allowSystemInMessages to true on ToolLoopAgent for trusted system messages

### Change 14

`ToolResultOutput` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Tool results typed as ToolResultOutput that still include the deprecated media type part
- **Why** A ToolResultOutput value holding the deprecated media type part fails type checking
- **Fix** The caller can replace the deprecated media type part in ToolResultOutput with a file data part

### Change 15

`contextSchema` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Tools with a needsApproval callback whose toolsContext entry does not match their contextSchema
- **Why** The needsApproval callback is no longer reached when the toolsContext entry fails contextSchema validation
- **Fix** The toolsContext entry for the tool needs to match its contextSchema before the approval callback is reached

### Change 16

`data` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Middleware that reads the data property of a file part as a plain string
- **Why** The data property of a file part reaching middleware is no longer a plain string
- **Fix** Middleware reads the type tag on the data property of the file part

### Change 17

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that set the experimental_activeTools option
- **Why** The generateText options type no longer accepts experimental_activeTools
- **Fix** The generateText call needs activeTools as the option name

### Change 18

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls that set experimental_activeTools
- **Why** streamText passes a tool left out of experimental_activeTools to the model
- **Fix** The activeTools option limits which tools streamText passes to the model

### Change 19

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for experimental_activeTools passed to generateText with a list that leaves out a configured tool
- **Why** generateText passes a tool left out of experimental_activeTools to the model
- **Fix** Rename the experimental_activeTools option to activeTools in the generateText call

### Change 20

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls that set the experimental_activeTools option
- **Why** The streamText options type no longer accepts experimental_activeTools
- **Fix** The streamText call can name this option activeTools

### Change 21

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for experimental_activeTools passed to generateText to limit the tools offered to the model
- **Why** generateText ignores experimental_activeTools and passes the full tool set to the model
- **Fix** Rename the experimental_activeTools option to activeTools in the generateText call

### Change 22

`experimental_context` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Tool callbacks that access experimental_context on their options parameter
- **Why** The options parameter of a tool callback no longer has an experimental_context property
- **Fix** The property on the tool callback options parameter is now named context

### Change 23

`experimental_generateImage` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Uses of experimental_generateImage.
- **Why** experimental_generateImage was removed.
- **Fix** generateImage in ai

### Change 24

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that pass the experimental_output option
- **Why** generateText ignores the experimental_output option and returns output as a plain string
- **Fix** Rename the experimental_output option to output in the generateText call

### Change 25

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Reads of experimental_output on a generateText result
- **Why** Reading experimental_output on a generateText result gives undefined
- **Fix** Read the output property on the generateText result

### Change 26

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that pass the experimental_output option
- **Why** generateText ignores the experimental_output option and returns the output as a plain string
- **Fix** Pass the output specification to generateText through the output option

### Change 27

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Reads of experimental_output on the result of generateText
- **Why** The experimental_output property on the generateText result is undefined
- **Fix** Read the output property on the generateText result

### Change 28

`experimental_prepareStep` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls that pass the experimental_prepareStep option
- **Why** generateText no longer calls the callback passed as experimental_prepareStep
- **Fix** Rename the experimental_prepareStep option to prepareStep in generateText calls

### Change 29

`experimental_prepareStep` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls in TypeScript that include the experimental_prepareStep option
- **Why** The generateText options type no longer accepts the experimental_prepareStep property
- **Fix** Rename the experimental_prepareStep option to prepareStep in the generateText call

### Change 30

`generateObject` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateObject calls that rely on a rejection for malformed messages from untyped sources
- **Why** generateObject now calls the model with a message whose text part is not a string
- **Fix** Messages from untyped sources need a check with modelMessageSchema before they reach generateObject

### Change 31

`generateText` applies to `>=7.0.155 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for generateText calls whose temperature call setting comes from untyped input as a string
- **Why** generateText passes a string temperature call setting through to the model
- **Fix** Convert the temperature call setting to a number before it reaches generateText

### Change 32

`generateText` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Model middleware used with generateText that reads file part data directly as a string
- **Why** The file part data property seen by middleware is no longer the bare string passed to generateText
- **Fix** Check the type tag on the file part data property and read the content from its nested data property
