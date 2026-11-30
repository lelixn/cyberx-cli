import json
from datetime import UTC, datetime
from pathlib import Path

SEVERITIES = ("INFO", "LOW", "MEDIUM", "HIGH", "CRITICAL")


def normalize_finding(
    title: str,
    description: str,
    severity: str = "INFO",
    module: str = "General",
    evidence: str | None = None,
) -> dict:
    severity = severity.upper()

    if severity not in SEVERITIES:
        raise ValueError(f"Invalid severity: {severity}")

    finding = {
        "title": title,
        "description": description,
        "severity": severity,
        "module": module,
    }

    if evidence is not None:
        finding["evidence"] = evidence

    return finding


def summarize_findings(findings: list[dict]) -> dict:
    summary = {severity: 0 for severity in SEVERITIES}

    for finding in findings:
        severity = finding.get("severity", "INFO").upper()

        if severity not in SEVERITIES:
            raise ValueError(f"Invalid severity: {severity}")

        summary[severity] += 1

    summary["TOTAL"] = len(findings)

    return summary


def create_report(
    target: str,
    scan_type: str,
    findings: list[dict],
    metadata: dict | None = None,
) -> dict:
    normalized_findings = []

    for finding in findings:
        severity = finding.get("severity", "INFO").upper()

        normalized_findings.append(
            normalize_finding(
                title=finding["title"],
                description=finding["description"],
                severity=severity,
                module=finding.get("module", scan_type),
                evidence=finding.get("evidence"),
            )
        )

    return {
        "tool": "CyberX CLI",
        "report_version": "1.0",
        "scan_type": scan_type,
        "target": target,
        "generated_at": datetime.now(UTC).isoformat(),
        "summary": summarize_findings(normalized_findings),
        "findings": normalized_findings,
        "metadata": metadata or {},
    }


def export_report(report: dict, output_path: str) -> Path:
    path = Path(output_path)
    path.parent.mkdir(parents=True, exist_ok=True)

    path.write_text(
        json.dumps(report, indent=4, ensure_ascii=False),
        encoding="utf-8",
    )

    return path
