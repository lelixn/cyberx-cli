import json

import typer
from rich.console import Console
from rich.panel import Panel
from rich.table import Table

from cyberx_cli.modules.ip_intelligence import (
    classify_ip,
    reverse_dns_lookup,
)

console = Console()


def register(app: typer.Typer) -> None:

    @app.command("ip")
    def ip_info(
        target: str = typer.Argument(
            ...,
            help="IPv4 or IPv6 address to analyze.",
        ),
        reverse: bool = typer.Option(
            False,
            "--reverse-dns",
            help="Attempt a reverse DNS lookup.",
        ),
        json_output: bool = typer.Option(
            False,
            "--json",
            help="Output results as JSON.",
        ),
    ):
        """Analyze and classify an IP address."""

        try:
            result = classify_ip(target)

        except ValueError as exc:
            console.print(f"[bold red]Error:[/bold red] {exc}")
            raise typer.Exit(code=2)

        if reverse:
            result.reverse_dns = reverse_dns_lookup(result.address)

        data = {
            "address": result.address,
            "version": result.version,
            "classification": result.classification,
            "is_global": result.is_global,
            "is_private": result.is_private,
            "is_loopback": result.is_loopback,
            "is_link_local": result.is_link_local,
            "is_multicast": result.is_multicast,
            "is_reserved": result.is_reserved,
            "is_unspecified": result.is_unspecified,
            "reverse_dns": result.reverse_dns,
            "findings": result.findings,
        }

        if json_output:
            console.print_json(json.dumps(data))
            return

        colors = {
            "PUBLIC": "green",
            "PRIVATE": "cyan",
            "LOOPBACK": "blue",
            "LINK-LOCAL": "yellow",
            "MULTICAST": "magenta",
            "RESERVED": "red",
            "UNSPECIFIED": "red",
            "SPECIAL": "yellow",
        }

        color = colors.get(result.classification, "yellow")

        table = Table(
            title="IP INTELLIGENCE",
            border_style="bright_green",
        )

        table.add_column("Property", style="cyan")
        table.add_column("Result")

        table.add_row("IP Address", result.address)
        table.add_row("IP Version", f"IPv{result.version}")
        table.add_row(
            "Classification",
            f"[bold {color}]{result.classification}[/bold {color}]",
        )
        table.add_row("Globally Reachable", str(result.is_global))
        table.add_row("Private", str(result.is_private))
        table.add_row("Loopback", str(result.is_loopback))
        table.add_row("Link-local", str(result.is_link_local))
        table.add_row("Multicast", str(result.is_multicast))
        table.add_row("Reserved", str(result.is_reserved))
        table.add_row("Unspecified", str(result.is_unspecified))

        if reverse:
            table.add_row(
                "Reverse DNS",
                result.reverse_dns or "No PTR record found",
            )

        console.print()
        console.print(table)

        findings = "\n".join(f"• {finding}" for finding in result.findings)

        console.print(
            Panel(
                findings,
                title="Analysis",
                border_style=color,
            )
        )

        console.print(
            "\n[dim]IP classification uses Python's IP address "
            "metadata. Classification is not a security verdict.[/dim]"
        )
