import type {PKI} from "#~src/PKI.ts"
import {
	getRootCAX509Extensions,
	getIntermediateCAClientAuthX509Extensions,
	getLeafCertificateClientAUthX509Extensions
} from "@aniojs/node-openssl/template"

export function getPKIJSONFileContents(orgName: string, countryName: string) {
	const templates: PKI["templates"] = {}

	templates["rootCA"] = {
		x509Extensions: getRootCAX509Extensions(),
		validityInDays: 3650
	}

	templates["clientAuthSubCA"] = {
		x509Extensions: getIntermediateCAClientAuthX509Extensions(),
		validityInDays: 1825
	}

	templates["clientAuthCert"] = {
		x509Extensions: getLeafCertificateClientAUthX509Extensions(),
		validityInDays: 365
	}

	const pki: PKI = {
		distinguishedName: {
			organizationName: orgName,
			countryName
		},

		distinguishedNamePolicy: {
			organizationName: "match",
			countryName: "match",
			commonName: "supplied"
		},

		messageDigest: "sha384",
		templates
	}

	return JSON.stringify(pki, null, 4)
}
