import ipaddress
from dataclasses import asdict, is_dataclass
from urllib.parse import urlparse

from cyberx_cli.modules.dns_lookup import lookup_dns
from cyberx_cli.modules.ip_intelligence import classify_ip
from cyberx_cli.modules.report_engine import create_report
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

    # Direct IP classification or DNS resolution
    try:
        direct_ip = ipaddress.ip_address(hostname)
        ip_results.append(serialize_ip_result(classify_ip(str(direct_ip))))

    except ValueError:
        dns_results = lookup_dns(hostname, "ALL")

        addresses = dns_results.get("records", {}).get("A", []) + dns_results.get(
            "records", {}
        ).get("AAAA", [])

        # Remove duplicates while preserving order
        addresses = list(dict.fromkeys(addresses))

        for address in addresses:
            try:
                ip_result = classify_ip(address)
                ip_results.append(serialize_ip_result(ip_result))
            except ValueError:
                continue

    findings = []

    # Convert URL findings into standardized findings
    for item in url_analysis.get("findings", []):
        lowered = item.lower()

        if "no suspicious patterns" in lowered:
            severity = "INFO"
        elif any(word in lowered for word in ("phishing", "malicious", "dangerous")):
            severity = "HIGH"
        else:
            severity = "LOW"

        findings.append(
            {
                "title": "URL Analysis",
                "description": item,
                "severity": severity,
                "module": "URL Scanner",
            }
        )

    # Convert IP findings
    for ip_result in ip_results:
        for item in ip_result.get("findings", []):
            lowered = item.lower()

            if any(word in lowered for word in ("loopback", "private", "reserved")):
                severity = "INFO"
            elif any(word in lowered for word in ("suspicious", "malicious")):
                severity = "HIGH"
            else:
                severity = "INFO"

            findings.append(
                {
                    "title": (f"IP Analysis: {ip_result.get('address', 'Unknown')}"),
                    "description": item,
                    "severity": severity,
                    "module": "IP Intelligence",
                }
            )

    # DNS informational finding
    if dns_results:
        findings.append(
            {
                "title": "DNS Resolution",
                "description": f"DNS records retrieved for {hostname}.",
                "severity": "INFO",
                "module": "DNS Lookup",
            }
        )

    # Create the standardized report OUTSIDE the DNS conditional
    report = create_report(
        target=normalized_target,
        scan_type="Unified Scan",
        findings=findings,
        metadata={
            "hostname": hostname,
        },
    )

    # Preserve the original Unified Scan structure
    report["hostname"] = hostname
    report["modules"] = {
        "url_analysis": url_analysis,
        "dns_analysis": dns_results,
        "ip_analysis": ip_results,
    }

    return report
