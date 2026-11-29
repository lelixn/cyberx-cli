import json
from pathlib import Path

import typer
from rich.console import Console
from rich.panel import Panel
from rich.syntax import Syntax

from cyberx_cli.modules.unified_scan import run_unified_scan

console = Console()


def register(app: typer.Typer):

    @app.command("scan")
    def unified_scan(
        target: str,
        output: str = typer.Option(
            None,
            "--output",
            "-o",
            help="Save JSON report to a file.",
        ),
    ):
        """Run CyberX unified URL, DNS and IP analysis."""

        console.print(
            Panel(
                f"[bold cyan]CyberX Unified Scan[/bold cyan]\nTarget: {target}",
                border_style="cyan",
            )
        )

        try:
            result = run_unified_scan(target)
        except (ValueError, OSError) as exc:
            console.print(f"[red]Scan error: {exc}[/red]")
            raise typer.Exit(code=1)

        report = json.dumps(result, indent=2)

        console.print(
            Syntax(
                report,
                "json",
                theme="monokai",
                word_wrap=True,
            )
        )

        if output:
            output_path = Path(output)
            output_path.write_text(
                report,
                encoding="utf-8",
            )
            console.print(f"\n[green]Report saved to {output_path}[/green]")
