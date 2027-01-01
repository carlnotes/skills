import { swiftTagCommits } from "./swiftGit"
import { download as document } from "./boundedDownload"
import { cppReleases } from "./cppReleaseTags"
import { readTagLines } from "./gitReader"
import type { PackageSkill } from "./packageSkills"
// Ask each registry independently. A contribution cannot select its own predecessor.
export function goModuleAt(name: string, version: string) {
	const major = Number(version.slice(1).split(".")[0])
	if (version.endsWith("+incompatible")) return name
	return name.replace(/\/v\d+$/, "") + (major >= 2 ? "/v" + major : "")
}
async function goReleases(name: string) {
	const path = name.replace(/[A-Z]/g, (c) => "!" + c.toLowerCase())
	const list = await (await document("https://proxy.golang.org/" + path + "/@v/list")).text()
	return list.trim().split(/\s+/)
}
async function listRegistryVersions({ registry, name }: PackageSkill): Promise<string[]> {
	switch (registry) {
		case "swift":
			return [...swiftTagCommits(name).keys()]
		case "cpp":
			return [...cppReleases(readTagLines(name), name).keys()]
		case "npm": {
			const data = await (await document("https://registry.npmjs.org/" + encodeURIComponent(name))).json()
			if (data.name !== name) throw Error("Package mismatch")
			return Object.keys(data.versions)
		}
		case "pypi": {
			const data = await (await document("https://pypi.org/pypi/" + name + "/json")).json()
			return Object.keys(data.releases).filter((v) => data.releases[v].some((file: any) => !file.yanked))
		}
		case "go": {
			const major = Number(name.match(/\/v(\d+)$/)?.[1] ?? 0)
			const current = await goReleases(name)
			return major < 2 ? current : [...(await goReleases(goModuleAt(name, "v" + (major - 1) + ".0.0"))), ...current]
		}
		case "cargo": {
			const data = await (await document("https://crates.io/api/v1/crates/" + name)).json()
			return data.versions.filter((v: any) => !v.yanked).map((v: any) => v.num)
		}
		case "maven": {
			const [group, artifact] = name.split(":")
			const xml = await (
				await document(
					"https://repo.maven.apache.org/maven2/" +
						group!.replaceAll(".", "/") +
						"/" +
						artifact +
						"/maven-metadata.xml",
				)
			).text()
			return Array.from(xml.matchAll(/<version>([^<]+)<\/version>/g), (m) => m[1]!)
		}
		case "nuget":
			return (await (await document("https://api.nuget.org/v3-flatcontainer/" + name + "/index.json")).json())
				.versions
		case "composer": {
			const data = await (await document("https://repo.packagist.org/p2/" + name + ".json")).json()
			return data.packages[name].map((item: any) => item.version)
		}
		case "rubygems": {
			const rows = await (await document("https://rubygems.org/api/v1/versions/" + name + ".json")).json()
			return rows.filter((row: any) => row.platform === "ruby" && !row.prerelease).map((row: any) => row.number)
		}
	}
}

export async function publishedVersions(pkg: PackageSkill) {
	const versions = await listRegistryVersions(pkg)
	if (
		!Array.isArray(versions) ||
		versions.length > 50000 ||
		versions.some((v) => typeof v !== "string" || v.length > 256)
	)
		throw Error("Unsupported release list")
	return versions
}
