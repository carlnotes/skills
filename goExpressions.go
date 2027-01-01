// Decides which Go expressions an example may hold: calls and values of its package, and the literals that they take.
// Reads a JSON list of expressions from standard input and writes a JSON list of true or false. It runs none of them.
package main

import (
	"encoding/json"
	"go/ast"
	"go/parser"
	"go/token"
	"os"
	"slices"
	"strings"
)

// maximumBytes limits an expression, as it does for the other languages.
const maximumBytes = 4096

// packageName is the import of the checked package in every example.
const packageName = "pkg"

// basicTypes lists the types of Go that an example may name.
var basicTypes = []string{
	"any", "bool", "byte", "complex128", "complex64", "error", "float32", "float64", "int", "int16", "int32", "int64",
	"int8", "rune", "string", "uint", "uint16", "uint32", "uint64", "uint8", "uintptr",
}

// builtInFunctions lists the functions of Go that an example may call.
var builtInFunctions = []string{"cap", "len", "max", "min", "new"}

// durationConstants lists the constants of the time package that an example may use.
var durationConstants = []string{"Hour", "Microsecond", "Millisecond", "Minute", "Nanosecond", "Second"}

// emptyContexts lists the functions of the context package that an example may call.
var emptyContexts = []string{"Background", "TODO"}

func main() {
	var expressions []string
	if err := json.NewDecoder(os.Stdin).Decode(&expressions); err != nil {
		os.Exit(1)
	}

	// answer for each expression in its order
	results := make([]bool, len(expressions))
	for i, expression := range expressions {
		results[i] = isPackageExpression(expression)
	}
	if err := json.NewEncoder(os.Stdout).Encode(results); err != nil {
		os.Exit(1)
	}
}

// isPackageExpression checks that a text is one whole expression, and that it holds only uses of the package and what
// they take.
func isPackageExpression(text string) bool {
	if len(text) > maximumBytes || strings.ContainsAny(text, "\r\n") {
		return false
	}

	// refuse a comment, which the parser of an expression leaves out
	fileText := "package main\nvar value = (" + text + ")\n"
	file, err := parser.ParseFile(token.NewFileSet(), "", fileText, parser.ParseComments)
	if err != nil || len(file.Comments) > 0 {
		return false
	}

	// refuse a text that goes on after the expression
	expression, err := parser.ParseExpr(text)
	return err == nil && isAllowed(expression) && usesPackage(expression)
}

// usesPackage looks for a name of the package, such as pkg.NewClient.
func usesPackage(expression ast.Expr) bool {
	hasPackageName := false
	ast.Inspect(expression, func(node ast.Node) bool {
		if selector, isSelector := node.(*ast.SelectorExpr); isSelector {
			owner, isName := selector.X.(*ast.Ident)
			hasPackageName = hasPackageName || (isName && owner.Name == packageName)
		}
		return true
	})
	return hasPackageName
}

// isAllowed checks a part of an expression with everything in it. Whatever this list does not name is refused.
func isAllowed(part ast.Expr) bool {
	switch part := part.(type) {
	case *ast.BasicLit:
		return true
	case *ast.Ident:
		return slices.Contains(basicTypes, part.Name) || slices.Contains([]string{"true", "false", "nil"}, part.Name)
	case *ast.SelectorExpr:
		return isAllowedSelector(part)
	case *ast.CallExpr:
		return isAllowedFunction(part) && areAllowed(part.Args...)
	case *ast.CompositeLit:
		return areAllowed(part.Type) && areAllowed(part.Elts...)
	case *ast.KeyValueExpr:
		// the key can be the name of a field
		_, isFieldName := part.Key.(*ast.Ident)
		return (isFieldName || isAllowed(part.Key)) && isAllowed(part.Value)
	case *ast.UnaryExpr:
		return isAllowedOperator(part) && isAllowed(part.X)
	case *ast.BinaryExpr:
		return areAllowed(part.X, part.Y)
	case *ast.ParenExpr:
		return isAllowed(part.X)
	case *ast.StarExpr:
		return isAllowed(part.X)
	case *ast.IndexExpr:
		return areAllowed(part.X, part.Index)
	case *ast.IndexListExpr:
		return isAllowed(part.X) && areAllowed(part.Indices...)
	case *ast.SliceExpr:
		return areAllowed(part.X, part.Low, part.High, part.Max)
	case *ast.ArrayType:
		return areAllowed(part.Len, part.Elt)
	case *ast.MapType:
		return areAllowed(part.Key, part.Value)
	default:
		return false
	}
}

// areAllowed checks each part that the expression has.
func areAllowed(parts ...ast.Expr) bool {
	for _, part := range parts {
		if part != nil && !isAllowed(part) {
			return false
		}
	}
	return true
}

// isAllowedFunction checks what a call names: a function of Go, a type, or a longer expression. Only a call can name an
// empty context.
func isAllowedFunction(call *ast.CallExpr) bool {
	if name, isName := call.Fun.(*ast.Ident); isName {
		return slices.Contains(builtInFunctions, name.Name) || slices.Contains(basicTypes, name.Name)
	}
	return isEmptyContext(call) || isAllowed(call.Fun)
}

// isEmptyContext checks for context.Background() and context.TODO().
func isEmptyContext(call *ast.CallExpr) bool {
	selector, isSelector := call.Fun.(*ast.SelectorExpr)
	if !isSelector || len(call.Args) > 0 {
		return false
	}
	owner, isName := selector.X.(*ast.Ident)
	return isName && owner.Name == "context" && slices.Contains(emptyContexts, selector.Sel.Name)
}

// isAllowedSelector checks the package before a name. A longer expression is checked with everything in it.
func isAllowedSelector(selector *ast.SelectorExpr) bool {
	owner, isName := selector.X.(*ast.Ident)
	if !isName {
		return isAllowed(selector.X)
	}
	return owner.Name == packageName || (owner.Name == "time" && slices.Contains(durationConstants, selector.Sel.Name))
}

// isAllowedOperator checks an operator with one operand. An address can only be the one of a new value.
func isAllowedOperator(expression *ast.UnaryExpr) bool {
	if expression.Op == token.AND {
		_, isNewValue := expression.X.(*ast.CompositeLit)
		return isNewValue
	}
	return slices.Contains([]token.Token{token.NOT, token.ADD, token.SUB, token.XOR}, expression.Op)
}
