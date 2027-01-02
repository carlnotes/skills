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

`Experimental_Sandbox` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of Experimental_Sandbox from ai
- **Why** The type import of Experimental_Sandbox no longer resolves to an exported member.
- **Fix** Change the imported type name and its annotations to Experimental_SandboxSession.

### Change 5

`Experimental_SandboxSession` applies to `>=7.0.158 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Custom sandbox objects typed as Experimental_SandboxSession that lack stat, listDirectory and deleteFile
- **Why** An object without stat, listDirectory and deleteFile is not assignable to Experimental_SandboxSession
- **Fix** Implement stat, listDirectory and deleteFile on the custom Experimental_SandboxSession object

### Change 6

`FinishReason` applies to `>=7.0.149 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Objects typed as a Record keyed by FinishReason that list every finish reason by hand
- **Why** The object fails type checking because FinishReason now includes interrupted and the object has no such key
- **Fix** The object needs an interrupted key with a value for responses that end without a completion signal

### Change 7

`FinishReason` applies to `>=7.0.149 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for A FinishReason value assigned to a hand-written union type that lists only the earlier finish reasons
- **Why** The assignment fails type checking because FinishReason now includes interrupted and the hand-written union does not
- **Fix** Add interrupted to the hand-written union that receives the FinishReason value

### Change 8

`FinishReason` applies to `>=7.0.149 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for A switch over FinishReason whose default branch passes the remaining value to an assertNever function
- **Why** The assertNever call in the default branch fails type checking on the interrupted member of FinishReason
- **Fix** The switch over FinishReason needs an interrupted case ahead of its default branch

### Change 9

`ModelCallStreamPart` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of ModelCallStreamPart from ai
- **Why** The ModelCallStreamPart type import no longer compiles because the type was renamed
- **Fix** Import the type under its new name, LanguageModelStreamPart

### Change 10

`OutputInterface` applies to `>=7.0.0 <7.0.66`. Checked through `7.0.65`. Guide 2.

- Look for Type imports of OutputInterface from the ai package
- **Why** The ai package no longer exports the OutputInterface type, so the import fails to compile
- **Fix** Remove the OutputInterface import and infer the type from the value that Output.text returns

### Change 11

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type is no longer exported from ai
- **Fix** The type import and its annotations use the name Telemetry

### Change 12

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type import no longer compiles because ai does not export that name
- **Fix** Telemetry is the new name of the exported type for custom telemetry objects

### Change 13

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type is no longer exported from ai under that name.
- **Fix** Import the Telemetry type from ai and use it in the annotations that named TelemetryIntegration.

### Change 14

`TelemetryIntegration` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Type imports of TelemetryIntegration from ai
- **Why** The TelemetryIntegration type import no longer compiles
- **Fix** The type import uses the new name Telemetry

### Change 15

`TelemetrySettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Type imports of TelemetrySettings from the ai package
- **Why** The ai package no longer exports a type named TelemetrySettings
- **Fix** Import the TelemetryOptions type in place of TelemetrySettings

### Change 16

`TelemetrySettings` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Type imports of TelemetrySettings from the ai package
- **Why** The ai package no longer exports a type named TelemetrySettings
- **Fix** The type import and its annotations need the new name TelemetryOptions

### Change 17

`ToolCallOptions` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of ToolCallOptions from ai used to annotate the options parameter of a tool callback
- **Why** The ai package no longer exports the ToolCallOptions type, so the import fails to compile
- **Fix** Import ToolExecutionOptions from ai in place of ToolCallOptions and supply the context type as its type argument

### Change 18

`ToolCallOptions` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type imports of ToolCallOptions from ai in tool code
- **Why** The ai package no longer exports the ToolCallOptions type
- **Fix** Import ToolExecutionOptions from ai and supply its context type argument

### Change 19

`ToolExecutionOptions` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Type annotations that use ToolExecutionOptions without a context type argument
- **Why** A bare ToolExecutionOptions annotation fails to compile because the type is now generic over the context
- **Fix** Supply the context type as the type argument of ToolExecutionOptions

### Change 20

`ToolResultOutput` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tool results typed as ToolResultOutput that still include the deprecated media type part
- **Why** A ToolResultOutput value holding the deprecated media type part fails type checking
- **Fix** The caller can replace the deprecated media type part in ToolResultOutput with a file data part

### Change 21

`ToolResultOutput` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code or saved messages that build ToolResultOutput with the deprecated media type part
- **Why** Schema validation rejects a ToolResultOutput that holds the removed media type part
- **Fix** ToolResultOutput needs a supported file part in place of the removed media type part

### Change 22

`byteLength` applies to `>=7.0.163 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Telemetry code that assigns TranscriptionEndEvent audio.byteLength to a number
- **Why** The type of audio.byteLength now includes undefined
- **Fix** Handle a missing audio.byteLength before using it as a number

### Change 23

`contextSchema` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tools with a needsApproval callback whose toolsContext entry does not match their contextSchema
- **Why** The needsApproval callback is no longer reached when the toolsContext entry fails contextSchema validation
- **Fix** The toolsContext entry for the tool needs to match its contextSchema before the approval callback is reached

### Change 24

`custom` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that assigns the type of a ContentPart to a closed list of content types without custom
- **Why** The type of a ContentPart no longer fits a closed list that leaves out custom
- **Fix** Add custom and the other current content types to the list that the code accepts

### Change 25

`data` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Middleware that reads the data property of a file part as a plain string
- **Why** The data property of a file part reaching middleware is no longer a plain string
- **Fix** Middleware reads the type tag on the data property of the file part

### Change 26

`data` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Middleware that checks whether the data property of a file part is a URL object
- **Why** The data property of a file part supplied as a URL is no longer itself a URL object in middleware
- **Fix** Check the type tag on data and read the URL from its url property

### Change 27

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for generateText calls that set the experimental_activeTools option
- **Why** The generateText options type no longer accepts experimental_activeTools
- **Fix** The generateText call needs activeTools as the option name

### Change 28

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamText calls that set experimental_activeTools
- **Why** streamText passes a tool left out of experimental_activeTools to the model
- **Fix** The activeTools option limits which tools streamText passes to the model

### Change 29

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for experimental_activeTools passed to generateText with a list that leaves out a configured tool
- **Why** generateText passes a tool left out of experimental_activeTools to the model
- **Fix** Rename the experimental_activeTools option to activeTools in the generateText call

### Change 30

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for streamText calls that set the experimental_activeTools option
- **Why** The streamText options type no longer accepts experimental_activeTools
- **Fix** The streamText call can name this option activeTools

### Change 31

`experimental_activeTools` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for experimental_activeTools passed to generateText to limit the tools offered to the model
- **Why** generateText ignores experimental_activeTools and passes the full tool set to the model
- **Fix** Rename the experimental_activeTools option to activeTools in the generateText call

### Change 32

`experimental_context` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for An onFinish callback of generateText that reads experimental_context from its event
- **Why** The onFinish event no longer has the experimental_context value given to generateText
- **Fix** Read the context in onFinish from the variable that the calling code already holds
