const baseImages = {
	cpp: "gcc:16.2.0@sha256:5738433af0b366a8cd0108c4e009c92c252d10c1123ac5383fd63133a670d1cf",
	swift: "swift:6.2.3-noble@sha256:6dd90eb2359663a2cde8f03e9951f488b23134b3b8fce20e9dcb6cada75dd803",
	cargo: "rust:1.100.1-bookworm@sha256:ee8a3230f0354f37138a93947f3e75893448215e160623e125340aa2da114b1d",
	pypi: "python:3.13-slim-bookworm@sha256:e7eb637a371cde6969075753238611dfda78dc9eeea4b5790708ebf4f1addee7",
	go: "golang:1.26-bookworm@sha256:d82c8c8dab5c865232fec0667bc1d1e7796800739ec1cac0c9ba88dd744adeb0",
	nuget:
		"mcr.microsoft.com/dotnet/sdk:8.0-bookworm-slim@sha256:1b955f179b02df4f0eb5fadedaa898cbe44d620a64aab52eec72c8e91d1355b5",
	maven: "eclipse-temurin:21-jdk-jammy@sha256:22f88be5b263ffcbe2e2d70eeea13478a6010736146194f0bfb7f68d91d5bbf1",
	composer: "php:8.4-cli-bookworm@sha256:eec8e51a94704052a2f2bee0eac0338b2b7c232428c0a6cc5f7d3374165de4bf",
	rubygems: "ruby:3.4-bookworm@sha256:be3c89fc9dc7303d785963dee26b0ce14a871bd5e935b97574e7c28e0cdc69b8",
} as const
const bunImage = "oven/bun:1.4.4@sha256:1d22548f177f4ff38e0c15baa3c2c46c6c2060ba2d1bc573bb4720b407548f1d"
const composerImage = "composer:2@sha256:e9b7acaf51666397cca0df2e570b7e1bf01a3bb8154737244025b6e215baaa0e"
export const swiftObserverFiles = [
	"observeSwift.ts",
	"compilerDiagnostics.ts",
	"swiftGraph.ts",
	"swiftPackage.ts",
	"packageRepository.ts",
]
export const cppObserverFiles = [
	"observeCpp.ts",
	"buildCpp.ts",
	"cppGaps.ts",
	"cppHeaders.ts",
	"cppStandards.ts",
	"compilerDiagnostics.ts",
	"printCppValue.h",
]
export type LanguageRegistry = keyof typeof baseImages
const gitInstall = "RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates"

