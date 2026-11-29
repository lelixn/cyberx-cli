import dns.exception
import dns.resolver

SUPPORTED_RECORDS = (
    "A",
    "AAAA",
    "MX",
    "NS",
    "TXT",
    "CNAME",
    "SOA",
    "SRV",
)


def lookup_dns(domain: str, record_type: str = "ALL") -> dict:
    domain = domain.strip().rstrip(".").lower()
    record_type = record_type.upper()

    if not domain:
        raise ValueError("Domain cannot be empty.")

    if record_type != "ALL" and record_type not in SUPPORTED_RECORDS:
        raise ValueError(
            f"Unsupported record type. Supported: {', '.join(SUPPORTED_RECORDS)}"
        )

    records_to_query = SUPPORTED_RECORDS if record_type == "ALL" else (record_type,)

    resolver = dns.resolver.Resolver()
    results = {}

    for record in records_to_query:
        try:
            answers = resolver.resolve(
                domain,
                record,
                lifetime=3,
            )

            results[record] = [answer.to_text() for answer in answers]

        except dns.resolver.NoAnswer:
            results[record] = []

        except (
            dns.resolver.NXDOMAIN,
            dns.resolver.NoNameservers,
            dns.exception.Timeout,
        ):
            results[record] = []

        except dns.exception.DNSException:
            results[record] = []

    return {
        "domain": domain,
        "records": results,
    }
