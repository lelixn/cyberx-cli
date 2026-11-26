
import ipaddress
import re
from dataclasses import dataclass, field
from urllib.parse import urlsplit


SHORTENER_DOMAINS = {
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "is.gd",
    "cutt.ly",
    "rebrand.ly",
    "shorturl.at",
}

SUSPICIOUS_KEYWORDS = {
    "verify",
    "account",
    "password",
    "login",
    "signin",
    "secure",
    "wallet",
    "banking",
    "credential",
    "confirm",
    "suspended",
}

URL_PATTERN = re.compile(r"^[a-zA-Z][a-zA-Z0-9+.-]*://")

@dataclass
class ScanResult:
    original_url: str
    hostname: str
    scheme: str
    score: int = 0
    findings: list[str] = field(default_factory=list)
    errors: list[str] = field(default_factory=list)

    @property
    def risk_level(self) -> str:
        if self.score >= 50:
            return "HIGH"
        if self.score >= 20:
            return "MEDIUM"
        return "LOW"


def scan_url(url: str) -> ScanResult:
    """Analyze a URL using local heuristic checks."""

    raw_url = url.strip()

    if not raw_url or any(ord(c) < 32 for c in raw_url):
        raise ValueError("URL is empty or contains control characters.")

    if not URL_PATTERN.match(raw_url):
        raise ValueError(
            "Provide a complete URL including http:// or https://"
        )

    try:
        parsed = urlsplit(raw_url)
        hostname = parsed.hostname
        scheme = parsed.scheme.lower()

        # Accessing port also validates malformed port values.
        _ = parsed.port

    except ValueError as exc:
        raise ValueError(f"Invalid URL: {exc}") from exc

    if scheme not in {"http", "https"}:
        raise ValueError("Only HTTP and HTTPS URLs are supported.")

    if not hostname:
        raise ValueError("URL does not contain a valid hostname.")

    try:
        hostname_ascii = hostname.encode("idna").decode("ascii").lower()
    except UnicodeError as exc:
        raise ValueError("Invalid internationalized hostname.") from exc

    result = ScanResult(
        original_url=raw_url,
        hostname=hostname_ascii,
        scheme=scheme,
    )

    def flag(points: int, message: str) -> None:
        result.score += points
        result.findings.append(message)

    # 1. Non-HTTPS connection
    if scheme == "http":
        flag(10, "Uses HTTP instead of encrypted HTTPS.")

    # 2. Embedded username or password
    if parsed.username is not None or parsed.password is not None:
        flag(25, "URL contains embedded user credentials.")

    # 3. IP address instead of domain
    try:
        ipaddress.ip_address(hostname_ascii)
        flag(20, "Uses an IP address instead of a domain name.")
    except ValueError:
        pass

    # 4. Punycode / internationalized domain
    if "xn--" in hostname_ascii:
        flag(25, "Hostname contains Punycode encoding.")

    # 5. URL shortener
    if hostname_ascii in SHORTENER_DOMAINS:
        flag(20, "Uses a recognized URL shortening service.")

    # 6. Excessively long hostname
    if len(hostname_ascii) > 60:
        flag(10, "Hostname is unusually long.")

    # 7. Excessive subdomains
    if len(hostname_ascii.split(".")) > 4:
        flag(10, "Hostname contains many subdomain levels.")

    # 8. Suspicious keywords
    searchable = f"{hostname_ascii} {parsed.path} {parsed.query}".lower()

    matched = sorted(
        word for word in SUSPICIOUS_KEYWORDS
        if re.search(rf"(?<![a-z0-9]){re.escape(word)}(?![a-z0-9])", searchable)
    )

    if matched:
        flag(
            min(20, len(matched) * 5),
            "Contains potentially sensitive keywords: "
            + ", ".join(matched),
        )

    result.score = min(result.score, 100)

    if not result.findings:
        result.findings.append(
            "No suspicious patterns were detected by local checks."
        )

    return result
