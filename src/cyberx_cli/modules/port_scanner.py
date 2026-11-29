import ipaddress
import socket


def validate_target(target: str) -> str:
    target = target.strip()

    if not target:
        raise ValueError("Target cannot be empty.")

    # Accept IP addresses or DNS hostnames.
    try:
        ipaddress.ip_address(target)
        return target
    except ValueError:
        pass

    if len(target) > 253:
        raise ValueError("Hostname is too long.")

    labels = target.rstrip(".").split(".")

    if any(
        not label
        or len(label) > 63
        or label.startswith("-")
        or label.endswith("-")
        or not all(c.isalnum() or c == "-" for c in label)
        for label in labels
    ):
        raise ValueError("Invalid target hostname.")

    return target


def check_port(target: str, port: int, timeout: float = 1.0) -> dict:
    target = validate_target(target)

    if not 1 <= port <= 65535:
        raise ValueError("Port must be between 1 and 65535.")

    if not 0.1 <= timeout <= 3:
        raise ValueError("Timeout must be between 0.1 and 3 seconds.")

    try:
        with socket.create_connection((target, port), timeout=timeout):
            status = "OPEN"
    except TimeoutError:
        status = "TIMEOUT"
    except OSError:
        status = "CLOSED"

    return {
        "target": target,
        "port": port,
        "status": status,
    }
