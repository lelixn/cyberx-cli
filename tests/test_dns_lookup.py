from unittest.mock import MagicMock, patch

import pytest

from cyberx_cli.modules.dns_lookup import lookup_dns


def test_empty_domain():
    with pytest.raises(ValueError):
        lookup_dns("")


def test_unsupported_record():
    with pytest.raises(ValueError):
        lookup_dns("example.com", "INVALID")


@patch("cyberx_cli.modules.dns_lookup.dns.resolver.Resolver")
def test_a_record_lookup(mock_resolver):
    resolver_instance = mock_resolver.return_value

    answer = MagicMock()
    answer.to_text.return_value = "93.184.216.34"

    resolver_instance.resolve.return_value = [answer]

    result = lookup_dns("example.com", "A")

    assert result["domain"] == "example.com"
    assert result["records"]["A"] == ["93.184.216.34"]


@patch("cyberx_cli.modules.dns_lookup.dns.resolver.Resolver")
def test_no_answer(mock_resolver):
    import dns.resolver

    resolver_instance = mock_resolver.return_value
    resolver_instance.resolve.side_effect = dns.resolver.NoAnswer

    result = lookup_dns("example.com", "MX")

    assert result["records"]["MX"] == []


@patch("cyberx_cli.modules.dns_lookup.dns.resolver.Resolver")
def test_domain_normalization(mock_resolver):
    resolver_instance = mock_resolver.return_value

    answer = MagicMock()
    answer.to_text.return_value = "93.184.216.34"

    resolver_instance.resolve.return_value = [answer]

    result = lookup_dns(" EXAMPLE.COM. ", "A")

    assert result["domain"] == "example.com"
