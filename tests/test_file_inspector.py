from pathlib import Path

import pytest

from cyberx_cli.modules.file_inspector import (
    calculate_entropy,
    detect_signature,
    inspect_file,
)


def test_detect_png():
    assert detect_signature(b"\x89PNG\r\n\x1a\n") == "PNG image"


def test_detect_pdf():
    assert detect_signature(b"%PDF-1.7") == "PDF document"


def test_detect_elf():
    assert detect_signature(b"\x7fELF") == "ELF executable"


def test_detect_unknown():
    assert detect_signature(b"randomdata") == "Unknown"


def test_entropy_empty():
    assert calculate_entropy(b"") == 0.0


def test_entropy_uniform():
    assert calculate_entropy(b"aaaaaaaa") == 0.0


def test_entropy_varied():
    result = calculate_entropy(bytes(range(256)))
    assert result == 8.0


def test_inspect_file(tmp_path: Path):
    file = tmp_path / "sample.txt"
    file.write_bytes(b"CyberX File Inspector test")

    result = inspect_file(str(file))

    assert result["name"] == "sample.txt"
    assert result["size_bytes"] == 26
    assert result["extension"] == ".txt"
    assert result["hashes"]["sha256"]
    assert result["signature"] == "Unknown"


def test_missing_file(tmp_path: Path):
    missing = tmp_path / "missing.txt"

    with pytest.raises(FileNotFoundError):
        inspect_file(str(missing))


def test_directory_rejected(tmp_path: Path):
    with pytest.raises(ValueError):
        inspect_file(str(tmp_path))
