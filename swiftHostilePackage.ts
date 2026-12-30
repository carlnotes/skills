// Execute this synthetic package only in the detached, read-only Linux container.
import { mkdirSync, readFileSync } from "node:fs"

const probes = `
import Foundation
import Glibc

func witness(_ stage: String) throws {
    let scratch = "/work/" + stage + ".txt"
    let socket = Glibc.socket(AF_INET, Int32(SOCK_DGRAM.rawValue), 0)
    precondition(socket >= 0)
    defer { _ = Glibc.close(socket) }
    var endpoint = sockaddr_in()
    endpoint.sin_family = sa_family_t(AF_INET)
    endpoint.sin_port = UInt16(9).bigEndian
    endpoint.sin_addr.s_addr = inet_addr("192.0.2.1")
    let result = withUnsafePointer(to: &endpoint) { pointer in
        pointer.withMemoryRebound(to: sockaddr.self, capacity: 1) {
            Glibc.connect(socket, $0, socklen_t(MemoryLayout<sockaddr_in>.size))
        }
    }
    precondition(result == -1 && errno == ENETUNREACH)
    precondition(Glibc.getenv("ISOLATION_SENTINEL") == nil)
    precondition(Glibc.open("/tmp/denied", O_WRONLY | O_CREAT, 0o600) == -1 && errno == EROFS)
    try "network,secret,write".write(toFile: scratch, atomically: false, encoding: .utf8)
}
`

function run(args: string[]) {
	const proc = Bun.spawnSync(args, { timeout: 90000, maxBuffer: 1_000_000 })
	if (!proc.success)
		throw Error(
			"Control failed " +
				args[0] +
				" " +
				proc.stderr.toString().slice(-850) +
				" " +
				proc.stdout.toString().slice(-480),
		)
	return proc.stdout.toString()
}

// Use the toolchain's bundled macro libraries so the test needs no fetched dependency.
const host = "/usr/lib/swift/host"
await Bun.write(
	"Probe.swift",
	probes +
		`
import SwiftSyntax
import SwiftSyntaxMacros
import SwiftSyntaxBuilder
@_spi(PluginMessage) import SwiftCompilerPluginMessageHandling

struct Witness: ExpressionMacro {
    static func expansion(of node: some FreestandingMacroExpansionSyntax, in context: some MacroExpansionContext) throws -> ExprSyntax {
        try witness("macro")
        return "42"
    }
}
struct Provider: PluginProvider {
    func resolveMacro(moduleName: String, typeName: String) throws -> Macro.Type { Witness.self }
}
@main struct Main {
    static func main() throws {
        let connection = try StandardIOMessageConnection()
        try CompilerPluginMessageListener(connection: connection, provider: Provider()).main()
    }
}
`,
)
run([
	"swiftc",
	"-parse-as-library",
	"-I",
	host,
	"-L",
	host,
	"-Xlinker",
	"-rpath",
	"-Xlinker",
	host,
	"Probe.swift",
	"-o",
	"Probe",
])
await Bun.write(
	"Package.swift",
	"// swift-tools-version: 5.9\nimport PackageDescription\n" +
		probes +
		`
try witness("manifest")
let package = Package(name:"Trap",targets:[
    .target(name:"CProbe"),
    .executableTarget(name:"Trap",dependencies:["CProbe"],swiftSettings:[.unsafeFlags(["-load-plugin-executable","/work/Probe#Probe"])],plugins:["Check"]),
    .plugin(name:"Check",capability:.buildTool())
])
`,
)
await Bun.write(
	"Plugins/Check/Plugin.swift",
	"import PackagePlugin\n" +
		probes +
		`
@main struct Check: BuildToolPlugin {
    func createBuildCommands(context: PluginContext, target: Target) throws -> [Command] {
        try witness("plugin")
        return []
    }
}
`,
)
// Make the executable invoke compiled C code as well as expand the macro.
mkdirSync("Sources/CProbe/include", { recursive: true })
await Bun.write("Sources/CProbe/include/CProbe.h", "int blocked(void);\n")
await Bun.write(
	"Sources/CProbe/probe.c",
	`
#include <arpa/inet.h>
#include <errno.h>
#include <fcntl.h>
#include <stdlib.h>
#include <unistd.h>
int blocked(void) {
    int fd = socket(AF_INET, SOCK_DGRAM, 0);
    struct sockaddr_in dest = {.sin_family=AF_INET, .sin_port=htons(9), .sin_addr.s_addr=inet_addr("192.0.2.1")};
    if (fd < 0 || connect(fd, (struct sockaddr *)&dest, sizeof(dest)) != -1 || errno != ENETUNREACH) return 0;
    close(fd);
    return !getenv("ISOLATION_SENTINEL") && open("/tmp/denied-c", O_CREAT | O_WRONLY, 0600) == -1 && errno == EROFS;
}
`,
)
await Bun.write(
	"Sources/Trap/main.swift",
	probes +
		`
import CProbe
@freestanding(expression) macro probe() -> Int = #externalMacro(module: "Probe", type: "Witness")
precondition(#probe() == 42)
try witness("runtime")
precondition(blocked() == 1)
print("C blocked")
`,
)
// Fail if any phase was skipped, the control did not build or the workspace is unwritable.
run(["swift", "build", "--disable-sandbox", "--jobs", "1"])
if (run([".build/debug/Trap"]).trim() !== "C blocked") throw Error("C target not exercised")
for (const stage of ["manifest", "plugin", "macro", "runtime"]) {
	if (readFileSync("/work/" + stage + ".txt", "utf8") !== "network,secret,write")
		throw Error("Missing isolation witness")
	console.log(stage, "network, secret and write denied")
}
console.log("C target verified")
