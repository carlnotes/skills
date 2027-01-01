import type { LanguageRegistry } from "./languageImages"
export type PackageMetadata = {
	classNames: string[]
	namespacePrefixes: string[]
	registry: LanguageRegistry
	name: string
	version: string
	// Name what a program imports: the package, or the part of it that the check uses.
	module: string
	artifact: string
	minimum: string
}
export type ExampleInput = {
	mode: "example" | "removed" | "minimum" | "modifier"
	modifier?: "readonly" | "final"
	language?: "kotlin"
	expression?: string
	member?: string
}
export function languageSource(
	metadata: PackageMetadata,
	{ expression, member, language, modifier }: ExampleInput,
) {
	const name = JSON.stringify(member ?? "")
	const code = expression ?? ""
	switch (metadata.registry) {
		case "pypi":
			return [
				"import sys, json, importlib, glob, zipfile",
				// Unpack the wheels as an install does. Python can't import compiled code or google.protobuf from an archive.
				'for wheel in glob.glob("/proof/wheels/*.whl"):',
				' zipfile.ZipFile(wheel).extractall("/work/site")',
				'sys.path.insert(0, "/work/site")',
				"pkg=importlib.import_module(" + JSON.stringify(metadata.module) + ")",
				"try:",
				...(member
					? [
							" value=pkg",
							" for part in " + name + '.split("."):',
							"  value=getattr(value,part)",
							' print("true")',
							'except AttributeError: print("false")',
						]
					: [
							" value=(" + code + ")",
							" print(json.dumps(value,allow_nan=False))",
							'except Exception as ex: print("error:"+type(ex).__name__)',
						]),
			].join("\n")
		case "go":
			return goExample(metadata.module, code)
		case "cargo":
			return member
				? "use pkg::" + member.replaceAll(".", "::") + ';fn main(){println!("true");}'
				: "fn main(){let value=std::panic::catch_unwind(|| " +
						code +
						'); match value {Ok(v)=>println!("{:?}",v),Err(_)=>println!("error:Panic")}}'
		case "maven":
			if (language === "kotlin")
				return (
					"fun main(){try{val value:Any?=(" +
					code +
					');println(if(value is String) "\\"" + value + "\\"" else value)}catch(e:Exception){println("error:"+e.javaClass.simpleName)}}'
				)
			return javaExample(code, member && javaBinaryMember(metadata.classNames, member))
		case "nuget":
			return dotnetExample(code, member, metadata.artifact)
		case "composer":
			if (modifier)
				return (
					'<?php require "/proof/vendor/autoload.php"; echo json_encode((new ReflectionClass(str_replace(".","\\\\",' +
					name +
					")))->" +
					(modifier === "final" ? "isFinal" : "isReadOnly") +
					"());"
				)
			return (
				'<?php require "/proof/vendor/autoload.php"; ' +
				(member
					? "$name=" +
						name +
						';$parts=explode("::",$name);$class=str_replace(".","\\\\",$parts[0]);$yes=class_exists($class)||interface_exists($class);echo json_encode(count($parts)===1?$yes:($yes&&(method_exists($class,$parts[1])||defined($class."::".$parts[1]))));'
					: "try{echo json_encode(" +
						code +
						',JSON_THROW_ON_ERROR);}catch(Throwable $e){echo "error:".get_class($e);}')
			)
		case "rubygems":
			return [
				'require "json"',
				"require " + JSON.stringify(metadata.module),
				...(member
					? [
							"begin",
							" parts=" + name + '.split(".")',
							' require parts[0].split("::").map(&:downcase).join("/") if parts[0].include?("::") && !Object.const_defined?(parts[0])',
							' owner=parts[0].split("::").reduce(Object){|obj,key| obj.const_get(key,false)}',
							" puts JSON.generate(parts.length==1 || owner.respond_to?(parts[1]) || owner.method_defined?(parts[1]))",
							"rescue LoadError => error",
							' raise unless error.path == parts[0].split("::").map(&:downcase).join("/")',
							' puts "false"',
							"rescue NameError",
							' puts "false"',
							"end",
						]
					: [
							"begin",
							" puts JSON.generate(" + code + ")",
							"rescue StandardError => e",
							' puts "error:"+e.class.name',
							"end",
						]),
			].join("\n")
	}
}
// Print what one Go expression gives. Go lets a call with two results fill a function with two parameters, so a call
// that returns an error beside its value compiles only inside the second helper.
export function goExample(importPath: string, expression: string, helper = "result") {
	return `package main

import (
	"context"
	"encoding/json"
	"fmt"
	"time"

	pkg ${JSON.stringify(importPath)}
)

var _ = context.Background
var _ time.Duration

func main() {
	defer func() {
		if recover() != nil {
			fmt.Print("error:Panic")
		}
	}()
	${helper}(${expression})
}

func result[T any](value T) {
	// a call can return nothing but an error
	if err, isError := any(&value).(*error); isError {
		resultAndError[any](nil, *err)
		return
	}
	show(recorded(value))
}

func resultAndError[T any](value T, err error) {
	both := map[string]any{"error": err != nil, "value": recorded(value)}
	if err != nil {
		both["message"] = err.Error()
	}
	show(both)
}

// recorded keeps the type of a value that JSON can't hold, holds empty or makes long.
func recorded(value any) any {
	text, err := json.Marshal(value)
	if err != nil || string(text) == "{}" || len(text) > 256 {
		return map[string]string{"type": fmt.Sprintf("%T", value)}
	}
	return json.RawMessage(text)
}

func show(value any) {
	text, err := json.Marshal(value)
	if err != nil {
		panic(err)
	}
	fmt.Print(string(text))
}
`
}

