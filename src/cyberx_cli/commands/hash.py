import json

import typer
from rich.console import Console
from rich.panel import Panel
from rich.table import Table

from cyberx_cli.modules.hash_analyzer import (
    SUPPORTED_ALGORITHMS,
    calculate_hash,
    identify_hash,
    verify_hash,
)

console = Console()


def register(app: typer.Typer) -> None:

    @app.command("hash")
    def hash_file(
        file_path: str = typer.Argument(
            ...,
            help="File to hash.",
        ),
        algorithm: str = typer.Option(
            "sha256",
            "--algorithm",
            "-a",
            help="Hash algorithm.",
        ),
        expected: str | None = typer.Option(
            None,
            "--verify",
            help="Expected hash to verify against.",
        ),
        json_output: bool = typer.Option(
            False,
            "--json",
            help="Output results as JSON.",
        ),
    ):
        """Calculate or verify file hashes."""

        algorithm = algorithm.lower()

        if algorithm not in SUPPORTED_ALGORITHMS:
            console.print(
                "[bold red]Error:[/bold red] Unsupported algorithm. "
                f"Choose: {', '.join(SUPPORTED_ALGORITHMS)}"
            )
            raise typer.Exit(code=2)

        try:
            digest = calculate_hash(file_path, algorithm)

            verified = (
                verify_hash(file_path, expected, algorithm)
                if expected is not None
                else None
            )

        except (ValueError, OSError) as exc:
            console.print(f"[bold red]Error:[/bold red] {exc}")
            raise typer.Exit(code=2)

        data = {
            "file": file_path,
            "algorithm": algorithm,
            "hash": digest,
            "verification_requested": expected is not None,
            "expected_hash": expected,
            "verified": verified,
        }

        if json_output:
            console.print_json(json.dumps(data))
            return

        table = Table(
            title="FILE HASH ANALYSIS",
            border_style="bright_green",
        )

        table.add_column("Property", style="cyan")
        table.add_column("Result")

        table.add_row("File", file_path)
        table.add_row("Algorithm", algorithm.upper())
        table.add_row("Hash", digest)

        if expected is not None:
            verification_color = "green" if verified else "red"
            verification_text = "MATCH" if verified else "MISMATCH"

            table.add_row(
                "Verification",
                f"[bold {verification_color}]"
                f"{verification_text}[/bold {verification_color}]",
            )

        console.print()
        console.print(table)

        if expected is not None:
            if verified:
                console.print(
                    Panel(
                        "[bold green]Hash matches the expected value.[/bold green]",
                        border_style="green",
                    )
                )
            else:
                console.print(
                    Panel(
                        "[bold red]Hash does not match the expected value.[/bold red]",
                        border_style="red",
                    )
                )

        console.print(
            "\n[dim]Hash calculation was performed locally. "
            "A matching hash verifies equality with the supplied "
            "digest, not the safety of the file.[/dim]"
        )

    @app.command("hash-identify")
    def hash_identify(
        value: str = typer.Argument(
            ...,
            help="Hexadecimal hash string.",
        ),
    ):
        """Identify possible hash algorithms by length."""

        try:
            matches = identify_hash(value)

        except ValueError as exc:
            console.print(f"[bold red]Error:[/bold red] {exc}")
            raise typer.Exit(code=2)

        if matches:
            console.print(
                "[yellow]Possible algorithms based on length:[/yellow] "
                + ", ".join(matches)
            )
            console.print("[dim]Length-based identification is not definitive.[/dim]")
        else:
            console.print("[yellow]No supported hash length recognized.[/yellow]")
