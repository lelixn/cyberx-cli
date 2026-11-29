from unittest.mock import patch

import pytest

from cyberx_cli.modules.unified_scan import normalize_target


def test_normalize_domain():
    assert normalize_target("example.com") == "https://example.com"


def test_normalize_http():
    assert normalize_target("http://example.com") == "http://example.com"


def test_normalize_https():
    assert normalize_target("https://example.com") == "https://example.com"


def test_empty_target():
    with pytest.raises(ValueError):
        normalize_target("")


def test_invalid_scheme():
    with pytest.raises(ValueError):
        normalize_target("ftp://example.com")


def test_invalid_port():
    with pytest.raises(ValueError):
        normalize_target("https://example.com:99999")


@patch("cyberx_cli.modules.unified_scan.classify_ip")
@patch("cyberx_cli.modules.unified_scan.lookup_dns")
@patch("cyberx_cli.modules.unified_scan.scan_url")
def test_unified_scan(mock_url, mock_dns, mock_ip):
    from cyberx_cli.modules.unified_scan import run_unified_scan

    mock_url.return_value = type(
        "MockURLResult",
        (),
        {
            "original_url": "https://example.com",
            "hostname": "example.com",
            "scheme": "https",
            "score": 0,
            "risk_level": "LOW",
            "findings": [],
            "errors": [],
        },
    )()

    mock_dns.return_value = {
        "domain": "example.com",
        "records": {
            "A": ["192.0.2.1"],
            "AAAA": [],
        },
    }

    mock_ip.return_value = type(
        "MockIPResult",
        (),
        {
            "address": "192.0.2.1",
            "version": 4,
            "classification": "RESERVED",
            "is_global": False,
            "is_private": False,
            "is_loopback": False,
            "is_link_local": False,
            "is_multicast": False,
            "is_reserved": True,
            "is_unspecified": False,
            "reverse_dns": None,
            "findings": ["Reserved address"],
        },
    )()

    result = run_unified_scan("example.com")

    assert result["hostname"] == "example.com"
    assert result["modules"]["url_analysis"]["score"] == 0
    assert len(result["modules"]["ip_analysis"]) == 1


@patch("cyberx_cli.modules.unified_scan.scan_url")
@patch("cyberx_cli.modules.unified_scan.classify_ip")
def test_direct_ip_scan(mock_ip, mock_url):
    from cyberx_cli.modules.unified_scan import run_unified_scan

    mock_url.return_value = type(
        "MockURLResult",
        (),
        {
            "original_url": "https://127.0.0.1",
            "hostname": "127.0.0.1",
            "scheme": "https",
            "score": 20,
            "risk_level": "MEDIUM",
            "findings": ["Uses an IP address"],
            "errors": [],
        },
    )()

    mock_ip.return_value = type(
        "MockIPResult",
        (),
        {
            "address": "127.0.0.1",
            "version": 4,
            "classification": "LOOPBACK",
            "is_global": False,
            "is_private": True,
            "is_loopback": True,
            "is_link_local": False,
            "is_multicast": False,
            "is_reserved": False,
            "is_unspecified": False,
            "reverse_dns": None,
            "findings": ["Loopback address"],
        },
    )()

    result = run_unified_scan("127.0.0.1")

    assert result["hostname"] == "127.0.0.1"
    assert len(result["modules"]["ip_analysis"]) == 1
    assert result["modules"]["dns_analysis"] == {}
