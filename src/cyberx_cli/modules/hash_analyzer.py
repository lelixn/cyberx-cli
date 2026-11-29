import hashlib
from pathlib import Path

SUPPORTED_ALGORITHMS = ("md5", "sha1", "sha256", "sha512")


def calculate_hash(
    file_path: str,
    algorithm: str = "sha256",
) -> str:
    """Calculate a file hash without loading the entire file into memory."""

    algorithm = algorithm.lower()

    if algorithm not in SUPPORTED_ALGORITHMS:
        raise ValueError(
            f"Unsupported algorithm: {algorithm}. "
            f"Supported: {', '.join(SUPPORTED_ALGORITHMS)}"
        )

    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError(f"File not found: {path}")

    if not path.is_file():
        raise ValueError("Path is not a regular file.")

    hasher = hashlib.new(algorithm)

    try:
        with path.open("rb") as file:
            for chunk in iter(lambda: file.read(1024 * 1024), b""):
                hasher.update(chunk)
    except OSError as exc:
        raise OSError(f"Unable to read file: {exc}") from exc

    return hasher.hexdigest()


def identify_hash(value: str) -> list[str]:
    """Identify likely hash algorithms based on hexadecimal length."""

    value = value.strip().lower()

    if not value or any(c not in "0123456789abcdef" for c in value):
        raise ValueError("Hash must contain only hexadecimal characters.")

    length_matches = {
        32: ["MD5"],
        40: ["SHA-1"],
        64: ["SHA-256"],
        128: ["SHA-512"],
    }

    return length_matches.get(len(value), [])


def verify_hash(
    file_path: str,
    expected_hash: str,
    algorithm: str = "sha256",
) -> bool:
    """Compare a file hash with an expected hash."""

    expected_hash = expected_hash.strip().lower()

    if not expected_hash:
        raise ValueError("Expected hash cannot be empty.")

    actual_hash = calculate_hash(file_path, algorithm)

    return actual_hash == expected_hash
