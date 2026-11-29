import ipaddress
from dataclasses import asdict, is_dataclass
from datetime import UTC, datetime
from urllib.parse import urlparse

from cyberx_cli.modules.dns_lookup import lookup_dns
from cyberx_cli.modules.ip_intelligence import classify_ip
from cyberx_cli.modules.url_scanner import scan_url


def serialize_ip_result(result) -> dict:
    if is_dataclass(result) and not isinstance(result, type):
        return asdict(result)

    return vars(result)


def normalize_target(target: str) -> str:
    target = target.strip()

    if not target:
        raise ValueError("Target cannot be empty.")

    if "://" not in target:
        target = f"https://{target}"

    parsed = urlparse(target)

    if parsed.scheme not in ("http", "https"):
        raise ValueError("Only HTTP and HTTPS targets are supported.")

    if not parsed.hostname:
        raise ValueError("Invalid URL or hostname.")

    try:
        _ = parsed.port
    except ValueError as exc:
        raise ValueError(f"Invalid target: {exc}") from exc

    return target


def run_unified_scan(target: str) -> dict:
    normalized_target = normalize_target(target)
    parsed = urlparse(normalized_target)
    hostname = parsed.hostname

    if not hostname:
        raise ValueError("Could not extract hostname.")

    # URL analysis
    url_result = scan_url(normalized_target)

    url_analysis = {
        "original_url": url_result.original_url,
        "hostname": url_result.hostname,
        "scheme": url_result.scheme,
        "score": url_result.score,
        "risk_level": url_result.risk_level,
        "findings": url_result.findings,
        "errors": url_result.errors,
    }

    ip_results = []
    dns_results = {}

    # If the target is already an IP, classify it directly.
    try:
        direct_ip = ipaddress.ip_address(hostname)

        ip_results.append(serialize_ip_result(classify_ip(str(direct_ip))))

    except ValueError:
        # Otherwise, perform DNS analysis.
        dns_result = lookup_dns(hostname, "ALL")
        dns_results = dns_result

        addresses = dns_result.get("records", {}).get("A", []) + dns_result.get(
            "records", {}
        ).get("AAAA", [])

        # Remove duplicates while preserving order.
        addresses = list(dict.fromkeys(addresses))

        for address in addresses:
            try:
                ip_results.append(serialize_ip_result(classify_ip(address)))
            except ValueError:
                continue

    return {
        "tool": "CyberX CLI",
        "scan_type": "Unified Scan",
        "target": normalized_target,
        "hostname": hostname,
        "timestamp": datetime.now(UTC).isoformat(),
        "modules": {
            "url_analysis": url_analysis,
            "dns_analysis": dns_results,
            "ip_analysis": ip_results,
        },
    }
