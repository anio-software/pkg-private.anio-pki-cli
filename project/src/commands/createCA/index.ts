import type {Args} from "#~src/simpleArgvParser.ts"
import type {PKI} from "#~src/PKI.ts"
import {
	loadPrivateKeyFromDisk,
	type SignedCertificate,
	createCA
} from "@aniojs/node-openssl"
import {readFileStringSync} from "@anio-software/pkg.node-fs"

export const requiredOptions: string[] = ["caDir", "privateKey", "certificate"]
export const maxOperands = 0

export async function runCommand(pki: PKI, {options}: Args) {
	const certificate = readFileStringSync(options.get("certificate")!) as SignedCertificate

	createCA(options.get("caDir")!, {
		certificate,
		privateKey: loadPrivateKeyFromDisk(options.get("privateKey")!)
	})
}
