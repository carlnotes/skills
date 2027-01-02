# ai changes

### Change 1

`CallSettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Code that reads timeout from a value typed as CallSettings
- **Why** The CallSettings type no longer declares the timeout property
- **Fix** Declare timeout in the application's own type alongside CallSettings where the code still reads it

### Change 2

`CallSettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Code that reads the timeout property from a value typed as CallSettings
- **Why** Reading timeout from a CallSettings value is a type error because the property was removed from the type
- **Fix** Declare timeout in your own settings type alongside CallSettings where your code reads it

### Change 3

`CommonJS` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Code that depends on a CommonJS build of ai.
- **Why** The package entry point for ai now resolves to an ES module.
- **Fix** Use the ES module build of ai.

### Change 4

`Experimental_SandboxSession` applies to `>=7.0.158 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Custom sandbox session objects typed as Experimental_SandboxSession that lack stat, listDirectory and deleteFile
- **Why** A custom session object without stat, listDirectory and deleteFile is not assignable to Experimental_SandboxSession
- **Fix** The custom session object needs its own stat, listDirectory and deleteFile methods matching Experimental_SandboxSession

### Change 5

`FinishReason` applies to `>=7.0.149 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A Record keyed by FinishReason that is filled from a map of only the earlier finish reasons
- **Why** The assignment fails type checking because the interrupted key required by FinishReason is missing
- **Fix** Add an interrupted entry to the map assigned to the Record keyed by FinishReason

### Change 6

`FinishReason` applies to `>=7.0.149 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A FinishReason value assigned to a hand-written union type that lists only the earlier finish reasons
- **Why** The assignment fails type checking because FinishReason now includes interrupted and the hand-written union does not
- **Fix** Add interrupted to the hand-written union that receives the FinishReason value

### Change 7

`FinishReason` applies to `>=7.0.149 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for A switch over FinishReason whose default branch passes the remaining value to an assertNever function
- **Why** The assertNever call in the default branch fails type checking on the interrupted member of FinishReason
- **Fix** The switch over FinishReason needs an interrupted case ahead of its default branch

### Change 8

`OutputInterface` applies to `>=7.0.0 <7.0.66`. Checked through `7.0.65`. Guide 2.

- Look for Type imports of OutputInterface from the ai package
- **Why** The ai package no longer exports the OutputInterface type, so the import fails to compile
- **Fix** Remove the OutputInterface import and infer the type from the value that Output.text returns

### Change 9

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type is no longer exported from ai
- **Fix** The type import and its annotations use the name Telemetry

### Change 10

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type import no longer compiles because ai does not export that name
- **Fix** Telemetry is the new name of the exported type for custom telemetry objects

### Change 11

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type is no longer exported from ai under that name.
- **Fix** Import the Telemetry type from ai and use it in the annotations that named TelemetryIntegration.

### Change 12

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type import no longer compiles
- **Fix** The type import uses the new name Telemetry

### Change 13

`TelemetrySettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Type imports of TelemetrySettings from the ai package
- **Why** The ai package no longer exports a type named TelemetrySettings
- **Fix** Import the TelemetryOptions type in place of TelemetrySettings

### Change 14

`TelemetrySettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Type imports of TelemetrySettings from the ai package
- **Why** The ai package no longer exports a type named TelemetrySettings
- **Fix** The type import and its annotations need the new name TelemetryOptions

### Change 15

`ToolCallOptions` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of ToolCallOptions from ai
- **Why** The ai package no longer exports the ToolCallOptions type
- **Fix** Import the ToolExecutionOptions type from ai in place of ToolCallOptions

### Change 16

`ToolExecutionOptions` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type annotations that use ToolExecutionOptions without a context type argument
- **Why** A bare ToolExecutionOptions annotation fails to compile because the type is now generic over the context
- **Fix** Supply the context type as the type argument of ToolExecutionOptions

### Change 17

`ToolResultOutput` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tool results typed as ToolResultOutput that still include the deprecated media type part
- **Why** A ToolResultOutput value holding the deprecated media type part fails type checking
- **Fix** The caller can replace the deprecated media type part in ToolResultOutput with a file data part

### Change 18

`byteLength` applies to `>=7.0.163 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Telemetry code that assigns TranscriptionEndEvent audio.byteLength to a number
- **Why** The type of audio.byteLength now includes undefined
- **Fix** Handle a missing audio.byteLength before using it as a number

### Change 19

`contextSchema` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tools with a needsApproval callback whose toolsContext entry does not match their contextSchema
- **Why** The needsApproval callback is no longer reached when the toolsContext entry fails contextSchema validation
- **Fix** The toolsContext entry for the tool needs to match its contextSchema before the approval callback is reached

### Change 20

`custom` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that assigns the type of a ContentPart to a closed list of content types without custom
- **Why** The type of a ContentPart no longer fits a closed list that leaves out custom
- **Fix** Add custom and the other current content types to the list that the code accepts

### Change 21

`data` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Middleware that reads the data property of a file part as a plain string
- **Why** The data property of a file part reaching middleware is no longer a plain string
- **Fix** Middleware reads the type tag on the data property of the file part

### Change 22

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that set the experimental_activeTools option
- **Why** The generateText options type no longer accepts experimental_activeTools
- **Fix** The generateText call needs activeTools as the option name

### Change 23

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamText calls that set experimental_activeTools
- **Why** streamText passes a tool left out of experimental_activeTools to the model
- **Fix** The activeTools option limits which tools streamText passes to the model

### Change 24

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for experimental_activeTools passed to generateText with a list that leaves out a configured tool
- **Why** generateText passes a tool left out of experimental_activeTools to the model
- **Fix** Rename the experimental_activeTools option to activeTools in the generateText call

### Change 25

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamText calls that set the experimental_activeTools option
- **Why** The streamText options type no longer accepts experimental_activeTools
- **Fix** The streamText call can name this option activeTools

### Change 26

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for experimental_activeTools passed to generateText to limit the tools offered to the model
- **Why** generateText ignores experimental_activeTools and passes the full tool set to the model
- **Fix** Rename the experimental_activeTools option to activeTools in the generateText call

### Change 27

`experimental_context` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tool callbacks that access experimental_context on their options parameter
- **Why** The options parameter of a tool callback no longer has an experimental_context property
- **Fix** The property on the tool callback options parameter is now named context

### Change 28

`experimental_generateImage` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Uses of experimental_generateImage.
- **Why** experimental_generateImage was removed.
- **Fix** generateImage in ai

### Change 29

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that pass the experimental_output option
- **Why** generateText ignores the experimental_output option and returns output as a plain string
- **Fix** Rename the experimental_output option to output in the generateText call

### Change 30

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Reads of experimental_output on a generateText result
- **Why** Reading experimental_output on a generateText result gives undefined
- **Fix** Read the output property on the generateText result

### Change 31

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls that pass the experimental_output option
- **Why** The output of streamText resolves to a plain string when the specification is passed as experimental_output
- **Fix** Pass the same output specification to streamText through the output option

### Change 32

`experimental_output` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for streamText calls that pass an output specification in the experimental_output option
- **Why** streamText ignores experimental_output and its output promise resolves to a plain string
- **Fix** Pass the output specification to streamText in the output option
