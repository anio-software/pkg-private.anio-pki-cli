import type {Args} from "#~src/simpleArgvParser.ts"
import type {PKI} from "#~src/PKI.ts"
import {revokeCertificate} from "@aniojs/node-openssl"

export const requiredOptions: string[] = ["ca", "serial"]
export const maxOperands = 0

export async function runCommand(pki: PKI, {options}: Args) {
	revokeCertificate({
		homeDir: options.get("ca")!
	}, options.get("serial")!, "unspecified", pki.messageDigest)
}
