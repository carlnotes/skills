# CarlNotes Skills

A Skill Topic follows an npm package. Each folder in `skills/` holds one agent skill with the version range, newest release checked, code to look for, reason, fix and source for each entry.

Choose the folder name listed on the Topic. For example, once Hono is published, run `bunx --bun skills add carlnotes/skills --skill hono`. See the [skills CLI](https://github.com/vercel-labs/skills#readme).

To correct an entry, open an issue with the package name, version and an official source link. CarlNotes replaces each package folder from its records. A direct edit would disappear.

## How a proposal is checked

CarlNotes proposes one package per pull request. The **Verify package skills** job reads the trusted base branch and treats the proposed entries and checks as data. It compares every byte of SKILL.md against the renderer and installs exact releases with scripts disabled. Examples run separately in disposable offline Docker containers. The parent compares the observed value, exception or TypeScript diagnostic with the proposed observation. A missing import, removed export or changed Node engine uses a structural check. An unavailable check blocks publication.

With Bun 1.4.4 and Docker, run `bun install --frozen-lockfile --ignore-scripts`, `bun test` and `bun honoProofControls.ts` from this folder. The Hono controls include two claims that must fail. Keep the regression controls out of extraction inputs.

To check a saved set of blind extraction results locally, use `bun evaluateSkillEntries.ts < candidates.jsonl`. Each line supplies `entries` and an explicit `versions` array including the predecessor, first and newest eligible releases. The runner prints each digest and verdict in input order. A failed check includes the bounded observations from each release. Neither install failures nor missing diagnostics count as counterexamples. This command accepts a file of public examples on standard input. It needs no API key or network credentials.
