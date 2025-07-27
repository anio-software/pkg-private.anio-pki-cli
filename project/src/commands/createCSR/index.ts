import type {Args} from "#~src/simpleArgvParser.ts"
import type {PKI} from "#~src/PKI.ts"
import {
	loadPrivateKeyFromDisk,
	createCertificateSigningRequest
} from "@aniojs/node-openssl"
import fs from "node:fs"

export const requiredOptions: string[] = ["commonName", "privateKey", "outFile"]
export const maxOperands = 0

export async function runCommand(pki: PKI, {options}: Args) {
	const commonName = options.get("commonName")!
	const privateKeyPath = options.get("privateKey")!
	const privateKey = loadPrivateKeyFromDisk(privateKeyPath, {kind: "prompt"})

	const csr = createCertificateSigningRequest(privateKey, {
		distinguishedName: {
			...pki.distinguishedName,
			commonName
		},
		messageDigest: pki.messageDigest
	})

	fs.writeFileSync(options.get("outFile")!, csr)
}
