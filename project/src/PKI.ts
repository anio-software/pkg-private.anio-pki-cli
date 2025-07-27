import type {
	DistinguishedName,
	DistinguishedNamePolicy,
	MessageDigest,
	x509Extensions
} from "@aniojs/node-openssl"

export type PKI = {
	distinguishedName: DistinguishedName
	distinguishedNamePolicy: DistinguishedNamePolicy

	messageDigest: MessageDigest

	templates: Record<string, {
		x509Extensions: x509Extensions
		validityInDays: number
	}>
}
