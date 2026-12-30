export type DomainAvailabilitySuggestionsV2Response = 
/**
 * Returned when `sug` is anything but `true`: availability for the queried domain only, no suggestions. */
{
    domain: string;
    availability: "AVAILABLE" | "UNAVAILABLE" | "UNKNOWN";
    lifecycle_stage?: ("registered" | "expired" | "redemption" | "pending_delete" | "restricted") | undefined;
    expiry_date?: string | undefined;
    domain_status?: string[] | undefined;
    message?: string | undefined;
}
/**
 * Returned when `sug` is omitted or `true`: the suggested domains. */
 | {
    domain_available_response: {
        domain: string;
        availability: "AVAILABLE" | "UNAVAILABLE" | "UNKNOWN";
        lifecycle_stage?: ("registered" | "expired" | "redemption" | "pending_delete" | "restricted") | undefined;
        expiry_date?: string | undefined;
        domain_status?: string[] | undefined;
        message?: string | undefined;
    }[];
};
