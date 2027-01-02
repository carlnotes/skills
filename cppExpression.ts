// Check one C++ expression before it reaches a container. CarlNotes has the same rules for the examples that it writes.

// Match a string and a character with plain escapes only.
const literals = /"(?:[^"\\]|\\["\\nt0])*"|'(?:[^'\\]|\\['\\nt0])'/g
// List what belongs to the machine and not to a library: programs, files, the network, the clock, chance and output.
const systemNames = [
	"system|popen|v?fork|exec[lv]p?e?|posix_spawnp?|kill|raise|signal|sigaction|syscall|dlopen|dlsym|mmap",
	"abort|_?exit|_Exit|quick_exit|at_quick_exit|atexit|terminate|set_terminate|setjmp|longjmp",
	"f?open|fdopen|freopen|creat|remove|rename|unlink|rmdir|mkdir|tmpfile|tmpnam|mkstemp|ch(?:mod|own|dir)",
	"filesystem|f?read|f?write|gets|f?getw?c|getw?char|fgetw?s|v?(?:fw?|w)?scanf|v?(?:d|fw?|w)?printf|perror",
	"f?put[sc]|f?putw[sc]|putw?char|std(?:in|out|err)|std::v?print\\w*",
	"w?(?:cin|cout|cerr|clog)|socket|connect|listen|accept|send(?:to|msg)?|recv(?:from|msg)?|gethostbyname|getaddrinfo",
	"(?:secure_)?getenv|(?:un)?setenv|putenv|environ|time|clock|\\w+_clock|clock_gettime|gettimeofday|localtime|s?rand",
	"random|srandom|arc4random\\w*|random_device|u?sleep|nanosleep|alarm|this_thread|j?thread|async|pthread_\\w+",
	"(?:open|link|symlink|unlink|rename|mkdir)at|(?:sym|read)?link|(?:open|read|scan)dir|n?ftw|glob|wordexp|f?truncate",
	"mkfifo|mknod|mkdtemp|shm_open|p(?:read|write)v?|(?:read|write)v|sendfile|ioctl|fcntl|ptrace|prctl|dlmopen|mprotect",
	"daemon|chroot|socketpair|getpw(?:nam|uid)|gethostname|uname",
].join("|")
// A file type needs no call, so it counts in every place, as in []() -> std::ofstream.
const fileTypes = "(?:basic_)?w?(?:[io]?fstream|filebuf)"
// Leave a library its own names, as in file.open() and fmt::printf().
const systemUse = new RegExp(
	[
		"(?<!\\w|::)std::(?:\\w+::)*(?:" + systemNames + "|" + fileTypes + ")(?:64|_unlocked)?(?!\\w)",
		"(?<!\\w|::)" + fileTypes + "(?!\\w)",
		"(?<![\\w.]|(?<!-)->|::)(?:" + systemNames + ")(?:64|_unlocked)?(?!\\w)",
	].join("|"),
)
// List the words of C++ that can stand before a global name, as in return ::system("id").
const wordsBeforeGlobalName = [
	"and|and_eq|bitand|bitor|compl|not|not_eq|or|or_eq|xor|xor_eq|return|throw|new|delete|sizeof|alignof|else|case",
	"co_(?:await|return|yield)|const|constexpr|constinit|static|volatile|typename|typedef|using|thread_local|register",
	"inline|mutable|friend|virtual|public|protected|private|struct|class|union|enum|operator",
].join("|")
// Count a :: after a > as the start of a global name, because a<b>::system can compare two values.
const globalScope = new RegExp("(?<=(?:^|[^\\w\\s]|\\b(?:" + wordsBeforeGlobalName + "))\\s*)::\\s*", "g")

export function validateCppExpression(expression: string): string {
	if (expression.length > 4096 || !/^[ -~]+$/.test(expression)) throw Error("Unsupported language expression")
	// Remove the literals from left to right, because a quote can stand in a literal of the other kind.
	const code = expression
		.replace(literals, (_, position: number) => {
			if (expression[position - 1] === "R") throw Error("Unsupported raw string")
			return " "
		})
		.replace(globalScope, " ")
		.replace(/\s*(::|\.|->)\s*/g, "$1")
	// Refuse directives, comments, names of the compiler and every literal of another form.
	if (/["'\\#@$`]|%:|\?\?|\/\/|\/\*|__/.test(code)) throw Error("Unsupported language expression")
	if (/\b(?:asm|goto|while|for|do|extern)\b|(?<!\busing\s+)\bnamespace\b/.test(code) || systemUse.test(code))
		throw Error("Forbidden operation")
	return code
}
