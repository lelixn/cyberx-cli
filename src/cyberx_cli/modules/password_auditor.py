import math
import re
import secrets
import string

COMMON_PASSWORDS = {
    "password",
    "password123",
    "123456",
    "123456789",
    "12345678",
    "qwerty",
    "qwerty123",
    "admin",
    "admin123",
    "letmein",
    "welcome",
    "iloveyou",
    "abc123",
    "111111",
    "1234567890",
}


def analyze_password(password: str) -> dict:
    if not password:
        raise ValueError("Password cannot be empty.")

    length = len(password)

    categories = {
        "lowercase": any(c.islower() for c in password),
        "uppercase": any(c.isupper() for c in password),
        "digits": any(c.isdigit() for c in password),
        "symbols": any(not c.isalnum() for c in password),
    }

    pool_size = 0

    if categories["lowercase"]:
        pool_size += 26
    if categories["uppercase"]:
        pool_size += 26
    if categories["digits"]:
        pool_size += 10
    if categories["symbols"]:
        pool_size += 32

    entropy = length * math.log2(pool_size) if pool_size else 0

    score = 0
    warnings = []

    if length >= 8:
        score += 1
    if length >= 12:
        score += 1
    if length >= 16:
        score += 1
    if length >= 20:
        score += 1

    if sum(categories.values()) >= 2:
        score += 1
    if sum(categories.values()) >= 3:
        score += 1
    if sum(categories.values()) == 4:
        score += 1

    if password.lower() in COMMON_PASSWORDS:
        score = 0
        warnings.append("Password matches a known common password.")

    if re.search(r"(.)\1{2,}", password):
        warnings.append("Contains repeated characters.")

    if re.search(
        r"(0123|1234|2345|3456|4567|5678|6789|7890|abcd|bcde|cdef|qwerty)",
        password.lower(),
    ):
        warnings.append("Contains a predictable sequence.")

    if length < 8:
        warnings.append("Password is shorter than 8 characters.")

    if length < 12:
        warnings.append("Consider using at least 12 characters.")

    if score <= 1:
        strength = "WEAK"
    elif score <= 3:
        strength = "MODERATE"
    elif score <= 5:
        strength = "STRONG"
    else:
        strength = "VERY STRONG"

    return {
        "length": length,
        "categories": categories,
        "entropy": round(entropy, 2),
        "score": score,
        "strength": strength,
        "warnings": warnings,
    }


def generate_password(length: int = 20) -> str:
    if length < 8:
        raise ValueError("Password length must be at least 8.")

    if length > 128:
        raise ValueError("Password length cannot exceed 128.")

    alphabet = string.ascii_letters + string.digits + string.punctuation

    while True:
        password = "".join(secrets.choice(alphabet) for _ in range(length))

        if (
            any(c.islower() for c in password)
            and any(c.isupper() for c in password)
            and any(c.isdigit() for c in password)
            and any(c in string.punctuation for c in password)
        ):
            return password
