import json

import typer
from rich.console import Console
from rich.table import Table

from cyberx_cli.modules.file_inspector import inspect_file

console = Console()


def register(app: typer.Typer):

    @app.command("inspect")
    def inspect_command(
        file_path: str,
        json_output: bool = typer.Option(
            False,
            "--json",
        ),
    ):
        """Inspect a local file's metadata, signature and hashes."""

        try:
            result = inspect_file(file_path)
        except (ValueError, FileNotFoundError, PermissionError, OSError) as exc:
            console.print(f"[red]Error: {exc}[/red]")
            raise typer.Exit(code=1)

        if json_output:
            console.print(json.dumps(result, indent=2))
            return

        table = Table(title="CyberX File Inspector")

        table.add_column("Property", style="cyan")
        table.add_column("Value", style="green")

        table.add_row("Name", result["name"])
        table.add_row("Path", result["path"])
        table.add_row("Size", f"{result['size_bytes']:,} bytes")
        table.add_row("Extension", result["extension"])
        table.add_row("MIME type", result["mime_type"])
        table.add_row("Signature", result["signature"])
        table.add_row("Entropy", str(result["entropy"]))

        console.print(table)

        hash_table = Table(title="File Hashes")

        hash_table.add_column("Algorithm", style="cyan")
        hash_table.add_column("Digest", style="green")

        for algorithm, digest in result["hashes"].items():
            hash_table.add_row(algorithm.upper(), digest)

        console.print(hash_table)