// Map a source-level nested type to the binary name actually shipped in this JAR.
function javaBinaryMember(classNames: string[], member: string) {
	const [owner, field] = member.split("::")
	const matches = classNames.filter((name) => name.replaceAll("$", ".") === owner)
	if (matches.length > 1) throw Error("Ambiguous JAR class")
	if (!matches.length) return member
	return field ? matches[0] + "::" + field : matches[0]!
}

function javaExample(code: string, member?: string) {
	const probe = member
		? "String[] p=" +
			JSON.stringify(member) +
			'.split("::");try { Class<?> c=Class.forName(p[0],false,Proof.class.getClassLoader());boolean found=p.length==1;for(var m:c.getMethods())found|=m.getName().equals(p[p.length-1]);for(var f:c.getFields())found|=f.getName().equals(p[p.length-1]);System.out.print(found);}catch(ClassNotFoundException e){System.out.print(false);}'
		: "try{Object value=(" +
			code +
			');System.out.print(value instanceof String ? "\\\"" + value + "\\\"" : value);}catch(Exception e){System.out.print("error:"+e.getClass().getSimpleName());}'
	return "public class Proof { public static void main(String[] args) throws Exception {" + probe + "}}"
}
function dotnetExample(code: string, member: string | undefined, artifact: string) {
	const probe = member
		? "var p=" +
			JSON.stringify(member) +
			'.Split("::");var dll=Assembly.LoadFrom(' +
			JSON.stringify("/proof/assemblies/" + artifact) +
			');bool found=dll.GetExportedTypes().Any(t=>t.FullName.Split((char)96)[0]==p[0]&&(p.Length==1||t.GetMember(p[1],BindingFlags.Public|BindingFlags.Instance|BindingFlags.Static).Length>0));Console.Write(found?"true":"false");'
		: "try{Console.Write(System.Text.Json.JsonSerializer.Serialize(" +
			code +
			'));}catch(Exception e){Console.Write("error:"+e.GetType().Name);}'
	return "using System;using System.Linq;using System.Reflection;class Proof{static void Main(){" + probe + "}}"
}
