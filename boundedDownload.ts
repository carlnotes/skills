export async function download(url: string) {
	const res = await fetch(url, {
		redirect: "error",
		signal: AbortSignal.timeout(60000),
		headers: { "user-agent": "PackageSkillVerifier/1.0" },
	})
	if (!res.ok || Number(res.headers.get("content-length")) > 100_000_000)
		throw Error("Artifact unavailable " + res.status)
	// Enforce the byte limit even for chunked or compressed responses.
	if (!res.body) throw Error("Missing artifact")
	const chunks: Uint8Array[] = []
	let received = 0
	for await (const chunk of res.body) {
		received += chunk.byteLength
		if (received > 100_000_000) throw Error("Oversized artifact")
		chunks.push(chunk)
	}
	return new Response(new Blob(chunks))
}
