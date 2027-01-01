// Read public repositories with Git alone. Nothing is checked out here, so no hook, filter or submodule command of a
// repository can run.
import { toPackageRepository } from "./packageRepository"

// Limit what one proof can hold, in all and for a single file.
export const maxProofBytes = 512 * 1024 * 1024
export const maxFileBytes = 64 * 1024 * 1024

type GitCommand = { args: string[]; folder?: string; input?: Uint8Array; outputLimit?: number }
// Start Git without inherited settings or credentials. Allow https alone and refuse a redirect.
function runGit({ args, folder, input, outputLimit = 8 * 1024 * 1024 }: GitCommand) {
	const result = Bun.spawnSync(
		[
			"git",
			"-c",
			"core.hooksPath=/dev/null",
			"-c",
			"http.followRedirects=false",
			"-c",
			"credential.helper=",
			"-c",
			"fetch.fsckObjects=true",
			...args,
		],
		{
			cwd: folder,
			env: {
				PATH: Bun.env.PATH,
				GIT_CONFIG_GLOBAL: "/dev/null",
				GIT_CONFIG_NOSYSTEM: "1",
				GIT_ALLOW_PROTOCOL: "https",
				GIT_TERMINAL_PROMPT: "0",
			},
			stdin: input,
			timeout: 60000,
			maxBuffer: outputLimit,
			stderr: "ignore",
		},
	)
	if (result.exitCode !== 0) throw Error("Unavailable Git input")
	return result.stdout
}

export function readGit(args: string[], folder?: string) {
	return runGit({ args, folder }).toString()
}

// Refuse a name that isn't canonical before it becomes part of a command.
function toRepositoryUrl(name: string) {
	if (toPackageRepository(name) !== name) throw Error("Invalid public repository")
	return "https://" + name + ".git"
}

// Return one line for each tag, with the commit that it names.
export function readTagLines(name: string) {
	return readGit(["ls-remote", "--tags", toRepositoryUrl(name)])
}

// Name one commit of a repository.
export type PinnedCommit = { name: string; revision: string }
// Fetch a commit into an empty bare repository, and confirm that it is the one that was asked for.
export function fetchCommit({ name, revision }: PinnedCommit, folder: string) {
	readGit(["init", "--bare", "--template=", folder])
	readGit(["fetch", "--depth=1", "--no-tags", "--no-recurse-submodules", toRepositoryUrl(name), revision], folder)
	if (readGit(["rev-parse", "--verify", revision + "^{commit}"], folder).trim() !== revision)
		throw Error("Wrong revision")
	return folder
}

// Name a file, a link or a submodule of a commit. The id of a submodule is the commit that its parent pins.
export type CommitFile = {
	kind: "file" | "link" | "submodule"
	path: string
	id: string
	size: number
	isExecutable: boolean
}
const fileKinds: Record<string, CommitFile["kind"]> = {
	"100644": "file",
	"100755": "file",
	"120000": "link",
	"160000": "submodule",
}
// List what a commit holds. Refuse a path that could leave its folder or name the data of Git.
export function listCommitFiles(revision: string, folder: string): CommitFile[] {
	const lines = readGit(["ls-tree", "-rlz", revision], folder).split("\0").filter(Boolean)
	return lines.map((line) => {
		const [, mode = "", id = "", size = "", path = ""] =
			line.match(/^(\d{6}) (?:blob|commit) ([a-f0-9]{40})\s+(\d+|-)\t(.+)$/) ?? []
		const kind = fileKinds[mode]
		if (!kind || /(?:^|\/)(?:\.\.?|\.git)(?:\/|$)|[\\\x00-\x1f]/i.test(path))
			throw Error("Unsafe package tree at " + line.slice(0, 6))
		return { kind, path, id, size: size === "-" ? 0 : Number(size), isExecutable: mode === "100755" }
	})
}

// Read the bytes of files by their object ids. Git applies no filter of the repository to an object.
export function readCommitFiles(files: CommitFile[], folder: string): Buffer[] {
	const outputLimit = files.reduce((total, { size }) => total + size + 64, 0)
	const input = new TextEncoder().encode(files.map(({ id }) => id + "\n").join(""))
	const output = runGit({ args: ["cat-file", "--batch"], folder, input, outputLimit })
	// Each object follows a line with its id, its kind and its size.
	let start = 0
	return files.map(({ id, size }) => {
		const header = id + " blob " + size + "\n"
		const content = start + header.length
		if (output.subarray(start, content).toString() !== header) throw Error("Unexpected Git object")
		start = content + size + 1
		return output.subarray(content, content + size)
	})
}
