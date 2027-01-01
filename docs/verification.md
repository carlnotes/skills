# How CarlNotes Skills are verified

## How a proposal is checked

CarlNotes proposes one package per pull request. The **Verify package skills** job reads the trusted base branch and treats the proposed entries and checks as data. It rebuilds SKILL.md and every linked detail file from the checked entries, coverage count and Topic ID, compares every byte and installs exact releases with scripts disabled. Examples run separately in disposable offline Docker containers. The parent compares the observed value, exception or compiler diagnostic with the proposed observation. A missing import, removed export or changed Node engine uses a structural check. The verifier can also check a resolved module's format and compile a package import with fixed TypeScript settings. A stored-value check passes a bounded string between fresh containers, then compares the cross-version result with both same-version controls. An unavailable check blocks publication.

Keep verifier updates separate from Skill changes. The same required check tests a maintainer’s own same-repository update against the current tests, the proposed tests and the Hono, Zod and C++ controls. It checks that the entire `skills/` tree is unchanged and rebuilds every published document. Only the default branch verifier can produce a pull request's package proofs.

With Bun 1.4.4 and Docker, run `bun install --frozen-lockfile --ignore-scripts`, `bun test`, `bun honoProofControls.ts` and `bun zodProofControls.ts` from the repository root. The Hono controls include two claims that must fail. The Zod controls check two removed methods and one that still works. If a constructor needs arguments, a missing prototype method needs a matching TypeScript diagnostic. Keep the regression controls out of extraction inputs.

To check a saved set of blind extraction results locally, use `bun evaluateSkillEntries.ts < candidates.jsonl`. Each line supplies `entries` and an explicit `versions` array including the predecessor, first and newest eligible releases. The runner prints each digest and verdict in input order. A failed check includes the bounded observations from each release. Neither install failures nor missing diagnostics count as counterexamples. This command accepts a file of public examples on standard input. It needs no API key or network credentials.

## Check another language

The job starts the toolchain for the changed package. Java and Kotlin share Maven Central. The Kotlin compiler is downloaded only for a Kotlin example. Every tool image uses a digest. Only the trusted branch supplies Docker instructions and the verifier.

During acquisition, Python accepts wheels from PyPI only, compiled ones too, and pip adds the wheels that the dependencies need. Cargo and Go fetch dependencies. The Go image compiles the checked package once, without a network and without running its code, so each check builds only its own file. Composer resolves a lock with scripts and plugins disabled. The verifier permits only immutable archive URLs and removes source fallbacks before installation. NuGet supplies the compiled assemblies of one framework without MSBuild. Maven supplies a JAR and Java annotation processing stays off. Ruby downloads a gem and installs it later without network access.

During verification, each observation gets a new read-only container with no network, no user credentials, limited CPU, memory, scratch space and time. Rust build scripts, procedural macros and Ruby extensions can run only there. An unavailable build is an unverified change. The host compares results across releases.

Use `bun languageProofControls.ts` for the positive and negative controls, and `bun packagePartControls.ts` for parts, peers and Go calls. Run `bun languageIsolationControls.ts` for the local fixture that tries a network connection, searches for a parent-only sentinel and tries writing outside its workspace in install, build and start hooks. The acquisition fixtures also supply local metadata, dependency hooks and a lock with an unsafe source to the same fetch and archive checks. These commands use Docker. Neither command publishes files.

## Check a part of a package or a package with a peer

Code often imports something other than the package's own name. A check can name that part in `packagePart`:

| Registry | The part | Example |
| --- | --- | --- |
| Go | The folder of a package inside the module | `api/prometheus/v1` of `github.com/prometheus/client_golang` |
| Python | A module | `bs4` of `beautifulsoup4` |
| Ruby | A path for `require` | `net/ssh` of `net-ssh` |
| Rust | One feature | `full` of `syn` |
| .NET | An assembly | `nunit.framework` of `NUnit` |
| C and C++ | A header | `fmt/format.h` of `github.com/fmtlib/fmt` |

The part has to exist in every release that the check runs. Every C and C++ check names its header. The verifier refuses a Go folder that is a command, is internal or belongs to another module, and a module or library that comes with the language.

An npm check can name one package in `peerPackage`, such as `postgres` for `drizzle-orm`. The checked release has to declare it in `peerDependencies`, and its version range comes from there. A range that is an address or an alias is refused. The program must still use the checked package.

## Go examples

A Go example is one expression on the checked package. Go's own parser decides what it holds: calls, selectors, literals, operators, an index and composite literals of the package's types. `context.Background()`, `context.TODO()` and the durations of `time` are allowed beside them. `goExamples.json` lists accepted and refused forms, and CarlNotes tests its own parser with the same list.

A call that returns a value and an error is recorded with both, as in `{"error":false,"value":7}` or `{"error":true,"message":"empty text","value":null}`. A value that JSON can't hold, such as a client, is recorded by its type. So is a function, which shows a changed signature. An error message that holds a memory address differs in each run and is refused. A compiler message counts only if it is the only one and concerns the package.

## Verification limits

