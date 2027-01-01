// Find the places in the headers of a C or C++ release where code can declare a name.
import { existsSync, readFileSync, realpathSync } from "node:fs"
import { builtFolder, unusedFolders } from "./buildCpp"

// Match the ending of a header. Some have none, such as Eigen/Dense.
const headerEnding = /\.(?:h|hh|hpp|hxx|h\+\+|ipp|inl|inc|tpp|tcc|txx|def)$|(?:^|\/)[^./]+$/i
// Check whether a header is for the users of a library. Its tests and examples aren't, but every file in a folder named
// include is, such as benchmark/benchmark.h.
export function isPublicHeader(path: string): boolean {
	const [outerFolders = ""] = path.split(/(?<=^|\/)(?:single_)?include\//)
	return headerEnding.test(path) && !unusedFolders.test(outerFolders)
}

// List the public headers whose code holds a name, with the places that can declare it. A header without an ending has a
// directive, and a text such as README has none.
const directive = /^[ \t]*#[ \t]*(?:define|if|ifn?def|include|pragma)\b/m
export function findHeaders(name: string): Map<string, string[]> {
	const placesByHeader = new Map<string, string[]>()
	const word = new RegExp("\\b" + name + "\\b")
	const paths = Array.from(new Bun.Glob("{include,lib*,sources}/**/*").scanSync({ cwd: builtFolder }))
	for (const path of paths.filter(isPublicHeader).sort()) {
		const file = builtFolder + "/" + path
		const text = readFileSync(file, "utf8")
		if (!word.test(text)) continue
		const code = withoutComments(text)
		if (!word.test(code) || !(/\.\w+$/.test(path) || directive.test(code))) continue
		placesByHeader.set(file, findPlaces('# 1 "' + file + '"\n' + code, name))
	}
	return placesByHeader
}

// Replace each comment by a space and keep its line breaks. A text in quotes can hold the signs of a comment, and a
// number can hold a quote.
const commentOrText =
	/\/\*[\s\S]*?(?:\*\/|$)|\/\/(?:\\\r?\n|.)*|"(?:\\[\s\S]|[^"\\\n])*"?|\b\d(?:'?[\w.])*|'(?:\\[\s\S]|[^'\\\n])*'?/g
export function withoutComments(text: string): string {
	return text.replace(commentOrText, (part) => (part.startsWith("/") ? part.replace(/[^\n]+/g, " ") : part))
}

// Name a file in one way, because a header can be included through a link or through a path with dots.
const toRealPath = (file: string) => (existsSync(file) ? realpathSync(file) : file)

// List the places where code can declare a name, as file and line. A marker of the preprocessor names the file and the
// line of what follows. A name after a dot or a scope is only used there, except in a line with using or namespace. A
// definition counts with its first line, and no other directive declares a name.
export function findPlaces(code: string, name: string): string[] {
	const word = new RegExp("\\b" + name + "\\b")
	const wordWithoutScope = new RegExp("\\b(?<!(?:::|\\.|->)\\s*)" + name + "\\b")
	const places: string[] = []
	let file = ""
	let line = 0
	let firstLine = 0
	let directiveName: string | undefined
	let isContinued = false
	for (const row of code.split("\n")) {
		const [, markedLine, markedFile] = row.match(/^# (\d+) "(.+?)"/) ?? []
		if (markedLine && markedFile) {
			;[file, line, isContinued] = [markedFile, Number(markedLine), false]
			continue
		}
		if (!isContinued) [firstLine, directiveName] = [line, row.match(/^\s*#\s*(\w*)/)?.[1]]
		const canDeclare = wordWithoutScope.test(row) || (/\b(?:using|namespace)\b/.test(row) && word.test(row))
		if (canDeclare && (directiveName ?? "define") === "define") places.push(toRealPath(file) + ":" + firstLine)
		isContinued = directiveName !== undefined && /\\\r?$/.test(row)
		line++
	}
	return places
}
