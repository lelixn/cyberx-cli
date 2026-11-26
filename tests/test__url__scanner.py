
import pytest

from cyberx_cli.modules.url_scanner import scan_url


def test_safe_example_url():
    result = scan_url("https://example.com")

    assert result.score == 0
    assert result.risk_level == "LOW"


def test_http_protocol_detection():
    result = scan_url("http://example.com")

    assert result.score == 10
    assert "Uses HTTP instead of encrypted HTTPS." in result.findings


def test_ip_address_detection():
    result = scan_url("https://192.0.2.1")

    assert result.score == 20
    assert result.risk_level == "MEDIUM"


def test_suspicious_keywords():
    result = scan_url("https://example.com/verify-account")

    assert result.score == 10
    assert result.risk_level == "LOW"


def test_url_shortener_detection():
    result = scan_url("https://bit.ly/example")

    assert result.score == 20
    assert result.risk_level == "MEDIUM"


def test_punycode_detection():
    result = scan_url("https://xn--e1afmkfd.xn--p1ai")

    assert "Hostname contains Punycode encoding." in result.findings


@pytest.mark.parametrize(
    "url",
    [
        "",
        "example.com",
        "ftp://example.com",
        "https://",
        "https://example.com:invalid",
    ],
)
def test_invalid_urls(url):
    with pytest.raises(ValueError):
        scan_url(url)
