const compilerFiles = {
	"kotlin/kotlin-compiler-embeddable/2.2.21/kotlin-compiler-embeddable-2.2.21.jar":
		"9588fa696ac5507af764fd5660df6894185e12704ec1bc3f5cb772af4987f295",
	"kotlin/kotlin-stdlib/2.2.21/kotlin-stdlib-2.2.21.jar":
		"6558a3d233da56a20934b32159f9db5f86ed5816ef098f78a2c223dc6abb79dd",
	"kotlin/kotlin-script-runtime/2.2.21/kotlin-script-runtime-2.2.21.jar":
		"2b1519b427b514d1536c1b425674b03fe914af637924028e9959c6625442df51",
	"kotlin/kotlin-reflect/1.6.10/kotlin-reflect-1.6.10.jar":
		"3277ac102ae17aad10a55abec75ff5696c8d109790396434b496e75087854203",
	"kotlin/kotlin-daemon-embeddable/2.2.21/kotlin-daemon-embeddable-2.2.21.jar":
		"91c0673c22e44b054ae0314d323860ebe1f3aff3f0ebc74fff82c4733dde09be",
	"kotlinx/kotlinx-coroutines-core-jvm/1.8.0/kotlinx-coroutines-core-jvm-1.8.0.jar":
		"9860906a1937490bf5f3b06d2f0e10ef451e65b95b269f22daf68a3d1f5065c5",
	"annotations/13.0/annotations-13.0.jar": "ace2a10dc8e2d5fd34925ecac03e4988b2c0f851650c94b8cef49ba1bd111478",
}
// Download only the pinned compiler and its own runtime. Load no compiler plugins.
for (const [path, digest] of Object.entries(compilerFiles)) {
	const response = await fetch("https://repo.maven.apache.org/maven2/org/jetbrains/" + path, {
		redirect: "error",
		signal: AbortSignal.timeout(45000),
	})
	if (!response.ok) throw Error("Compiler unavailable")
	const file = await response.bytes()
	if (Bun.SHA256.hash(file, "hex") !== digest) throw Error("Unexpected compiler")
	await Bun.write("/compiler/" + path.split("/").at(-1), file)
}
