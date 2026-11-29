import hashlib
import math
import mimetypes
from collections import Counter
from pathlib import Path

FILE_SIGNATURES = [
    (b"\x89PNG\r\n\x1a\n", "PNG image"),
    (b"\xff\xd8\xff", "JPEG image"),
    (b"GIF87a", "GIF image"),
    (b"GIF89a", "GIF image"),
    (b"%PDF-", "PDF document"),
    (b"PK\x03\x04", "ZIP archive / ZIP-based format"),
    (b"\x1f\x8b", "GZIP archive"),
    (b"Rar!\x1a\x07", "RAR archive"),
    (b"7z\xbc\xaf\x27\x1c", "7-Zip archive"),
    (b"\x00\x00\x00\x18ftyp", "ISO BMFF media"),
    (b"ftyp", "ISO BMFF media"),
    (b"\x7fELF", "ELF executable"),
    (b"MZ", "Windows PE / DOS executable"),
    (b"\xca\xfe\xba\xbe", "Java class / Mach-O universal"),
    (b"\xce\xfa\xed\xfe", "Mach-O executable"),
    (b"\xcf\xfa\xed\xfe", "Mach-O executable"),
    (b"\xfe\xed\xfa\xce", "Mach-O executable"),
    (b"\xfe\xed\xfa\xcf", "Mach-O executable"),
    (b"SQLite format 3\x00", "SQLite database"),
    (b"BM", "BMP image"),
    (b"RIFF", "RIFF container"),
]


def detect_signature(header: bytes) -> str:
    for signature, description in FILE_SIGNATURES:
        if header.startswith(signature):
            return description

    if len(header) >= 12 and header[8:12] == b"WEBP":
        return "WebP image"

    return "Unknown"


def calculate_entropy(data: bytes) -> float:
    if not data:
        return 0.0

    counts = Counter(data)
    total = len(data)

    entropy = -sum(
        (count / total) * math.log2(count / total) for count in counts.values()
    )

    return round(entropy, 4)


def inspect_file(file_path: str) -> dict:
    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError(f"File not found: {file_path}")

    if not path.is_file():
        raise ValueError("The provided path is not a file.")

    md5 = hashlib.md5()
    sha1 = hashlib.sha1()
    sha256 = hashlib.sha256()

    entropy_data = bytearray()
    header = b""
    file_size = 0

    with path.open("rb") as file:
        header = file.read(32)
        file.seek(0)

        while True:
            chunk = file.read(1024 * 1024)

            if not chunk:
                break

            file_size += len(chunk)

            md5.update(chunk)
            sha1.update(chunk)
            sha256.update(chunk)

            entropy_data.extend(chunk)

    mime_type, _ = mimetypes.guess_type(path.name)

    return {
        "name": path.name,
        "path": str(path.resolve()),
        "size_bytes": file_size,
        "extension": path.suffix.lower() or "None",
        "mime_type": mime_type or "Unknown",
        "signature": detect_signature(header),
        "entropy": calculate_entropy(bytes(entropy_data)),
        "hashes": {
            "md5": md5.hexdigest(),
            "sha1": sha1.hexdigest(),
            "sha256": sha256.hexdigest(),
        },
    }
