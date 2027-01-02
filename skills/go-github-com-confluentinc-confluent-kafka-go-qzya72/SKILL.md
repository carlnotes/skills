---
name: go-github-com-confluentinc-confluent-kafka-go-qzya72
description: Lists tested changes in the go package github.com/confluentinc/confluent-kafka-go/v2, versions v2.0.2 to v2.16.1, with fixes. Use when writing, reviewing or upgrading code that imports github.com/confluentinc/confluent-kafka-go/v2.
---

# github.com/confluentinc/confluent-kafka-go/v2

Tested and kept up to date by [CarlNotes](https://carlnotes.com/topics/c0ac00bb-f88e-4247-968a-3bdc21d32f69)

1. Find the installed version in the project’s lockfile.
2. Use only entries whose range contains that version.
3. For an upgrade, use the target version instead.

Covers 5 of 65 listed changes. See the [official guide](https://github.com/confluentinc/confluent-kafka-go/blob/3bead54cc43d5440eb6dee6bde9629f67d244f57/CHANGELOG.md) (Guide 1) for details.

## Changes

- [`minimum`](#change-1) · The minimum runtime version is 1.26.0. · `>=v2.16.0 <v2.16.1`
- [`minimum`](#change-2) · The minimum runtime version is 1.14. · `>=v2.0.2 <v2.1.0`
- [`minimum`](#change-3) · The minimum runtime version is 1.25.0. · `>=v2.14.2 <v2.16.0`
- [`schemaregistry.Config`](#change-4) · A Config struct literal that sets SchemaRegistryURL directly fails to compile with an unknown field error · `>=v2.5.0 <v3.0.0`
- [`schemaregistry.Config`](#change-5) · A Config literal that names SchemaRegistryURL fails to compile with an unknown field error · `>=v2.5.0 <v3.0.0`

## Other guides

[Guide 2](https://github.com/confluentinc/confluent-kafka-go/releases/tag/v2.14.2) · [Guide 3](https://github.com/confluentinc/confluent-kafka-go/releases/tag/v2.16.0)

### Change 1

`minimum` applies to `>=v2.16.0 <v2.16.1`. Checked through `v2.16.0`. Guide 3.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.26.0.
- **Fix** Use a runtime that meets the version requirement.

### Change 2

`minimum` applies to `>=v2.0.2 <v2.1.0`. Checked through `v2.0.2`. Guide 1.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.14.
- **Fix** Use a runtime that meets the version requirement.

### Change 3

`minimum` applies to `>=v2.14.2 <v2.16.0`. Checked through `v2.15.1`. Guide 2.

- Look for Projects using an earlier runtime.
- **Why** The minimum runtime version is 1.25.0.
- **Fix** Use a runtime that meets the version requirement.

### Change 4

`schemaregistry.Config` applies to `>=v2.5.0 <v3.0.0`. Checked through `v2.16.1`. Guide 1.

- Look for Config struct literals in the schemaregistry package that set SchemaRegistryURL
- **Why** A Config struct literal that sets SchemaRegistryURL directly fails to compile with an unknown field error
- **Fix** NewConfig takes the registry address as its argument and returns a configuration with SchemaRegistryURL set

### Change 5

`schemaregistry.Config` applies to `>=v2.5.0 <v3.0.0`. Checked through `v2.16.1`. Guide 1.

- Look for schemaregistry.Config composite literals that set SchemaRegistryURL by name
- **Why** A Config literal that names SchemaRegistryURL fails to compile with an unknown field error
- **Fix** Build the configuration with NewConfig, which takes the registry URL and sets SchemaRegistryURL
