// how the public checker records what an example gave, and what a Go call gave beside its value
import type { SkillEntry } from "./packageSkills"

// what an example gave before the release, after it, and with the correction
type ExampleObservations = Pick<Extract<SkillEntry["check"], { mode: "example" }>, "before" | "after" | "corrected">

// what a Go call gave: whether it returned an error, the error's text and the value
type GoResult = { error: boolean; message?: string; value: unknown }

/**
 * Returns what a Go call with a value and an error gave. Returns undefined for any other observation.
 */
export function toGoResult(observation: string): GoResult | undefined {
	const recordedValue = toRecordedValue(observation)

	// leave out a value of the package that has a field named error
	const isGoResult =
		typeof recordedValue === "object" &&
		recordedValue !== null &&
		"value" in recordedValue &&
		"error" in recordedValue &&
		typeof recordedValue.error === "boolean"
	return isGoResult ? (recordedValue as GoResult) : undefined
}

/**
 * Returns an observed value as the checker writes it, which is compact JSON with sorted keys. Returns any other text
 * unchanged.
 */
export function toRecordedObservation(observation: string): string {
	const recordedValue = toRecordedValue(observation)
	return recordedValue === undefined ? observation : `value:${JSON.stringify(recordedValue, sortObjectKeys)}`
}

// read the JSON of an observed value. an error, a diagnostic and a text that is no JSON have none
function toRecordedValue(observation: string): unknown {
	try {
		return observation.startsWith("value:") ? JSON.parse(observation.slice("value:".length)) : undefined
	} catch {
		return undefined
	}
}

function sortObjectKeys(_key: string, value: unknown): unknown {
	const isObject = typeof value === "object" && value !== null && !Array.isArray(value)
	return isObject ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => (a < b ? -1 : 1))) : value
}

/**
 * Checks the observations of a Go example. A call that returns an error has failed, as an exception does elsewhere.
 */
export function checkGoObservations({ before, after, corrected }: ExampleObservations): void {
	for (const observation of [before, after, corrected]) {
		const isJson = toRecordedValue(observation) !== undefined
		if (observation.startsWith("value:") && (!isJson || observation !== toRecordedObservation(observation))) {
			throw Error("Write an observed value as compact JSON")
		}
	}

	// the call worked before the release and works again with the correction
	if (toGoResult(before)?.error || toGoResult(corrected)?.error) {
		throw Error("Expect a change and a working correction")
	}
}
