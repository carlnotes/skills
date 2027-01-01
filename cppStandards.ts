// List the C++ standards by their age. C++98 is older than C++11.
export const cppStandards = ["98", "11", "14", "17", "20", "23", "26"]

// Compare the oldest standard that a header compiles with. Before the change it has to be older.
export function matchesCppStandard(measured: string, expected: string, before: boolean) {
	return before ? cppStandards.indexOf(measured) < cppStandards.indexOf(expected) : measured === expected
}
