import type * as ApifreaksApi from "../../index.js";
/**
 * @example
 *     {
 *         apiKey: "apiKey",
 *         emailData: [{
 *                 email: "email"
 *             }]
 *     }
 */
export interface BulkEmailValidateV2Request {
    /** Your API key */
    apiKey: string;
    /** Response format: json or xml. Any other value returns a 406. */
    format?: ApifreaksApi.BulkEmailValidateV2RequestFormat;
    /** Entries to check, from 1 to 100 per request. A null entry, or an entry with a missing or blank `email`, rejects the whole request with a 400. */
    emailData: BulkEmailValidateV2Request.EmailData.Item[];
}
export declare namespace BulkEmailValidateV2Request {
    type EmailData = EmailData.Item[];
    namespace EmailData {
        /**
         * One email entry in the bulk request.
         */
        interface Item {
            /** The email address to check. A malformed address is not an error: it returns a 200 with `validSyntax` set to `false`. */
            email: string;
            /** Optional label for record tracking, returned with the result. */
            name?: string | undefined;
            /** Optional IP address, IPv4 or IPv6, for geolocation and security data. Recommended: without it the risk score has no IP reputation in it. */
            ip?: string | undefined;
        }
    }
}
