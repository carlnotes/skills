# ai changes

### Change 97

`toolsContext` applies to `>=7.0.0 <8.0.0`. Checked through `7.1.23`. Guide 2.

- Look for Tools with a contextSchema whose toolsContext entry has a field of the wrong type
- **Why** The tool callback is no longer reached when its toolsContext entry fails contextSchema validation
- **Fix** The toolsContext entry for the tool needs to match the contextSchema declared on that tool

### Change 98

`validateUIMessages` applies to `>=7.0.174 <8.0.0`. Checked through `7.1.23`. Guide 1.

- Look for Code that edits nested providerMetadata values on messages returned by validateUIMessages and later reads the input messages
- **Why** Editing a nested providerMetadata value on the validated message changes the same object in the input messages
- **Fix** Make a deep copy of the messages returned by validateUIMessages before editing nested providerMetadata values
