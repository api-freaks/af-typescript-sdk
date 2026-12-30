import type * as ApifreaksApi from "../../index.js";
/**
 * @example
 *     {
 *         apiKey: "apiKey",
 *         domainNames: ["domainNames"]
 *     }
 */
export interface BulkDomainAvailabilityCheckV2Request {
    /** Your API key */
    apiKey: string;
    /** Format of the response: json or xml. */
    format?: ApifreaksApi.BulkDomainAvailabilityCheckV2RequestFormat;
    /** Data source: dns (default) or whois. whois can also return expiry_date and domain_status, and the two sources can disagree on availability itself: a name dns reports as AVAILABLE can be UNAVAILABLE in whois. */
    source?: ApifreaksApi.BulkDomainAvailabilityCheckV2RequestSource;
    /** List of domain names to check. Maximum 100 domains per request. */
    domainNames: string[];
}
