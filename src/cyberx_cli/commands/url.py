
import json

import typer
from rich.console import Console
from rich.panel import Panel
from rich.table import Table

from cyberx_cli.modules.url_scanner import scan_url

console = Console()


def register(app: typer.Typer) -> None:

    @app.command("url")
    def url_scan(
        target: str = typer.Argument(
            ...,
            help="URL to analyze."
        ),
        json_output: bool = typer.Option(
            False,
            "--json",
            help="Output results as JSON."
        ),
    ):
        """Analyze a URL for suspicious patterns."""

        try:
            result = scan_url(target)

        except ValueError as exc:
            console.print(
                f"[bold red]Error:[/bold red] {exc}"
            )
            raise typer.Exit(code=2)

        if json_output:
            console.print_json(
                json.dumps({
                    "url": result.original_url,
                    "hostname": result.hostname,
                    "scheme": result.scheme,
                    "risk_score": result.score,
                    "risk_level": result.risk_level,
                    "findings": result.findings,
                })
            )
            return

        colors = {
            "LOW": "green",
            "MEDIUM": "yellow",
            "HIGH": "red",
        }

        color = colors[result.risk_level]

        table = Table(
            title="URL SECURITY ANALYSIS",
            border_style="bright_green",
        )

        table.add_column("Property", style="cyan")
        table.add_column("Result")

        table.add_row("URL", result.original_url)
        table.add_row("Hostname", result.hostname)
        table.add_row("Protocol", result.scheme.upper())
        table.add_row("Risk Score", f"{result.score}/100")
        table.add_row(
            "Risk Level",
            f"[bold {color}]{result.risk_level}[/bold {color}]",
        )

        console.print()
        console.print(table)

        findings = "\n".join(
            f"• {finding}" for finding in result.findings
        )

        console.print(
            Panel(
                findings,
                title="Scan Findings",
                border_style=color,
            )
        )

        console.print(
            "\n[dim]Local heuristic analysis only. "
            "This result does not confirm whether a URL is malicious.[/dim]"
        )
