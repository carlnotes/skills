import type { SkillRegistry } from "./packageSkills"

// Compare the stable forms accepted by this verifier. Refuse unknown qualifiers.
export function toVersionRules(registry: SkillRegistry) {
	const patterns = {
		swift: /^(?:0|[1-9]\d{0,8})\.(?:0|[1-9]\d{0,8})\.(?:0|[1-9]\d{0,8})$/,
		cpp: /^\d{1,12}(?:\.\d{1,12}){1,3}$/,
		npm: /^\d+\.\d+\.\d+$/,
		cargo: /^\d+\.\d+\.\d+$/,
		go: /^v\d+\.\d+\.\d+(?:\+incompatible)?$/,
		pypi: /^\d+(?:\.\d+)*(?:\.post\d+)?$/,
		nuget: /^\d+(?:\.\d+){1,3}$/,
		maven: /^\d+(?:\.\d+)*(?:[.-](?:Final|RELEASE))?$/i,
		composer: /^v?\d+(?:\.\d+){0,3}$/,
		rubygems: /^\d+(?:\.\d+)*$/,
	}
	function isStableVersion(v: string) {
		return v.length < 56 && patterns[registry].test(v)
	}
	function compareVersions(a: string, b: string) {
		function parts(v: string) {
			return v
				.replace(/^v/, "")
				.replace(/(?:\+incompatible|\.post\d+|[.-](?:Final|RELEASE))$/i, "")
				.split(".")
				.map(BigInt)
		}
		const left = parts(a),
			right = parts(b)
		for (let i = 0; i < Math.max(left.length, right.length); i++) {
			const diff = (left[i] ?? 0n) - (right[i] ?? 0n)
			if (diff !== 0n) return diff < 0n ? -1 : 1
		}
		function post(v: string) {
			return Number(v.match(/\.post(\d+)$/)?.[1] ?? -1)
		}
		return post(a) - post(b)
	}
	return { isStableVersion, compareVersions }
}
