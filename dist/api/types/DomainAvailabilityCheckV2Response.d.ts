export interface DomainAvailabilityCheckV2Response {
    /** The domain that was checked. Internationalised names are returned in Punycode. */
    domain: string;
    /** AVAILABLE: the domain can be registered. UNAVAILABLE: it cannot. UNKNOWN: availability could not be determined. */
    availability: DomainAvailabilityCheckV2Response.Availability;
    /** Where an UNAVAILABLE domain is in its lifecycle. Absent when availability is AVAILABLE or UNKNOWN. `expired`, `redemption` and `pending_delete` are reported only with `source=whois`. */
    lifecycle_stage?: DomainAvailabilityCheckV2Response.LifecycleStage | undefined;
    /** Expiry date (YYYY-MM-DD) from the live WHOIS record, or the registry date when the registrar gives none. Left out when the record has none. Only with `source=whois`. */
    expiry_date?: string | undefined;
    /** Status codes from the registrar and the registry together, in lowercase, for example clienttransferprohibited, redemptionperiod or pendingdelete. Left out when the record has none. Only with `source=whois`. */
    domain_status?: string[] | undefined;
    /** Restricted is returned when the registry WHOIS reports the name as reserved or blocked. */
    message?: string | undefined;
}
export declare namespace DomainAvailabilityCheckV2Response {
    /** AVAILABLE: the domain can be registered. UNAVAILABLE: it cannot. UNKNOWN: availability could not be determined. */
    const Availability: {
        readonly Available: "AVAILABLE";
        readonly Unavailable: "UNAVAILABLE";
        readonly Unknown: "UNKNOWN";
    };
    type Availability = (typeof Availability)[keyof typeof Availability];
    /** Where an UNAVAILABLE domain is in its lifecycle. Absent when availability is AVAILABLE or UNKNOWN. `expired`, `redemption` and `pending_delete` are reported only with `source=whois`. */
    const LifecycleStage: {
        readonly Registered: "registered";
        readonly Expired: "expired";
        readonly Redemption: "redemption";
        readonly PendingDelete: "pending_delete";
        readonly Restricted: "restricted";
    };
    type LifecycleStage = (typeof LifecycleStage)[keyof typeof LifecycleStage];
}
