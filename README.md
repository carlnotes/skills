# CarlNotes Skills

<img src="assets/carl-hero.png" alt="Carl writes in a notebook beside a laptop and a mug of coffee" width="200" align="left" />

**Models know the past. A Skill teaches them what changed.**

A Skill is a tested list of what changed in one package, written for a model to read. Your coding agent uses it to write and review code for the version you have installed.

[CarlNotes](https://carlnotes.com) keeps the Skills up to date and uses them when it inspects your code. Read how in [How CarlNotes inspects your code](https://carlnotes.com/topics/8c5f5fb7-8ec2-47a5-bd1c-2bae6dfcfa55/carlnotes-documentation/posts/de23b076-ced0-41c0-a5b6-da84bf3f9b31/how-carlnotes-inspects-your-code).

<br clear="left" />

## Install a Skill

```
bunx --bun skills add carlnotes/skills --skill hono
```

Replace `hono` with a folder name from `skills/`. The command comes from the [skills CLI](https://github.com/vercel-labs/skills#readme).

## What a Skill holds

Each folder in `skills/` is one Skill for one package. Each entry names:

- the function or option that changed
- the versions where the change holds
- the code to look for
- the reason and the fix
- the official source

The top of each Skill links its Topic on CarlNotes and the official guide. It also shows how many of the listed changes the Skill covers. That count includes changes that no check can test and leaves out claims that a check disproved. The list can miss changes.

## How an entry is tested

Every entry ships with a check. Most checks hold two small programs. One uses the old pattern and one applies the fix. The verifier runs both on the exact published releases. The first must change its result at the version the entry names. The second must work. Each run gets a new container with no network. An entry that fails is not published.

The details are in [docs/verification.md](docs/verification.md).

## Folder names

- npm packages keep their name: `hono`, `zod`.
- Other registries start with the language: `python-django`, `rust-axum`.
- Swift, C and C++ names hold the GitHub owner and repository: `swift-vapor-vapor`, `cpp-nlohmann-json`.
- If you are unsure, use the folder name shown on the Skill's Topic.

## Correct an entry

Open an issue with the package name, the version and a link to an official source. Don't edit a Skill folder by hand. CarlNotes rebuilds each folder from its records, so a direct edit disappears.

## CarlNotes

CarlNotes is open source. The app, its tests and its Inspection badges are in [carlnotes/carlnotes](https://github.com/carlnotes/carlnotes).

The Skills are MIT licensed. See [LICENSE](LICENSE).
