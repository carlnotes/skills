// Identify a package that is published as a public repository: a Swift package or a C or C++ library.
// CarlNotes has the same function in packages/contracts/packageRepository.ts.

// Read an owner and a repository on GitHub, with or without the address in front of them.
// Refuse credentials, a port, a query and a longer path instead of dropping them.
const repositoryAddress =
	/^(?:(?:https:\/\/)?github\.com\/)?([a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?)\/([a-z0-9_.-]{1,104})\/?$/i
export function toPackageRepository(address: string): string | undefined {
	const match = repositoryAddress.exec(address.trim())
	const owner = match?.[1]?.toLowerCase()
	const repository = match?.[2]?.toLowerCase().replace(/\.git$/, "")
	if (
		!owner ||
		!repository ||
		repository === "." ||
		repository.includes("..") ||
		repository.endsWith(".git") ||
		repository.length > 100
	) {
		return
	}
	return "github.com/" + owner + "/" + repository
}
