import pytest

from cyberx_cli.modules.report_engine import (
    create_report,
    export_report,
    normalize_finding,
    summarize_findings,
)


def test_normalize_finding():
    finding = normalize_finding(
        title="Test finding",
        description="Test description",
        severity="HIGH",
        module="Test",
    )

    assert finding["severity"] == "HIGH"
    assert finding["title"] == "Test finding"
    assert finding["module"] == "Test"


def test_invalid_severity():
    with pytest.raises(ValueError):
        normalize_finding(
            title="Test",
            description="Test",
            severity="INVALID",
        )


def test_summarize_findings():
    findings = [
        {"severity": "HIGH"},
        {"severity": "MEDIUM"},
        {"severity": "MEDIUM"},
        {"severity": "INFO"},
    ]

    summary = summarize_findings(findings)

    assert summary["HIGH"] == 1
    assert summary["MEDIUM"] == 2
    assert summary["INFO"] == 1
    assert summary["TOTAL"] == 4


def test_create_report():
    findings = [
        {
            "title": "Example",
            "description": "Example description",
            "severity": "LOW",
            "module": "URL Scanner",
        }
    ]

    report = create_report(
        target="example.com",
        scan_type="Unified Scan",
        findings=findings,
    )

    assert report["tool"] == "CyberX CLI"
    assert report["target"] == "example.com"
    assert report["summary"]["LOW"] == 1
    assert report["summary"]["TOTAL"] == 1
    assert len(report["findings"]) == 1


def test_export_report(tmp_path):
    report = create_report(
        target="example.com",
        scan_type="Test Scan",
        findings=[],
    )

    output = tmp_path / "reports" / "report.json"

    exported = export_report(report, str(output))

    assert exported.exists()
    assert exported.name == "report.json"

    content = exported.read_text(encoding="utf-8")

    assert "example.com" in content