// Build only the selected toolchain. Nothing from a PR enters the build context.
export function languageDockerfile(registry: LanguageRegistry, kotlin = false) {
	if (!Object.hasOwn(baseImages, registry)) throw Error("Unsupported registry")
	if (registry === "swift")
		return [
			"FROM " + bunImage + " AS inputs",
			gitInstall,
			"WORKDIR /tools",
			"COPY packageRepository.ts gitReader.ts swiftPackage.ts swiftGit.ts swiftGraph.ts fetchSwiftSources.ts ./",
			"ARG PACKAGE",
			"ARG VERSION",
			"RUN bun --no-install /tools/fetchSwiftSources.ts",
			"FROM " + baseImages.swift,
			"COPY --from=inputs /usr/local/bin/bun /usr/local/bin/bun",
			"COPY --chown=65534:65534 --from=inputs /proof /proof",
			"COPY --chmod=0555 " + swiftObserverFiles.join(" ") + " /tools/",
			"USER 65534:65534",
			"ENV HOME=/work TMPDIR=/work",
			"WORKDIR /work",
			'ENTRYPOINT ["bun","--no-install","/tools/observeSwift.ts"]',
		].join("\n")
	if (registry === "cpp")
		return [
			"FROM " + bunImage + " AS inputs",
			gitInstall,
			"WORKDIR /tools",
			// Get CMake first, because all packages share it.
			"COPY boundedDownload.ts fetchCmake.ts ./",
			"RUN bun --no-install /tools/fetchCmake.ts",
			"COPY packageRepository.ts gitReader.ts cppReleaseTags.ts cppBuildFiles.ts fetchCppSources.ts ./",
			"ARG PACKAGE",
			"ARG VERSION",
			"RUN bun --no-install /tools/fetchCppSources.ts",
			"FROM " + baseImages.cpp,
			"COPY --from=inputs /usr/local/bin/bun /usr/local/bin/bun",
			"COPY --from=inputs /cmake /opt/cmake",
			"COPY --from=inputs /proof /proof",
			"COPY --chmod=0555 " + cppObserverFiles.join(" ") + " /tools/",
			"USER 65534:65534",
			"ENV HOME=/work TMPDIR=/work",
			"WORKDIR /work",
			'ENTRYPOINT ["bun","--no-install","/tools/observeCpp.ts"]',
		].join("\n")
	const tools = [
		"FROM " + bunImage + " AS tools",
		"WORKDIR /tools",
		"COPY package.json bun.lock ./",
		"RUN bun install --ignore-scripts --no-cache --frozen-lockfile",
		"COPY fetchSkillArtifacts.ts boundedDownload.ts wheelRequirements.ts ./",
	]
	if (registry === "composer")
		tools.push(
			"FROM " + composerImage + " AS vendor",
			"WORKDIR /package",
			"ARG PACKAGE",
			"ARG VERSION",
			"COPY composerArchives.php /tools/",
			'RUN composer require --no-interaction --no-plugins --no-scripts --no-install --no-progress --no-cache --update-no-dev --no-audit "$PACKAGE:$VERSION"',
			"RUN php /tools/composerArchives.php && composer install --no-interaction --no-plugins --no-scripts --prefer-dist --no-dev --no-progress --no-cache",
		)
	return [
		...tools,
		"FROM " + baseImages[registry],
		"COPY --from=tools /usr/local/bin/bun /usr/local/bin/bun",
		"COPY --from=tools /tools /tools",
		...(registry === "maven" && kotlin
			? ["COPY fetchKotlinCompiler.ts /tools/", "RUN bun --no-install /tools/fetchKotlinCompiler.ts"]
			: []),
		...(registry === "go"
			? [
					"COPY goExpressions.go /tools/",
					"RUN --network=none GOCACHE=/tmp/cache go build -o /tools/goExpressions /tools/goExpressions.go && rm -rf /tmp/cache",
				]
			: []),
		"WORKDIR /proof",
		"ARG PACKAGE",
		"ARG VERSION",
		"ARG PART",
		...(registry === "composer" ? ["COPY --from=vendor /package/vendor /proof/vendor"] : []),
		"ENV GOCACHE=/proof/cache GOPATH=/proof/go GOTOOLCHAIN=local GOWORK=off GOVCS=*:off GOPROXY=https://proxy.golang.org GIT_TERMINAL_PROMPT=0 CARGO_HOME=/proof/cargo DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1",
		"RUN bun --no-install /tools/fetchSkillArtifacts.ts " + registry,
		...(registry === "go" ? ["RUN mkdir -p /proof/cache && chown -R 65534:65534 /proof/cache"] : []),
		"COPY runLanguageExample.ts languageExamples.ts exampleObservations.ts compilerDiagnostics.ts /tools/",
		"ENV HOME=/work TMPDIR=/work DOTNET_CLI_HOME=/work GOPROXY=off CARGO_NET_OFFLINE=true",
		"USER 65534:65534",
		// Compile the checked folder once, with what every example imports. Each check then builds only its own file.
		// A removed name and a minimum need no compiler, so the image stays usable if the folder does not compile.
		...(registry === "go"
			? [
					'RUN --network=none HOME=/tmp TMPDIR=/tmp GOMEMLIMIT=800MiB timeout 90 go build -mod=readonly "$PACKAGE${PART:+/$PART}" context encoding/json fmt time || true',
				]
			: []),
		'ENTRYPOINT ["bun","--no-install","/tools/runLanguageExample.ts"]',
	].join("\n")
}
