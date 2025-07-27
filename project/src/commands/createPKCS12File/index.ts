import type {Args} from "#~src/simpleArgvParser.ts"
import type {PKI} from "#~src/PKI.ts"
import {
	loadPrivateKeyFromDisk,
	type SignedCertificate,
	createPKCS12File
} from "@aniojs/node-openssl"
import {readFileStringSync} from "@anio-software/pkg.node-fs"

export const requiredOptions: string[] = ["certificate", "privateKey", "outFile"]
export const maxOperands = 0

export async function runCommand(pki: PKI, {options}: Args) {
	const certificate = readFileStringSync(
		options.get("certificate")!
	) as SignedCertificate

	createPKCS12File(
		certificate,
		loadPrivateKeyFromDisk(options.get("privateKey")!),
		options.get("outFile")!
	)
}
