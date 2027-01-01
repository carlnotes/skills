// Install one exact release, and the peer that its check names. No script of either package runs.
import { isVersionRange } from "./versionRange"

const packageName = Bun.env.PACKAGE!
const version = Bun.env.VERSION!
const peerPackage = Bun.env.PEER

async function install(dependencies: Record<string, string>) {
	await Bun.write("package.json", JSON.stringify({ dependencies, trustedDependencies: [] }))
	const command = Bun.spawn(["bun", "install", "--ignore-scripts", "--no-cache"], {
		stdout: "ignore",
		stderr: "ignore",
		timeout: 90000,
	})
	if (await command.exited) throw Error("Install unavailable")
}

// Read an installed package, and require the name that was asked for.
async function readInstalledPackage(name: string) {
	const metadata = await Bun.file("node_modules/" + name + "/package.json").json()
	if (metadata.name !== name) throw Error("Unexpected install")
	return metadata
}

await install({ [packageName]: version })
const checkedPackage = await readInstalledPackage(packageName)
if (checkedPackage.version !== version) throw Error("Unexpected install")

// Take the peer's range from the release itself. Keep the release while the peer joins it.
if (peerPackage) {
	const peerRange = checkedPackage.peerDependencies?.[peerPackage]
	if (!isVersionRange(peerRange)) throw Error("Undeclared peer")
	await install({ [packageName]: version, [peerPackage]: peerRange })
	await readInstalledPackage(peerPackage)
	if ((await readInstalledPackage(packageName)).version !== version) throw Error("Unexpected install")
}
