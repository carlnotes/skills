# CarlNotes Skills

[CarlNotes](https://carlnotes.com) follows the topics you choose and turns new research and release notes into findings, podcasts and films.

A Skill Topic follows a package in one registry. npm folder names stay the same. Other names begin with the language, such as `python-django` or `rust-axum`. Use the folder on the Topic for names with punctuation or a Go major suffix. Each folder in `skills/` holds one agent skill with the version range, newest release checked, code to look for, reason, fix and source for each entry.

Each Skill links to its Topic and the official guide, shows how many listed changes have checks and points to the entries for your version. For longer Skills the index links to details in `references/`. The total includes refused and untestable changes. It excludes disproved claims. The list can miss changes.

Choose the folder name listed on the Topic. For Hono, run `bunx --bun skills add carlnotes/skills --skill hono`. See the [skills CLI](https://github.com/vercel-labs/skills#readme).

To correct an entry, open an issue with the package name, version and an official source link. CarlNotes replaces each package folder from its records. A direct edit would disappear.

## How a proposal is checked

CarlNotes proposes one package per pull request. The **Verify package skills** job reads the trusted base branch and treats the proposed entries and checks as data. It rebuilds SKILL.md and every linked detail file from the checked entries, coverage count and Topic ID, compares every byte and installs exact releases with scripts disabled. Examples run separately in disposable offline Docker containers. The parent compares the observed value, exception or compiler diagnostic with the proposed observation. A missing import, removed export or changed Node engine uses a structural check. The verifier can also check a resolved module's format and compile a package import with fixed TypeScript settings. A stored-value check passes a bounded string between fresh containers, then compares the cross-version result with both same-version controls. An unavailable check blocks publication.

Keep verifier updates separate from Skill changes. The same required check tests a maintainer’s own same-repository update against the current tests, the proposed tests and the Hono and Zod controls. It checks that the entire `skills/` tree is unchanged and rebuilds every published document. Only the default branch verifier can produce a pull request's package proofs.

With Bun 1.4.4 and Docker, run `bun install --frozen-lockfile --ignore-scripts`, `bun test`, `bun honoProofControls.ts` and `bun zodProofControls.ts` from this folder. The Hono controls include two claims that must fail. The Zod controls check two removed methods and one that still works. If a constructor needs arguments, a missing prototype method needs a matching TypeScript diagnostic. Keep the regression controls out of extraction inputs.

To check a saved set of blind extraction results locally, use `bun evaluateSkillEntries.ts < candidates.jsonl`. Each line supplies `entries` and an explicit `versions` array including the predecessor, first and newest eligible releases. The runner prints each digest and verdict in input order. A failed check includes the bounded observations from each release. Neither install failures nor missing diagnostics count as counterexamples. This command accepts a file of public examples on standard input. It needs no API key or network credentials.

## Check another language

The job starts the toolchain for the changed package. Java and Kotlin share Maven Central. The Kotlin compiler is downloaded only for a Kotlin example. Every tool image uses a digest. Only the trusted branch supplies Docker instructions and the verifier.

During acquisition, Python accepts wheels only. Cargo and Go fetch dependencies. Composer resolves a lock with scripts and plugins disabled. The verifier permits only immutable archive URLs and removes source fallbacks before installation. NuGet supplies compiled assemblies without MSBuild. Maven supplies a JAR and Java annotation processing stays off. Ruby downloads a gem and installs it later without network access.

During verification, each observation gets a new read-only container with no network, no user credentials, limited CPU, memory, scratch space and time. Rust build scripts, procedural macros and Ruby extensions can run only there. An unavailable build is an unverified change. The host compares results across releases.

Use `bun languageProofControls.ts` for the positive and negative controls. Run `bun languageIsolationControls.ts` for the local fixture that tries a network connection, searches for a parent-only sentinel and tries writing outside its workspace in install, build and start hooks. The acquisition fixtures also supply local metadata, dependency hooks and a lock with an unsafe source to the same fetch and archive checks. These commands use Docker. Neither command publishes files.

## Verification limits

CI runs at most two proofs concurrently. It shares identical checks for the same package and release list. Each batch uses at most eight release images. The job removes them before starting another batch. All batches share a single deadline with time reserved for reporting and cleanup. An unsupported version, a missing dependency or exhausted resources produce an unrun result. The required check stays red.

The publisher supplies the count and guide URL from its verified sources. The public check reproduces the folder and measures the examples. It cannot establish the completeness or authority of an arbitrary submission by itself. A publication must also match the publisher’s exact expected tree and the protected workflow directory. The publishing App, other bots and forks can propose changes in only one Skill folder per pull request. The verifier reads these files as data while running on the trusted base branch. CarlNotes accepts publication results only for its own App’s branch in this repository.

`skillAdviceChecks.ts` checks each claim against its observation. `validateSkillProgram.ts` limits TypeScript examples before `runSkillCheck.ts` starts the offline check.

## Swift

Enter the GitHub owner and repository. For example, `swift-vapor-vapor` follows `github.com/vapor/vapor`. Hummingbird uses `swift-hummingbird`. The owner is part of the package identity. A second package cannot take an installed name.

The required **Verify package skills** check reads data from one changed folder on a package pull request. A push to main checks the changed folders again and reports every entry. A verifier update rebuilds the installed documents without starting Swift. No workflow runs contributor scripts to check a package.

`fetchSwiftSources.ts` uses Git alone to read literal dependencies and fetch exact commits. For an unlocked dependency it considers compatible versions whose commits predate or coincide with the package commit. A lock must match the exact version and commit. Prerelease dependencies require an explicit prerelease constraint. The offline stage checks the immutable mirrors and compiles a control before measuring a value, an error, a compiler message, a removal or the Swift tools minimum. The official Swift 6.2.3 Linux image is pinned by digest. Each check runs as an unprivileged user with no network, a read-only root, 2 GiB of temporary files, 4 GiB of memory, two CPUs, 384 processes and at most five minutes. Swift checks run one at a time. Up to 32 names from one module share a dependency build. The compiler checks each name separately. Each executable example gets its own fresh container. Unknown graphs, incomplete builds, Apple-only targets and ambiguous diagnostics stay unverified.

Run `bun test` for the offline suite. Run `bun swiftProofControls.ts` with Docker to exercise the hostile package, C target and true and false changes. The test image uses only synthetic inputs.
