import ts from "typescript"
import { isImportOfPackage } from "./renderSkillFiles"

// Accept only a single required input, optionally annotated as a string.
function isStoredValueParameter(parameter: ts.ParameterDeclaration) {
	return (
		ts.isIdentifier(parameter.name) &&
		!parameter.initializer &&
		!parameter.dotDotDotToken &&
		!parameter.questionToken &&
		(!parameter.type || parameter.type.kind === ts.SyntaxKind.StringKeyword)
	)
}

// Return the names that the imports of one package bind.
function packageBindings(file: ts.SourceFile, packageName: string) {
	return file.statements.filter(ts.isImportDeclaration).flatMap((statement) => {
		const importPath = (statement.moduleSpecifier as ts.StringLiteral).text
		const clause = statement.importClause
		if (!clause || !isImportOfPackage({ packageName, importPath })) return []
		const bindings = clause.namedBindings
		const names = !bindings
			? []
			: ts.isNamespaceImport(bindings)
				? [bindings.name]
				: bindings.elements.map((e) => e.name)
		return [clause.name, ...names].flatMap((name) => (name ? [name.text] : []))
	})
}

// Refuse computed property tricks, alternate imports and unconditional throws.
export function validateSkillProgram(code: string, packageName: string, reader = false) {
	const file = ts.createSourceFile("case.ts", code, ts.ScriptTarget.Latest, true)
	const names = new Set<string>()
	const interfaceNames = new Set<string>()
	const imported = new Set<string>()
	const used = new Set<string>()
	const globals = new Set([
		"JSON",
		"Object",
		"Array",
		"Boolean",
		"Number",
		"String",
		"URL",
		"URLSearchParams",
		"Request",
		"Response",
		"Headers",
		"FormData",
		"Map",
		"Set",
		"Promise",
		"Uint8Array",
		"Infinity",
		"NaN",
		"undefined",
		"Error",
		"TypeError",
		"RegExp",
		"TextEncoder",
		"TextDecoder",
		"Symbol",
		"BigInt",
		"unknown",
	])
	function visit(node: ts.Node) {
		if (ts.isInterfaceDeclaration(node)) interfaceNames.add(node.name.text)
		if (ts.isImportClause(node) && node.name) imported.add(node.name.text)
		if (ts.isImportSpecifier(node) || ts.isNamespaceImport(node)) imported.add(node.name.text)
		if (
			ts.isVariableDeclaration(node) ||
			ts.isParameter(node) ||
			ts.isBindingElement(node) ||
			ts.isFunctionDeclaration(node) ||
			ts.isTypeAliasDeclaration(node) ||
			ts.isTypeParameterDeclaration(node)
		) {
			if (node.name && ts.isIdentifier(node.name)) names.add(node.name.text)
		}
		ts.forEachChild(node, visit)
	}
	visit(file)
	function inspect(node: ts.Node, depth = 0) {
		if (ts.isIdentifier(node)) {
			const parent = node.parent
			// An interface provides no value binding, including inside runtime examples.
			const label =
				(ts.isInterfaceDeclaration(parent) && parent.name === node) ||
				(ts.isTypeReferenceNode(parent) && parent.typeName === node && interfaceNames.has(node.text)) ||
				(ts.isPropertyAccessExpression(parent) && parent.name === node) ||
				// Treat the right side of a qualified type as a member, keeping the receiver bound.
				(ts.isQualifiedName(parent) && parent.right === node) ||
				(ts.isPropertyAssignment(parent) && parent.name === node) ||
				ts.isImportSpecifier(parent) ||
				ts.isImportClause(parent) ||
				ts.isNamespaceImport(parent) ||
				(ts.isPropertySignature(parent) && parent.name === node)
			if (!label) {
				if (!globals.has(node.text) && !names.has(node.text) && !imported.has(node.text))
					throw Error("Unknown binding")
				used.add(node.text)
			}
		}
		if (
			(ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) ||
			node.kind === ts.SyntaxKind.ThisKeyword ||
			node.kind === ts.SyntaxKind.SuperKeyword ||
			ts.isClassDeclaration(node) ||
			ts.isClassExpression(node) ||
			ts.isWithStatement(node) ||
			ts.isLabeledStatement(node)
		)
			throw Error("Invalid program")
		if (
			ts.isExportAssignment(node) &&
			!(
				ts.isArrowFunction(node.expression) &&
				node.expression.parameters.length === (reader ? 1 : 0) &&
				(!reader || isStoredValueParameter(node.expression.parameters[0]!)) &&
				node.expression.modifiers?.some((mod) => mod.kind === ts.SyntaxKind.AsyncKeyword)
			)
		)
			throw Error("Expected one async example")
		if (
			ts.isReturnStatement(node) &&
			node.expression &&
			ts.isLiteralExpression(node.expression) &&
			ts.isBlock(node.parent) &&
			ts.isArrowFunction(node.parent.parent) &&
			ts.isExportAssignment(node.parent.parent.parent)
		)
			throw Error("Constant observation")
		if (
			depth > 48 ||
			(ts.isElementAccessExpression(node) && !ts.isNumericLiteral(node.argumentExpression)) ||
			ts.isImportEqualsDeclaration(node) ||
			ts.isImportTypeNode(node) ||
			ts.isMetaProperty(node) ||
			ts.isExportDeclaration(node) ||
			ts.isComputedPropertyName(node) ||
			ts.isRegularExpressionLiteral(node) ||
			ts.isDecorator(node) ||
			(ts.isThrowStatement(node) && !ts.isStringLiteral(node.expression)) ||
			(ts.isIdentifier(node) &&
				/^(?:constructor|prototype|process|eval|require|fetch|globalThis|Bun|console)$/.test(node.text))
		)
			throw Error("Unsafe expression")
		ts.forEachChild(node, (child) => inspect(child, depth + 1))
	}
	inspect(file)
	// A peer only helps the checked package, so its names do not count.
	if (!packageBindings(file, packageName).some((binding) => used.has(binding))) throw Error("Unused package")
}
