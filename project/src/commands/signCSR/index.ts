import type {Args} from "#~src/simpleArgvParser.ts"
import type {PKI} from "#~src/PKI.ts"
import {
	loadPrivateKeyFromDisk,
	signCertificateSigningRequest,
	type CertificateSigningRequest,
	type SignCertificateSigningRequestOptions
} from "@aniojs/node-openssl"
import {readFileStringSync} from "@anio-software/pkg.node-fs"
import fs from "node:fs"

export const requiredOptions: string[] = ["template", "csr", "outFile"]
export const maxOperands = 0

export async function runCommand(pki: PKI, {options}: Args) {
	const requestedTemplate = options.get("template")!

	if (!(requestedTemplate in pki.templates)) {
		throw new Error(`Unknown template '${requestedTemplate}'.`)
	}

	const template = pki.templates[requestedTemplate]
	const csr = readFileStringSync(options.get("csr")!) as CertificateSigningRequest;
	const signOptions: SignCertificateSigningRequestOptions = {
		distinguishedNamePolicy: pki.distinguishedNamePolicy,
		messageDigest: pki.messageDigest,
		validityInDays: template.validityInDays,
		x509Extensions: template.x509Extensions
	}

	let certificate = ""

	if (options.has("selfSign")) {
		const privateKey = loadPrivateKeyFromDisk(options.get("selfSign")!, {kind: "prompt"})

		certificate = signCertificateSigningRequest(csr, signOptions, privateKey).certificate
	} else if (options.has("signingCA")) {
		certificate = signCertificateSigningRequest(csr, signOptions, {
			homeDir: options.get("signingCA")!
		}).certificate
	}

	fs.writeFileSync(options.get("outFile")!, certificate)
}
