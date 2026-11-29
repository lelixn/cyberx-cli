from unittest.mock import patch

import pytest

from cyberx_cli.modules.port_scanner import (
    check_port,
    validate_target,
)


def test_valid_ipv4():
    assert validate_target("127.0.0.1") == "127.0.0.1"


def test_valid_hostname():
    assert validate_target("localhost") == "localhost"


def test_empty_target():
    with pytest.raises(ValueError):
        validate_target("")


def test_invalid_hostname():
    with pytest.raises(ValueError):
        validate_target("-invalid-.com")


def test_invalid_port():
    with pytest.raises(ValueError):
        check_port("localhost", 70000)


def test_invalid_timeout():
    with pytest.raises(ValueError):
        check_port("localhost", 80, 5)


@patch("cyberx_cli.modules.port_scanner.socket.create_connection")
def test_open_port(mock_connection):
    mock_connection.return_value.__enter__.return_value = None

    result = check_port("localhost", 80)

    assert result["status"] == "OPEN"


@patch("cyberx_cli.modules.port_scanner.socket.create_connection")
def test_closed_port(mock_connection):
    mock_connection.side_effect = OSError

    result = check_port("localhost", 80)

    assert result["status"] == "CLOSED"


@patch("cyberx_cli.modules.port_scanner.socket.create_connection")
def test_timeout(mock_connection):
    import socket

    mock_connection.side_effect = socket.timeout

    result = check_port("localhost", 80)

    assert result["status"] == "TIMEOUT"
