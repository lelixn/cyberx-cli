import typer
from rich.console import Console
from rich.panel import Panel
from rich.table import Table
from rich.text import Text

from cyberx_cli.modules.report_engine import export_report
from cyberx_cli.modules.unified_scan import run_unified_scan

console = Console()


def display_report(report: dict) -> None:
    summary = report.get("summary", {})
    target = report.get("target", "Unknown")
    scan_type = report.get("scan_type", "Unknown")
    generated_at = report.get("generated_at", "Unknown")

    # Header
    console.print()
    console.print(
        Panel(
            Text(
                "CYBERX SECURITY REPORT",
                justify="center",
                style="bold cyan",
            ),
            border_style="cyan",
        )
    )

    console.print(
        Panel(
            f"[bold]Target:[/bold] {target}\n"
            f"[bold]Scan:[/bold] {scan_type}\n"
            f"[bold]Generated:[/bold] {generated_at}",
            title="Scan Information",
            border_style="blue",
        )
    )

    # Severity summary
    summary_table = Table(title="Severity Summary")

    summary_table.add_column("Severity", style="bold")
    summary_table.add_column("Count", justify="right")

    severity_styles = {
        "INFO": "cyan",
        "LOW": "green",
        "MEDIUM": "yellow",
        "HIGH": "red",
        "CRITICAL": "bold red",
    }

    for severity, style in severity_styles.items():
        summary_table.add_row(
            f"[{style}]{severity}[/{style}]",
            str(summary.get(severity, 0)),
        )

    summary_table.add_row(
        "[bold]TOTAL[/bold]",
        f"[bold]{summary.get('TOTAL', 0)}[/bold]",
    )

    console.print(summary_table)

    # Findings
    findings = report.get("findings", [])

    if not findings:
        console.print(
            Panel(
                "[green]No findings were reported.[/green]",
                title="Findings",
                border_style="green",
            )
        )
    else:
        findings_table = Table(title="Security Findings")

        findings_table.add_column("#", justify="right")
        findings_table.add_column("Severity")
        findings_table.add_column("Module")
        findings_table.add_column("Title")
        findings_table.add_column("Description")

        for index, finding in enumerate(findings, start=1):
            severity = finding.get("severity", "INFO").upper()
            style = severity_styles.get(severity, "white")

            findings_table.add_row(
                str(index),
                f"[{style}]{severity}[/{style}]",
                finding.get("module", "Unknown"),
                finding.get("title", "Untitled"),
                finding.get("description", ""),
            )

        console.print(findings_table)

    console.print()


def register(app: typer.Typer) -> None:
    @app.command("scan")
    def scan(
        target: str = typer.Argument(
            ...,
            help="Target URL, hostname or IP address.",
        ),
        output: str | None = typer.Option(
            None,
            "--output",
            "-o",
            help="Save the report as JSON.",
        ),
    ) -> None:
        try:
            report = run_unified_scan(target)

            display_report(report)

            if output:
                export_report(report, output)
                console.print(f"[green]Report saved:[/green] {output}")

        except ValueError as exc:
            console.print(
                Panel(
                    str(exc),
                    title="Invalid Target",
                    border_style="red",
                )
            )
            raise typer.Exit(code=1) from exc

        except Exception as exc:
            console.print(
                Panel(
                    str(exc),
                    title="Scan Error",
                    border_style="red",
                )
            )
            raise typer.Exit(code=1) from exc
