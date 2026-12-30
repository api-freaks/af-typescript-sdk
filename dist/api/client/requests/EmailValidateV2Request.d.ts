import type * as ApifreaksApi from "../../index.js";
/**
 * @example
 *     {
 *         apiKey: "apiKey",
 *         email: "email"
 *     }
 */
export interface EmailValidateV2Request {
    /** Your API key */
    apiKey: string;
    /** Response format: json or xml. Any other value returns a 406. */
    format?: ApifreaksApi.EmailValidateV2RequestFormat;
    /** The email address to check. A malformed address is not an error: it returns a 200 with `validSyntax` set to `false`. */
    email: string;
    /** Optional label for record tracking, returned with the result. */
    name?: string;
    /** Optional IP address, IPv4 or IPv6, for geolocation and security data. Recommended: without it the risk score has no IP reputation in it. */
    ip?: string;
}
