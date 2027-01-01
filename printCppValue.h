// Print the one value of an example as JSON. An example includes its package after this file.
#pragma once
#include <charconv>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cxxabi.h>
#include <string>
#include <string_view>
#include <type_traits>
#include <typeinfo>

namespace checker {
inline void printText(std::string_view text) {
	std::fputs("value:\"", stdout);
	for (unsigned char character : text) {
		if (character < 32 || character == '"' || character == '\\') std::printf("\\u%04x", character);
		else std::putchar(character);
	}
	std::fputs("\"\n", stdout);
}

template <class Value> void print(const Value &value) {
	if constexpr (std::is_same_v<Value, bool>) std::puts(value ? "value:true" : "value:false");
	else if constexpr (std::is_null_pointer_v<Value>) std::puts("value:null");
	else if constexpr (std::is_same_v<Value, char>) printText({&value, 1});
	else if constexpr (std::is_enum_v<Value>) print(static_cast<std::underlying_type_t<Value>>(value));
	else if constexpr (std::is_integral_v<Value>) std::printf("value:%s\n", std::to_string(value).c_str());
	else if constexpr (std::is_floating_point_v<Value>) {
		char digits[64] = {};
		std::to_chars(digits, digits + 63, static_cast<double>(value));
		std::printf("value:%s\n", digits);
	} else if constexpr (std::is_pointer_v<std::decay_t<Value>> && std::is_convertible_v<const Value &, std::string_view>) {
		const char *text = value;
		text ? printText(text) : print(nullptr);
	} else {
		static_assert(std::is_convertible_v<const Value &, std::string_view>, "Expected one value");
		printText(value);
	}
}

// Name the type of an exception without its namespace and its template arguments.
inline void printError() {
	const std::type_info *type = abi::__cxa_current_exception_type();
	int status = 0;
	char *demangled = abi::__cxa_demangle(type->name(), nullptr, nullptr, &status);
	std::string name = status == 0 ? demangled : type->name();
	name = name.substr(0, name.find('<'));
	const std::size_t separator = name.rfind("::");
	std::printf("error:%s\n", name.substr(separator == std::string::npos ? 0 : separator + 2).c_str());
}
}
