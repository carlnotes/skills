// Download the pinned CMake for Linux from Kitware. No package is part of this step.
import { mkdirSync } from "node:fs"
import { download } from "./boundedDownload"

const version = "4.5.2"
const archives: Record<string, { processor: string; digest: string }> = {
	x64: { processor: "x86_64", digest: "0a00a79ae6bf9f829d9b88a9b1a770db7a5d6fc188cc18cdec698916ec9c257a" },
	arm64: { processor: "aarch64", digest: "293b43e1be5c99147cdbe5eac3b217991df9da70657f45f04bf017d809faf553" },
}
const { processor, digest } = archives[process.arch]!
const response = await download(
	"https://cmake.org/files/v" +
		version.replace(/\.\d+$/, "") +
		"/cmake-" +
		version +
		"-linux-" +
		processor +
		".tar.gz",
)
const archive = await response.bytes()
if (Bun.SHA256.hash(archive, "hex") !== digest) throw Error("Unexpected CMake")
// Leave out the manual and the programs with a window.
mkdirSync("/cmake")
const unpacked = Bun.spawnSync(
	[
		"tar",
		"-xz",
		"-C",
		"/cmake",
		"--strip-components=1",
		"--exclude=*/doc",
		"--exclude=*/man",
		"--exclude=*/*cmake-gui*",
	],
	{ stdin: archive, stderr: "ignore", timeout: 60000 },
)
if (unpacked.exitCode !== 0) throw Error("Unavailable CMake")
