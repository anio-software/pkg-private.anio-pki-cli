import {
	simpleArgvParser,
	type Args
} from "#~src/simpleArgvParser.ts"
import {_runCommand} from "#~src/_runCommand.ts"
import {getPKIJSONFileContents} from "./getPKIJSONFileContents.ts"
import {readFileJSON} from "@anio-software/pkg.node-fs"

export async function main() {
	const args = simpleArgvParser(process.argv)

	if (!args.operands.length) {
		throw new Error(`Need at least 1 operand (the command to run).`)
	}

	const newArgs: Args = {
		flags: args.flags,
		options: args.options,
		operands: args.operands.slice(1)
	}

	if (args.operands[0] === "createPKIJSONFile") {
		if (!args.options.has("orgName")) {
			throw new Error(`--orgName is required.`)
		} else if (!args.options.has("countryName")) {
			throw new Error(`--countryName is required.`)
		}

		process.stdout.write(getPKIJSONFileContents(
			args.options.get("orgName")!,
			args.options.get("countryName")!
		) + "\n")

		return
	}

	let pki: any = undefined

	if (newArgs.options.has("pki")) {
		pki = await readFileJSON(newArgs.options.get("pki")!)
	} else if ("ANIO_PKI" in process.env && process.env["ANIO_PKI"]) {
		pki = await readFileJSON(process.env["ANIO_PKI"])
	} else {
		throw new Error(`Specify --pki or set environment variable 'ANIO_PKI'.`)
	}

	try {
		await _runCommand(pki, args.operands[0], newArgs)
	} catch (e) {
		if (e instanceof Error) {
			process.stderr.write(`${e.message}\n`)
		} else {
			process.stderr.write(`an unknown error occurred.\n`)
		}

		process.exitCode = 1
	}
}

await main()
