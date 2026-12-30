import type * as ApifreaksApi from "../../index.js";
/**
 * @example
 *     {
 *         apiKey: "apiKey",
 *         domain: "domain"
 *     }
 */
export interface DomainAvailabilitySuggestionsV2Request {
    /** Your API key */
    apiKey: string;
    /** Format of the response: json or xml. */
    format?: ApifreaksApi.DomainAvailabilitySuggestionsV2RequestFormat;
    /** Domain name to check and build suggestions from. Uppercase letters and surrounding spaces are accepted. A full URL or subdomain is reduced to the registrable domain, and internationalised names are returned in Punycode. */
    domain: string;
    /** Data source: dns (default) or whois. The value must be lowercase. whois can also return expiry_date and domain_status, and the two sources can disagree on availability itself: a name dns reports as AVAILABLE can be UNAVAILABLE in whois. */
    source?: ApifreaksApi.DomainAvailabilitySuggestionsV2RequestSource;
    /** Omit it, or send true, to get an array of suggested domains. Any other value (false, 0, an empty string) returns a single result for exactly the given domain. */
    sug?: boolean;
    /** Number of suggestions, a whole number from 1 to 100. At least 5 are returned for lower values. 0, negative, decimal or non-numeric values and values over 100 return 400. */
    count?: number;
}
