import json

import typer
from rich.console import Console
from rich.table import Table

from cyberx_cli.modules.port_scanner import (
    check_port,
    validate_target,
)

console = Console()


def register(app: typer.Typer):

    @app.command("port")
    def port_check(
        target: str,
        ports: str = typer.Option(
            "80,443",
            "--ports",
            "-p",
            help="Comma-separated ports (maximum 10).",
        ),
        timeout: float = typer.Option(
            1.0,
            "--timeout",
            min=0.1,
            max=3.0,
        ),
        json_output: bool = typer.Option(
            False,
            "--json",
        ),
    ):
        """Check explicitly selected TCP ports on a host."""

        try:
            target = validate_target(target)

            port_list = [int(value.strip()) for value in ports.split(",")]

            if not port_list:
                raise ValueError("Select at least one port.")

            if len(port_list) > 10:
                raise ValueError("Maximum 10 ports per invocation.")

            if len(set(port_list)) != len(port_list):
                raise ValueError("Duplicate ports are not allowed.")

            if any(not 1 <= port <= 65535 for port in port_list):
                raise ValueError("Ports must be between 1 and 65535.")

            results = [check_port(target, port, timeout) for port in port_list]

        except (ValueError, OSError) as exc:
            console.print(f"[red]Error: {exc}[/red]")
            raise typer.Exit(code=1)

        if json_output:
            console.print(json.dumps(results, indent=2))
            return

        table = Table(title=f"CyberX TCP Check — {target}")

        table.add_column("Port", style="cyan")
        table.add_column("Protocol")
        table.add_column("Status")

        for result in results:
            status_style = (
                "green"
                if result["status"] == "OPEN"
                else "yellow"
                if result["status"] == "TIMEOUT"
                else "dim"
            )

            table.add_row(
                str(result["port"]),
                "TCP",
                f"[{status_style}]{result['status']}[/{status_style}]",
            )

        console.print(table)
