// Check one C++ expression before it reaches a container. CarlNotes has the same rules for the examples that it writes.

// Match a string and a character with plain escapes only.
const literals = /"(?:[^"\\]|\\["\\nt0])*"|'(?:[^'\\]|\\['\\nt0])'/g
// List what belongs to the machine and not to a library: programs, files, the network, the clock, chance and output.
const systemNames = [
	"system|popen|v?fork|exec[lv]p?e?|posix_spawnp?|kill|raise|signal|sigaction|syscall|dlopen|dlsym|mmap",
	"abort|_?exit|_Exit|quick_exit|at_quick_exit|atexit|terminate|set_terminate|setjmp|longjmp",
	"f?open|fdopen|freopen|creat|remove|rename|unlink|rmdir|mkdir|tmpfile|tmpnam|mkstemp|ch(?:mod|own|dir)|[if]?o?fstream",
	"filebuf|filesystem|f?read|f?write|gets|f?getc|getchar|fgets|v?f?scanf|v?f?printf|f?puts|f?putc|putchar|perror",
	"cin|cout|cerr|clog|socket|connect|listen|accept|send(?:to|msg)?|recv(?:from|msg)?|gethostbyname|getaddrinfo",
	"(?:secure_)?getenv|(?:un)?setenv|putenv|environ|time|clock|\\w+_clock|clock_gettime|gettimeofday|localtime|s?rand",
	"random|srandom|arc4random\\w*|random_device|u?sleep|nanosleep|alarm|this_thread|j?thread|async|pthread_\\w+",
].join("|")
// Leave a library its own names, as in file.open() and fmt::printf().
const systemUse = new RegExp(
	"(?<![\\w.]|->|[\\w>]::)(?:(?<!>)::)?(?:std::(?:\\w+::)*)?(?:" + systemNames + ")(?!\\w)",
)

export function validateCppExpression(expression: string): string {
	if (expression.length > 4096 || !/^[ -~]+$/.test(expression)) throw Error("Unsupported language expression")
	// Remove the literals from left to right, because a quote can stand in a literal of the other kind.
	const code = expression
		.replace(literals, (_, position: number) => {
			if (expression[position - 1] === "R") throw Error("Unsupported raw string")
			return " "
		})
		.replace(/\s*(::|\.|->)\s*/g, "$1")
	// Refuse directives, comments, names of the compiler and every literal of another form.
	if (/["'\\#@$`]|%:|\?\?|\/\/|\/\*|__/.test(code)) throw Error("Unsupported language expression")
	if (/\b(?:asm|goto|while|for|do|extern)\b/.test(code) || systemUse.test(code)) throw Error("Forbidden operation")
	return code
}
