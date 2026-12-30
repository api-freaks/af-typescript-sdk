export interface BulkDomainAvailabilityCheckV2Response {
    /** One result per distinct entry, in no guaranteed order. */
    bulk_domain_availability_response: BulkDomainAvailabilityCheckV2Response.BulkDomainAvailabilityResponse.Item[];
}
export declare namespace BulkDomainAvailabilityCheckV2Response {
    type BulkDomainAvailabilityResponse = BulkDomainAvailabilityResponse.Item[];
    namespace BulkDomainAvailabilityResponse {
        interface Item {
            /** The registrable domain that was checked, in lowercase, which can differ from the text sent. Internationalised names are returned in Punycode. */
            domain: string;
            /** AVAILABLE: the domain can be registered. UNAVAILABLE: it cannot. UNKNOWN: availability could not be determined. */
            availability: Item.Availability;
            /** Where an UNAVAILABLE domain is in its lifecycle. Absent when availability is AVAILABLE or UNKNOWN. `expired`, `redemption` and `pending_delete` are reported only with `source=whois`. */
            lifecycle_stage?: Item.LifecycleStage | undefined;
            /** Expiry date (YYYY-MM-DD) from the live WHOIS record, or the registry date when the registrar gives none. Left out when the record has none. Only with `source=whois`. */
            expiry_date?: string | undefined;
            /** Status codes from the registrar and the registry together, in lowercase, for example clienttransferprohibited, redemptionperiod or pendingdelete. Left out when the record has none. Only with `source=whois`. */
            domain_status?: string[] | undefined;
            /** Whether this domain was processed. false goes with availability UNKNOWN. */
            status: boolean;
            /** Why the domain could not be checked, or Restricted for a restricted domain. Left out otherwise. */
            message?: string | undefined;
        }
        namespace Item {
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
    }
}
