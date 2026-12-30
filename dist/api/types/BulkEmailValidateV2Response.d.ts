/**
 * Wrapper with one result per entry.
 */
export interface BulkEmailValidateV2Response {
    /** Array of results, one per entry, in the same order as the request. Each has the same fields as the Email Checker API response. */
    emailResponse: BulkEmailValidateV2Response.EmailResponse.Item[];
}
export declare namespace BulkEmailValidateV2Response {
    type EmailResponse = EmailResponse.Item[];
    namespace EmailResponse {
        /**
         * Validation result for one email address.
         */
        interface Item {
            /** Whether the validation finished. `false` when it could not be completed, for example on a timeout. The response is then still a 200, without `riskScore` and `riskLevel`. */
            success: boolean;
            /** The email address submitted for validation, as sent. */
            email: string;
            /** The label sent in the request. Returned only when a `name` was sent. */
            name?: string | undefined;
            /** Deliverability assessment, always one of five values. `valid`: the mail server accepted the mailbox. `accept_all`: the server accepted the address, but the domain accepts every address, so the mailbox itself is unconfirmed. `invalid`: the address cannot receive mail. `risky`: the mailbox exists but delivery is likely to fail. `unknown`: no definite answer could be obtained, for example when the server asked to try again later or would not talk to the verifier. */
            status: Item.Status;
            /** Whether the address is well-formed (RFC 5322). When `false`, `status` is always `invalid` and `reason` is `invalid_email` or `invalid_domain`. */
            validSyntax: boolean;
            /** A fixed code for the outcome, always present. Branch on it rather than showing it to people. `accepted_email`: the mailbox was accepted, with status `valid`, or `accept_all` when the domain is catch-all. `rejected_email`: the mail server rejected the mailbox, status `invalid`. `invalid_email`: the address is malformed, for example a doubled @ sign, a space or a trailing dot, status `invalid`. `invalid_domain`: the domain is not a real domain name, has no MX record or accepts no mail, status `invalid`. `mailbox_full`: the mailbox is full, status `risky`. `greylisted`: the server asked the verifier to try again later, status `unknown`, and a later check often succeeds. `unavailable_smtp`: the mail server would not talk to the verifier, status `unknown`. `timeout`: the check could not finish in time. With status `unknown`, try the address again. With status `accept_all`, the domain accepts mail but the mailbox could not be confirmed in time, for example at a catch-all free provider such as Yahoo, and checking again shortly after usually gives `valid` or `invalid`. `unknown`: the outcome could not be determined, status `unknown`. */
            reason: Item.Reason;
            /** A sentence for the outcome, meant for display. Left out when `status` is `valid`. The wording may change, so base logic on `status` and `reason`, not on this text. */
            message?: string | undefined;
            /** How risky it is to accept this address, from 0 (lowest risk) to 100 (highest). It combines the verification result, the domain's reputation (disposable, spam, alias service, free provider), whether it is a role account and, if `ip` is sent, the reputation of that IP address. Left out when `success` is `false`: treat a missing score as unknown, not as low risk. */
            riskScore?: number | undefined;
            /** Band for `riskScore`, sent exactly when `riskScore` is. Branch on this rather than on fixed score numbers, since the cut-offs may be tuned. `low`: 0 to 29. `medium`: 30 to 69. `high`: 70 to 100. */
            riskLevel?: Item.RiskLevel | undefined;
            /** Domain of the email address, with its reputation flags. */
            domain?: Item.Domain | undefined;
            /** Mailbox-level signals. Left out for a malformed address. */
            account?: Item.Account | undefined;
            /** DNS records of the email domain. Left out when the domain publishes neither an MX nor an A record, and for a malformed address. */
            dns?: Item.Dns | undefined;
            /** The IP address sent in the request. Returned only when an `ip` was sent. */
            ip?: string | undefined;
            /** Geolocation and security data for the IP address. Returned only when an `ip` was sent. An invalid or reserved IP returns only `validIpAddress`, set to `false`. */
            address?: Item.Address | undefined;
        }
        namespace Item {
            /** Deliverability assessment, always one of five values. `valid`: the mail server accepted the mailbox. `accept_all`: the server accepted the address, but the domain accepts every address, so the mailbox itself is unconfirmed. `invalid`: the address cannot receive mail. `risky`: the mailbox exists but delivery is likely to fail. `unknown`: no definite answer could be obtained, for example when the server asked to try again later or would not talk to the verifier. */
            const Status: {
                readonly Valid: "valid";
                readonly AcceptAll: "accept_all";
                readonly Invalid: "invalid";
                readonly Risky: "risky";
                readonly Unknown: "unknown";
            };
            type Status = (typeof Status)[keyof typeof Status];
            /** A fixed code for the outcome, always present. Branch on it rather than showing it to people. `accepted_email`: the mailbox was accepted, with status `valid`, or `accept_all` when the domain is catch-all. `rejected_email`: the mail server rejected the mailbox, status `invalid`. `invalid_email`: the address is malformed, for example a doubled @ sign, a space or a trailing dot, status `invalid`. `invalid_domain`: the domain is not a real domain name, has no MX record or accepts no mail, status `invalid`. `mailbox_full`: the mailbox is full, status `risky`. `greylisted`: the server asked the verifier to try again later, status `unknown`, and a later check often succeeds. `unavailable_smtp`: the mail server would not talk to the verifier, status `unknown`. `timeout`: the check could not finish in time. With status `unknown`, try the address again. With status `accept_all`, the domain accepts mail but the mailbox could not be confirmed in time, for example at a catch-all free provider such as Yahoo, and checking again shortly after usually gives `valid` or `invalid`. `unknown`: the outcome could not be determined, status `unknown`. */
            const Reason: {
                readonly AcceptedEmail: "accepted_email";
                readonly RejectedEmail: "rejected_email";
                readonly InvalidEmail: "invalid_email";
                readonly InvalidDomain: "invalid_domain";
                readonly MailboxFull: "mailbox_full";
                readonly Greylisted: "greylisted";
                readonly UnavailableSmtp: "unavailable_smtp";
                readonly Timeout: "timeout";
                readonly Unknown: "unknown";
            };
            type Reason = (typeof Reason)[keyof typeof Reason];
            /** Band for `riskScore`, sent exactly when `riskScore` is. Branch on this rather than on fixed score numbers, since the cut-offs may be tuned. `low`: 0 to 29. `medium`: 30 to 69. `high`: 70 to 100. */
            const RiskLevel: {
                readonly Low: "low";
                readonly Medium: "medium";
                readonly High: "high";
            };
            type RiskLevel = (typeof RiskLevel)[keyof typeof RiskLevel];
            /**
             * Domain of the email address, with its reputation flags.
             */
            interface Domain {
                /** Domain part of the email address. */
                name: string;
                /** Whether the domain resolves and is set up for mail. */
                validDomain: boolean;
                /** Whether the domain belongs to a known temporary or disposable email provider. Left out when no domain can be read from the address. */
                disposable?: boolean | undefined;
                /** Whether the domain is listed in spam databases. Left out when no domain can be read from the address. */
                spam?: boolean | undefined;
                /** Whether the domain is a free or consumer email provider. Left out when no domain can be read from the address. */
                free?: boolean | undefined;
                /** Whether the domain is an alias service, for example duck.com, SimpleLogin or addy.io, that forwards mail to a real, lasting inbox under a different address. An alias domain is not reported as `disposable`. */
                alias: boolean;
                /** Returned only when `alias` is `true`. `free`: anyone can create aliases at this service for free. `premium`: the service needs a paid plan for aliases, or offers both free and paid plans. */
                aliasType?: Domain.AliasType | undefined;
            }
            namespace Domain {
                /** Returned only when `alias` is `true`. `free`: anyone can create aliases at this service for free. `premium`: the service needs a paid plan for aliases, or offers both free and paid plans. */
                const AliasType: {
                    readonly Free: "free";
                    readonly Premium: "premium";
                };
                type AliasType = (typeof AliasType)[keyof typeof AliasType];
            }
            /**
             * Mailbox-level signals. Left out for a malformed address.
             */
            interface Account {
                /** Whether the address is role-based, for example `admin@`, `support@`, `sales@`, `info@` or `contact@`. */
                role: boolean;
                /** Whether the mailbox is full. Returned only when the mail server response makes it clear. */
                fullMailBox?: boolean | undefined;
            }
            /**
             * DNS records of the email domain. Left out when the domain publishes neither an MX nor an A record, and for a malformed address.
             */
            interface Dns {
                /** Every mail host at the domain's lowest MX preference, not just one. Hostnames keep their trailing dot. `["."]` means the domain publishes a null MX and accepts no mail at all. Left out when the domain has no MX record: check `aRecord` in that case. */
                mxRecord?: string[] | undefined;
                /** IPv4 addresses from the A records of the domain. Returned when the domain has no MX record but does resolve. */
                aRecord?: string[] | undefined;
            }
            /**
             * Geolocation and security data for the IP address. Returned only when an `ip` was sent. An invalid or reserved IP returns only `validIpAddress`, set to `false`.
             */
            interface Address {
                /** Whether the IP address was recognized by the geolocation provider. `false` for an invalid or reserved IP, which is still a 200 response. */
                validIpAddress?: boolean | undefined;
                /** Geolocation data for the IP address. */
                location?: Address.Location | undefined;
                /** Threat and anonymity profile of the IP address. */
                security?: Address.Security | undefined;
            }
            namespace Address {
                /**
                 * Geolocation data for the IP address.
                 */
                interface Location {
                    /** City or municipality of the IP address. */
                    city?: string | undefined;
                    /** District, neighborhood or sub-municipal division. Not included for every IP. */
                    district?: string | undefined;
                    /** Postal or ZIP code of the location. */
                    zipcode?: string | undefined;
                    /** State, province or first-level administrative division. */
                    state_prov?: string | undefined;
                    /** Common country name in English. */
                    country_name?: string | undefined;
                    /** Official country name. */
                    country_name_official?: string | undefined;
                    /** Two-letter country code (ISO 3166-1 alpha-2). */
                    country_code2?: string | undefined;
                    /** Three-letter country code (ISO 3166-1 alpha-3). */
                    country_code3?: string | undefined;
                    /** Continent name. */
                    continent_name?: string | undefined;
                    /** Two-letter continent code. */
                    continent_code?: string | undefined;
                    /** Precision radius of the geolocation. Not included for every IP. */
                    accuracy_radius?: string | undefined;
                    /** Confidence in the geolocation accuracy. Not included for every IP. */
                    confidence?: string | undefined;
                    /** Whether the country is a member of the European Union. */
                    is_eu?: boolean | undefined;
                }
                /**
                 * Threat and anonymity profile of the IP address.
                 */
                interface Security {
                    /** Risk score of the IP address. Higher values mean higher security risk. */
                    threat_score?: number | undefined;
                    /** Whether the IP address is routed through the Tor network. */
                    is_tor?: boolean | undefined;
                    /** Whether the IP address operates as a proxy server. */
                    is_proxy?: boolean | undefined;
                    /** Type of proxy, for example `VPN`, `HTTP` or `SOCKS`. Included only when `is_proxy` is `true`, and not for every proxy. */
                    proxy_type?: string | undefined;
                    /** Service operating the proxy. Included only when `is_proxy` is `true`. */
                    proxy_provider?: string | undefined;
                    /** Whether the IP address hides the identity of its user. */
                    is_anonymous?: boolean | undefined;
                    /** Whether the IP address is a confirmed malicious source. */
                    is_known_attacker?: boolean | undefined;
                    /** Whether the IP address is associated with sending spam. */
                    is_spam?: boolean | undefined;
                    /** Whether the IP address belongs to a bot network. */
                    is_bot?: boolean | undefined;
                    /** Whether the IP address belongs to a cloud provider. */
                    is_cloud_provider?: boolean | undefined;
                    /** Name of the cloud or hosting provider. An empty string when there is none. */
                    cloud_provider?: string | undefined;
                }
            }
        }
    }
}
