import json

import typer
from rich.console import Console
from rich.table import Table

from cyberx_cli.modules.dns_lookup import (
    SUPPORTED_RECORDS,
    lookup_dns,
)

console = Console()


def register(app: typer.Typer):

    @app.command("dns")
    def dns_lookup_command(
        domain: str,
        record: str = typer.Option(
            "ALL",
            "--record",
            "-r",
        ),
        json_output: bool = typer.Option(
            False,
            "--json",
        ),
    ):
        """Perform DNS record lookups."""

        record = record.upper()

        if record != "ALL" and record not in SUPPORTED_RECORDS:
            console.print(f"[red]Unsupported record type: {record}[/red]")
            raise typer.Exit(code=1)

        try:
            result = lookup_dns(domain, record)
        except ValueError as exc:
            console.print(f"[red]{exc}[/red]")
            raise typer.Exit(code=1)

        if json_output:
            console.print(json.dumps(result, indent=2))
            return

        table = Table(title=f"CyberX DNS Lookup — {result['domain']}")

        table.add_column("Record", style="cyan")
        table.add_column("Value", style="green")

        for record_type, values in result["records"].items():
            if not values:
                table.add_row(record_type, "[dim]No records found[/dim]")
                continue

            for value in values:
                table.add_row(record_type, value)

        console.print(table)