CI runs at most two proofs concurrently. It shares identical checks for the same package and release list. Each batch uses at most eight release images. The job removes them before starting another batch. All batches share a single deadline with time reserved for reporting and cleanup. An unsupported version, a missing dependency or exhausted resources produce an unrun result. The required check stays red.

The publisher supplies the count and guide URL from its verified sources. The public check reproduces the folder and measures the examples. It cannot establish the completeness or authority of an arbitrary submission by itself. A publication must also match the publisher’s exact expected tree and the protected workflow directory. The publishing App, other bots and forks can propose changes in only one Skill folder per pull request. The verifier reads these files as data while running on the trusted base branch. CarlNotes accepts publication results only for its own App’s branch in this repository.

`skillAdviceChecks.ts` checks each claim against its observation. `validateSkillProgram.ts` limits TypeScript examples before `runSkillCheck.ts` starts the offline check.

## Swift

Enter the GitHub owner and repository. For example, `swift-vapor-vapor` follows `github.com/vapor/vapor`. Hummingbird uses `swift-hummingbird`. The owner is part of the package identity. A second package cannot take an installed name.

The required **Verify package skills** check reads data from one changed folder on a package pull request. A push to main checks the changed folders again and reports every entry. A verifier update rebuilds the installed documents without starting Swift. No workflow runs contributor scripts to check a package.

`fetchSwiftSources.ts` uses Git alone to read literal dependencies and fetch exact commits. For an unlocked dependency it considers compatible versions whose commits predate or coincide with the package commit. A lock must match the exact version and commit. Prerelease dependencies require an explicit prerelease constraint. The offline stage checks the immutable mirrors and compiles a control before measuring a value, an error, a compiler message, a removal or the Swift tools minimum. The official Swift 6.2.3 Linux image is pinned by digest. Each check runs as an unprivileged user with no network, a read-only root, 2 GiB of temporary files, 4 GiB of memory, two CPUs, 384 processes and at most five minutes. Swift checks run one at a time. Up to 32 names from one module share a dependency build. The compiler checks each name separately. Each executable example gets its own fresh container. Unknown graphs, incomplete builds, Apple-only targets and ambiguous diagnostics stay unverified.

Run `bun test` for the offline suite. Run `bun swiftProofControls.ts` with Docker to exercise the hostile package, C target and true and false changes. The test image uses only synthetic inputs.

## C and C++

Enter the GitHub owner and repository, as for Swift. For example, `cpp-openssl` follows `github.com/openssl/openssl` and `cpp-fmt` follows `github.com/fmtlib/fmt`. The language is part of the identity, because one repository can be a Swift package and a C++ library. A release is a tag that holds a version, such as `v3.12.0` or `openssl-4.0.0`. A branch, a bare commit and a date are no releases.

A repository can hold several libraries, each with its own text before the version. The releases are the tags without such a text, such as `v4.0.0` in Lerc, which also has `runtimecore_100.8.0.2738`. The tags of one text count instead if they are more than half of all version tags and hold a newer version than those, such as `n9.1` in FFmpeg.

`fetchCppSources.ts` uses Git alone. It fetches the exact commit of a release, the submodules that a build file names, and the GitHub sources that `FetchContent` and CPM declare with a literal tag or commit. It reads build files as text and runs none of them. A release can hold at most 32 sources and 512 MB.

Everything of a package runs in the official GCC 16.2.0 image for Linux with CMake 4.5.2, both pinned by digest. The container has no network, no secret, a read-only root and the limits of a Swift check. The checker builds each release once and gives every check a fresh copy in a container of its own. It uses the first build file that it finds: `CMakeLists.txt`, the Perl script `Configure`, `configure` or `configure.ac`, then a Makefile. CMake gets every declared source as a folder, so it downloads nothing. Its options for tests, examples, benchmarks and documents are off. A library that only has headers is used without its build files.

An example is one expression that uses the header. It gives a value, the type of an exception, or a compiler message from a closed list. The message counts only if the expression causes it and the program works without the expression. A removed name has to be missing in every header of the release, so a function that moved to another header is not removed. A header can also keep a name where a program doesn't see it: below a condition such as `#ifdef ZSTD_STATIC_LINKING_ONLY`, or inside a macro that drops its text. Such a name stays unverified. A comment doesn't count, and neither does a use after `::`, `.` or `->`. A minimum is the oldest C++ standard that the header compiles with, from C++98 to C++26.

A release that can't be built leaves its entries unverified. The job's summary names the reason: a download, a library or file that the checker doesn't have, a compiler for graphics processors, Windows, Xcode, a limit or a failed build. A name that a program doesn't see is a reason too.

Run `bun cppProofControls.ts` with Docker to build releases from text. One of them tries to reach the network, read a secret and write outside its folder while it is configured, in a step of its build, in a generator and in an example. All twelve tries have to start and fail. The suite also checks five true and four false claims, two names that a program doesn't see, four kinds of library, four builds that can't work and one that never ends. It downloads the tools of the recipe and no package. CI runs it for every verifier update, on x64.
