import pytest

from cyberx_cli.modules.ip_intelligence import classify_ip


def test_public_ipv4():
    result = classify_ip("8.8.8.8")

    assert result.version == 4
    assert result.classification == "PUBLIC"
    assert result.is_global is True


def test_private_ipv4():
    result = classify_ip("192.168.1.1")

    assert result.classification == "PRIVATE"
    assert result.is_private is True


def test_loopback_ipv4():
    result = classify_ip("127.0.0.1")

    assert result.classification == "LOOPBACK"
    assert result.is_loopback is True


def test_public_ipv6():
    result = classify_ip("2001:4860:4860::8888")

    assert result.version == 6
    assert result.classification == "PUBLIC"


def test_link_local_ipv4():
    result = classify_ip("169.254.1.1")

    assert result.classification == "LINK-LOCAL"
    assert result.is_link_local is True


def test_multicast_ipv4():
    result = classify_ip("224.0.0.1")

    assert result.classification == "MULTICAST"
    assert result.is_multicast is True


@pytest.mark.parametrize(
    "address",
    [
        "",
        "not-an-ip",
        "999.999.999.999",
        "example.com",
    ],
)
def test_invalid_ip(address):
    with pytest.raises(ValueError):
        classify_ip(address)
