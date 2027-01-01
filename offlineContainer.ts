// Run package code only in a container without a network, without a secret and with a read-only copy.
import { randomUUID } from "node:crypto"

export const verificationDeadline = Date.now() + 30 * 60_000
export const checkPrefix = "package-proof-" + randomUUID()

// Give npm examples a folder that runs nothing, a language its compiler, and Swift and C++ room to build a library.
export type ContainerSize = "small" | "medium" | "large"
const containerSizes = {
	small: {
		work: "/test/examples:rw,noexec,nosuid,nodev,size=1m,uid=65534,gid=65534",
		processes: 64,
		processors: 1,
		fileLimits: [],
		memory: "512m",
		openFiles: "nofile=256:256",
		timeout: 18_000,
	},
	medium: {
		work: "/work:rw,exec,nosuid,nodev,size=384m,uid=65534,gid=65534",
		processes: 96,
		processors: 1,
		fileLimits: [],
		memory: "768m",
		openFiles: "nofile=512:512",
		timeout: 50_000,
	},
	large: {
		work: "/work:rw,exec,nosuid,nodev,size=2048m,uid=65534,gid=65534",
		processes: 384,
		processors: 2,
		fileLimits: ["--ulimit", "fsize=536870912:536870912"],
		memory: "4g",
		openFiles: "nofile=512:512",
		timeout: 300_000,
	},
}
export function offlineOptions(size: ContainerSize) {
	const { work, processes, processors, fileLimits, memory, openFiles } = containerSizes[size]
	return [
		"--rm",
		"-i",
		"--network=none",
		"--read-only",
		"--tmpfs",
		work,
		"--user=65534:65534",
		"--pids-limit=" + processes,
		"--cpus=" + processors,
		...fileLimits,
		"--memory=" + memory,
		"--memory-swap=" + memory,
		"--cap-drop=ALL",
		"--security-opt=no-new-privileges",
		"--ulimit",
		openFiles,
		"--log-driver=none",
	]
}

type OfflineRun = { image: string; input: BlobPart[]; size: ContainerSize; outputLimit: number }
// Use an empty read-only container for every observation. Return what it prints.
export async function runOffline({ image, input, size, outputLimit }: OfflineRun): Promise<Buffer<ArrayBuffer>> {
	if (Date.now() > verificationDeadline) throw Error("Proof deadline reached")
	const id = checkPrefix + "-" + randomUUID()
	const job = Bun.spawn(["docker", "run", "--name", id, ...offlineOptions(size), image], {
		stdin: new Blob(input),
		stdout: "pipe",
		stderr: "ignore",
		timeout: Math.min(containerSizes[size].timeout, verificationDeadline - Date.now()),
	})
	const chunks: Uint8Array[] = []
	let length = 0
	try {
		for await (const chunk of job.stdout) {
			chunks.push(chunk)
			length += chunk.length
			if (length > outputLimit) throw Error("Output limit")
		}
		if ((await job.exited) !== 0) throw Error("Unavailable")
		return Buffer.concat(chunks)
	} finally {
		if (job.exitCode !== 0)
			await Bun.spawn(["docker", "rm", "-f", id], { stdout: "ignore", stderr: "ignore" }).exited
	}
}

// Read one line of JSON from a container.
export async function observeOffline(run: Omit<OfflineRun, "outputLimit">) {
	const output = (await runOffline({ ...run, outputLimit: 4096 })).toString()
	if (!output.endsWith("\n") || output.trim().includes("\n")) throw Error("Unavailable")
	return JSON.parse(output)
}
