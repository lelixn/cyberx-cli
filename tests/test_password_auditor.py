from cyberx_cli.modules.password_auditor import (
    analyze_password,
    generate_password,
)


def test_password_analysis():
    result = analyze_password("Abc!123xyz")
    assert result["length"] == 10
    assert result["entropy"] > 0


def test_common_password():
    result = analyze_password("password123")
    assert result["strength"] == "WEAK"
    assert "Password matches a known common password." in result["warnings"]


def test_short_password_warning():
    result = analyze_password("Ab1!")
    assert any("shorter than 8" in w for w in result["warnings"])


def test_repeated_characters():
    result = analyze_password("AAAAbc123!xyz")
    assert any("repeated" in w for w in result["warnings"])


def test_sequence_detection():
    result = analyze_password("Abc1234!xyz")
    assert any("sequence" in w for w in result["warnings"])


def test_generate_password():
    password = generate_password(24)

    assert len(password) == 24
    assert any(c.islower() for c in password)
    assert any(c.isupper() for c in password)
    assert any(c.isdigit() for c in password)
    assert any(c in "!@#$%^&*()_+-=[]{}|;:,.<>?/~" for c in password)


def test_generate_minimum_length():
    password = generate_password(8)
    assert len(password) == 8


def test_generate_maximum_length():
    password = generate_password(128)
    assert len(password) == 128
