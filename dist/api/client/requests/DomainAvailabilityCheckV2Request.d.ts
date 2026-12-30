import type * as ApifreaksApi from "../../index.js";
/**
 * @example
 *     {
 *         apiKey: "apiKey",
 *         domain: "domain"
 *     }
 */
export interface DomainAvailabilityCheckV2Request {
    /** Your API key */
    apiKey: string;
    /** Format of the response: json or xml. */
    format?: ApifreaksApi.DomainAvailabilityCheckV2RequestFormat;
    /** Domain name to check. Uppercase letters and surrounding spaces are accepted. A full URL or subdomain is reduced to the registrable domain, and internationalised names are returned in Punycode. */
    domain: string;
    /** Data source: dns (default) or whois. The value must be lowercase. whois can also return expiry_date and domain_status, and the two sources can disagree on availability itself: a name dns reports as AVAILABLE can be UNAVAILABLE in whois. */
    source?: ApifreaksApi.DomainAvailabilityCheckV2RequestSource;
}
