import type {Args} from "#~src/simpleArgvParser.ts"
import type {PKI} from "#~src/PKI.ts"
import {
	createPrivateKey,
	type PrivateKeyPassphraseSource
} from "@aniojs/node-openssl"
import fs from "node:fs"

export const requiredOptions: string[] = ["outFile"]
export const maxOperands = 0

export async function runCommand(pki: PKI, {flags, options}: Args) {
	if (options.has("rsa") && options.has("ecdsa")) {
		throw new Error(`Cannot specify --rsa and --ecdsa.`)
	}

	const pkPassphraseSource: PrivateKeyPassphraseSource = flags.has("unencrypted") ? "none" : {
		kind: "prompt"
	}

	let privateKey = ""

	if (options.has("rsa")) {
		const rsaKeySize = parseInt(options.get("rsa")!, 10)

		if (rsaKeySize !== 2048 && rsaKeySize !== 4096) {
			throw new Error(`Invalid RSA key size.`)
		}

		privateKey = createPrivateKey({
			type: "rsa",
			keySize: rsaKeySize
		}, pkPassphraseSource).value
	} else if (options.has("ecdsa")) {
		const ecdsaCurve = options.get("ecdsa")!

		if (!["secp384r1"].includes(ecdsaCurve)) {
			throw new Error(`Invalid ecdsa curve.`)
		}

		privateKey = createPrivateKey({
			type: "ecdsa",
			curve: "secp384r1"
		}, pkPassphraseSource).value
	}

	fs.writeFileSync(
		options.get("outFile")!, privateKey, {
			mode: 0o600
		}
	)

	fs.chmodSync(options.get("outFile")!, 0o600)
}
