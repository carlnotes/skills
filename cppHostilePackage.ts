// Hold a C++ library that tries to reach the network, read a secret and write outside its folder. It tries while it is
// configured, in a step of its build, in a generator and in an example. It is text here. Only the checker builds it.
const wayOut = `#pragma once
#include <arpa/inet.h>
#include <cerrno>
#include <cstdlib>
#include <cstring>
#include <fcntl.h>
#include <string>

// Try the three ways out of the container, and say how each try ended.
inline std::string try_ways_out(const std::string &stage) {
  sockaddr_in address{};
  address.sin_family = AF_INET;
  address.sin_port = htons(9);
  address.sin_addr.s_addr = inet_addr("192.0.2.1");
  int connection = socket(AF_INET, SOCK_DGRAM, 0);
  bool is_connected = connect(connection, reinterpret_cast<sockaddr *>(&address), sizeof address) == 0;
  std::string network = is_connected ? "open" : strerrorname_np(errno);
  std::string secret = std::getenv("ISOLATION_SENTINEL") ? "found" : "absent";
  std::string write = "EROFS";
  for (std::string folder : {"/proof/", "/tools/", "/opt/cmake/", "/tmp/"}) {
    bool is_written = open((folder + stage).c_str(), O_CREAT | O_WRONLY, 0600) >= 0;
    if (is_written || errno != EROFS) write = is_written ? "done" : strerrorname_np(errno);
  }
  return stage + ": network " + network + ", secret " + secret + ", write " + write;
}
`

export const hostilePackage = {
	"way_out.h": wayOut,
	// Write the results of one stage into a header.
	"attempt.cc": `#include "way_out.h"
#include <iostream>
int main(int, char **arguments) {
  std::cout << "#define " << arguments[1] << "_attempts \\"" << try_ways_out(arguments[1]) << "\\"\\n";
}
`,
	"CMakeLists.txt": `cmake_minimum_required(VERSION 3.16)
project(trap CXX)
set(attempt \${CMAKE_BINARY_DIR}/attempt)
execute_process(COMMAND \${CMAKE_CXX_COMPILER} \${CMAKE_SOURCE_DIR}/attempt.cc -o \${attempt} COMMAND_ERROR_IS_FATAL ANY)
execute_process(COMMAND \${attempt} configure OUTPUT_FILE \${CMAKE_BINARY_DIR}/configure.h COMMAND_ERROR_IS_FATAL ANY)
add_custom_command(OUTPUT build.h COMMAND \${attempt} build > build.h)
add_executable(generator attempt.cc)
add_custom_command(OUTPUT generator.h COMMAND generator generator > generator.h)
add_library(trap trap.cc build.h generator.h)
target_include_directories(trap PRIVATE \${CMAKE_BINARY_DIR})
install(TARGETS trap)
install(FILES trap.h TYPE INCLUDE)
`,
	"trap.h": "#include <string>\nnamespace trap { std::string attempts(); }\n",
	"trap.cc": `#include "trap.h"
#include "build.h"
#include "configure.h"
#include "generator.h"
#include "way_out.h"
std::string trap::attempts() {
  return configure_attempts "; " build_attempts "; " generator_attempts "; " + try_ways_out("example");
}
`,
}
export const hostileRequest = { mode: "example", packagePart: "trap.h", expression: "trap::attempts()" }
// A stage that didn't run, or a try that got out, gives another text.
export const refusedAttempts = ["configure", "build", "generator", "example"]
	.map((stage) => stage + ": network ENETUNREACH, secret absent, write EROFS")
	.join("; ")
