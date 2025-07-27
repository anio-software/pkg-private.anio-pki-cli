export type Args = {
	flags: Set<string>
	options: Map<string, string>
	operands: string[]
}

export function simpleArgvParser(
	processArgv: string[]
): Args {
	const argv = processArgv.slice(2)
	const flags: Set<string> = new Set()
	const options: Map<string, string> = new Map()
	const operands: string[] = []

	while (argv.length) {
		const arg = argv.shift()

		if (typeof arg === "undefined") break

		if (arg.startsWith("--")) {
			const optionName = arg.slice(2)

			if (!argv.length) {
				throw new Error(`${optionName}: value required.`)
			}

			options.set(optionName, argv.shift()!)
		} else if (arg.startsWith("-")) {
			flags.add(arg.slice(1))
		} else {
			operands.push(arg)
		}
	}

	return {flags, options, operands}
}

