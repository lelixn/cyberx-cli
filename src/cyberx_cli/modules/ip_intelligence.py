import ipaddress
from dataclasses import dataclass, field


@dataclass
class IPResult:
    address: str
    version: int
    classification: str
    is_global: bool
    is_private: bool
    is_loopback: bool
    is_link_local: bool
    is_multicast: bool
    is_reserved: bool
    is_unspecified: bool
    reverse_dns: str | None = None
    findings: list[str] = field(default_factory=list)


def classify_ip(address: str) -> IPResult:
    """Validate and classify an IPv4 or IPv6 address locally."""

    try:
        ip = ipaddress.ip_address(address.strip())
    except ValueError as exc:
        raise ValueError("Invalid IPv4 or IPv6 address.") from exc

    if ip.is_loopback:
        classification = "LOOPBACK"
    elif ip.is_link_local:
        classification = "LINK-LOCAL"
    elif ip.is_multicast:
        classification = "MULTICAST"
    elif ip.is_unspecified:
        classification = "UNSPECIFIED"
    elif ip.is_reserved:
        classification = "RESERVED"
    elif ip.is_private:
        classification = "PRIVATE"
    elif ip.is_global:
        classification = "PUBLIC"
    else:
        classification = "SPECIAL"

    findings = []

    if ip.is_global:
        findings.append("Address is classified as globally reachable.")
    elif ip.is_private:
        findings.append("Address is classified as private.")
    elif ip.is_loopback:
        findings.append("Address is a loopback address.")
    elif ip.is_link_local:
        findings.append("Address is link-local.")
    elif ip.is_multicast:
        findings.append("Address is multicast.")
    elif ip.is_unspecified:
        findings.append("Address is unspecified.")
    elif ip.is_reserved:
        findings.append("Address belongs to a reserved range.")
    else:
        findings.append("Address belongs to a special-use range.")

    return IPResult(
        address=str(ip),
        version=ip.version,
        classification=classification,
        is_global=ip.is_global,
        is_private=ip.is_private,
        is_loopback=ip.is_loopback,
        is_link_local=ip.is_link_local,
        is_multicast=ip.is_multicast,
        is_reserved=ip.is_reserved,
        is_unspecified=ip.is_unspecified,
        findings=findings,
    )


def reverse_dns_lookup(address: str) -> str | None:
    """Perform an optional reverse DNS lookup."""

    import socket

    try:
        hostname, _, _ = socket.gethostbyaddr(address)
        return hostname
    except (socket.herror, socket.gaierror, TimeoutError, OSError):
        return None
