import hashlib

import pytest

from cyberx_cli.modules.hash_analyzer import (
    calculate_hash,
    identify_hash,
    verify_hash,
)


def test_sha256(tmp_path):
    file = tmp_path / "sample.txt"
    file.write_text("CyberX", encoding="utf-8")

    result = calculate_hash(str(file), "sha256")

    expected = hashlib.sha256(b"CyberX").hexdigest()

    assert result == expected


def test_sha512(tmp_path):
    file = tmp_path / "sample.txt"
    file.write_text("CyberX", encoding="utf-8")

    result = calculate_hash(str(file), "sha512")

    expected = hashlib.sha512(b"CyberX").hexdigest()

    assert result == expected


def test_md5(tmp_path):
    file = tmp_path / "sample.txt"
    file.write_text("CyberX", encoding="utf-8")

    result = calculate_hash(str(file), "md5")

    expected = hashlib.md5(b"CyberX").hexdigest()

    assert result == expected


def test_verify_matching_hash(tmp_path):
    file = tmp_path / "sample.txt"
    file.write_text("CyberX", encoding="utf-8")

    expected = hashlib.sha256(b"CyberX").hexdigest()

    assert verify_hash(str(file), expected) is True


def test_verify_mismatching_hash(tmp_path):
    file = tmp_path / "sample.txt"
    file.write_text("CyberX", encoding="utf-8")

    assert verify_hash(str(file), "invalid-hash") is False


def test_identify_sha256():
    value = hashlib.sha256(b"CyberX").hexdigest()

    assert identify_hash(value) == ["SHA-256"]


def test_identify_md5():
    value = hashlib.md5(b"CyberX").hexdigest()

    assert identify_hash(value) == ["MD5"]


def test_identify_invalid():
    with pytest.raises(ValueError):
        identify_hash("not-a-hash")


def test_missing_file():
    with pytest.raises(FileNotFoundError):
        calculate_hash("nonexistent-file.txt")
