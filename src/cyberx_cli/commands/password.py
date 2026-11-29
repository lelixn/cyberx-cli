import json

import typer
from rich.console import Console
from rich.table import Table

from cyberx_cli.modules.password_auditor import (
    analyze_password,
    generate_password,
)

console = Console()


def register(app: typer.Typer):

    @app.command("audit")
    def audit_password():
        """Audit password strength locally."""

        password = typer.prompt(
            "Enter password to audit",
            hide_input=True,
            confirmation_prompt=False,
        )

        try:
            result = analyze_password(password)
        except ValueError as exc:
            console.print(f"[red]{exc}[/red]")
            raise typer.Exit(code=1)

        table = Table(title="CyberX Password Audit")

        table.add_column("Metric", style="cyan")
        table.add_column("Result", style="green")

        table.add_row("Length", str(result["length"]))
        table.add_row("Entropy estimate", f"{result['entropy']} bits")
        table.add_row("Score", f"{result['score']}/7")
        table.add_row("Strength", result["strength"])

        for category, present in result["categories"].items():
            table.add_row(
                category.capitalize(),
                "Yes" if present else "No",
            )

        console.print(table)

        if result["warnings"]:
            console.print("\n[bold yellow]Warnings:[/bold yellow]")

            for warning in result["warnings"]:
                console.print(f"- {warning}")

        if not result["warnings"]:
            console.print("\n[green]No obvious patterns detected.[/green]")

    @app.command("generate")
    def password_generate(
        length: int = typer.Option(
            20,
            "--length",
            "-l",
            min=8,
            max=128,
        ),
        json_output: bool = typer.Option(
            False,
            "--json",
        ),
    ):
        """Generate a secure random password."""

        password = generate_password(length)

        if json_output:
            console.print(
                json.dumps(
                    {
                        "password": password,
                        "length": length,
                    },
                )
            )
        else:
            console.print(f"[bold green]Generated password:[/bold green] {password}")
