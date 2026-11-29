import typer
from rich.console import Console
from rich.panel import Panel
from rich.text import Text

from cyberx_cli import __version__
from cyberx_cli.commands.dns import register as register_dns
from cyberx_cli.commands.file import register as register_file
from cyberx_cli.commands.hash import register as register_hash
from cyberx_cli.commands.ip import register as register_ip
from cyberx_cli.commands.password import register as register_password
from cyberx_cli.commands.port import register as register_port
from cyberx_cli.commands.scan import register as register_scan
from cyberx_cli.commands.url import register as register_url

app = typer.Typer(
    name="cyberx",
    help="An open-source cybersecurity toolkit for your terminal.",
    no_args_is_help=True,
    add_completion=False,
    rich_markup_mode="rich",
)
register_url(app)
register_ip(app)
register_hash(app)
register_password(app)
register_dns(app)
register_file(app)
register_port(app)
register_scan(app)

console = Console()


def display_banner() -> None:
    banner = Text()
    banner.append("CYBER", style="bold bright_green")
    banner.append("X", style="bold white")
    banner.append("\nPERSONAL CYBERSECURITY TOOLKIT", style="dim")

    console.print(
        Panel(
            banner,
            border_style="bright_green",
            expand=False,
            padding=(1, 3),
        )
    )


@app.callback(invoke_without_command=True)
def main(
    version: bool = typer.Option(
        False,
        "--version",
        "-v",
        help="Display CyberX version.",
    ),
) -> None:
    """CyberX CLI - Security tools. One terminal."""

    if version:
        console.print(f"CyberX CLI v{__version__}")
        raise typer.Exit()


@app.command()
def info() -> None:
    """Display CyberX project information."""

    display_banner()

    console.print(f"[green]Version:[/green] {__version__}")
    console.print("[green]Status:[/green] Development")
    console.print("[green]Platform:[/green] Cross-platform")
    console.print("\n[dim]Run 'cyberx --help' to explore commands.[/dim]")


if __name__ == "__main__":
    app()
