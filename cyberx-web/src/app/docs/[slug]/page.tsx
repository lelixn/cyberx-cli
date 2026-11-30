import type { Metadata } from "next";
import Link from "next/link";
import { DOC_NAV } from "@/lib/docs-nav";
import CodeBlock from "@/components/docs/CodeBlock";
import { ChevronRight, ChevronLeft } from "lucide-react";

// Flat ordered list from DOC_NAV for prev/next navigation
const ALL_PAGES = DOC_NAV.flatMap((g) => g.items);

function getAdjacentPages(currentHref: string) {
  const idx = ALL_PAGES.findIndex((p) => p.href === currentHref);
  return {
    prev: idx > 0 ? ALL_PAGES[idx - 1] : null,
    next: idx < ALL_PAGES.length - 1 ? ALL_PAGES[idx + 1] : null,
  };
}

// ==================
// Individual doc pages content
// ==================

type DocSlug =
  | "introduction"
  | "installation"
  | "getting-started"
  | "cli-usage"
  | "reports"
  | "configuration"
  | "troubleshooting"
  | "contributing";

const DOC_CONTENT: Record<DocSlug, () => React.ReactNode> = {
  introduction: () => (
    <div className="cx-docs-article">
      <h1>Introduction</h1>
      <p>
        <strong>CyberX</strong> is an open-source Python cybersecurity toolkit
        designed for the terminal. It provides a modular CLI interface for
        security analysis tasks including URL scanning, IP intelligence, hash
        analysis, password auditing, DNS lookup, file inspection and port
        checking.
      </p>
      <p>
        CyberX is built with <code>Python</code>, <code>Typer</code> and{" "}
        <code>Rich</code>. It outputs structured JSON reports with standardized
        severity classification.
      </p>
      <h2>What CyberX does</h2>
      <p>CyberX bundles nine security tools into a single CLI:</p>
      <ul>
        <li>
          <strong>URL Scanner</strong> — HTTP status, SSL/TLS validity, redirect
          chains, security headers
        </li>
        <li>
          <strong>IP Intelligence</strong> — Geolocation, ASN, ISP, threat data
        </li>
        <li>
          <strong>Hash Analyzer</strong> — MD5, SHA-1, SHA-256, SHA-512 digests
          and verification
        </li>
        <li>
          <strong>Password Auditor</strong> — Strength, entropy, pattern
          detection
        </li>
        <li>
          <strong>DNS Lookup</strong> — A, AAAA, MX, NS, TXT, CNAME, SOA
          records
        </li>
        <li>
          <strong>File Inspector</strong> — MIME type, metadata, embedded
          hashes
        </li>
        <li>
          <strong>Port Checker</strong> — TCP/UDP port state detection
        </li>
        <li>
          <strong>Unified Scan</strong> — Combined run of all modules
        </li>
        <li>
          <strong>Report Engine</strong> — Structured JSON output with severity
          ratings
        </li>
      </ul>
      <h2>Design principles</h2>
      <ul>
        <li>Modular architecture — each tool is independent</li>
        <li>Structured JSON output for integration with other tools</li>
        <li>No external service dependencies for core analysis</li>
        <li>Open-source and MIT licensed</li>
      </ul>
      <h2>Getting help</h2>
      <p>
        If you encounter an issue, see the{" "}
        <Link href="/docs/troubleshooting">Troubleshooting</Link> page. To
        contribute, see <Link href="/docs/contributing">Contributing</Link>.
      </p>
    </div>
  ),

  installation: () => (
    <div className="cx-docs-article">
      <h1>Installation</h1>
      <p>
        CyberX is a Python CLI project. Installation requires Python 3.8 or
        higher and pip.
      </p>
      <h2>Requirements</h2>
      <ul>
        <li>Python 3.8 or higher</li>
        <li>pip (bundled with Python)</li>
        <li>Git (to clone the repository)</li>
      </ul>
      <h2>Step 1 — Clone the repository</h2>
      <CodeBlock
        code="git clone https://github.com/cyberx-cli/cyberx\ncd cyberx"
        language="bash"
      />
      <h2>Step 2 — Install dependencies</h2>
      <CodeBlock code="pip install -r requirements.txt" language="bash" />
      <h2>Step 3 — Verify installation</h2>
      <CodeBlock
        code="python -m cyberx --version\n# CyberX v0.1.0"
        language="bash"
      />
      <h2>Optional — virtual environment</h2>
      <p>
        It is recommended to install CyberX inside a virtual environment to
        isolate its dependencies.
      </p>
      <CodeBlock
        code="python -m venv .venv\nsource .venv/bin/activate   # Linux/macOS\n.venv\\Scripts\\activate      # Windows\npip install -r requirements.txt"
        language="bash"
      />
    </div>
  ),

  "getting-started": () => (
    <div className="cx-docs-article">
      <h1>Getting Started</h1>
      <p>
        This guide walks you through running your first CyberX scan after
        completing the installation.
      </p>
      <h2>Your first scan</h2>
      <p>
        Run a unified scan on a domain you own or have permission to test:
      </p>
      <CodeBlock code="python -m cyberx scan example.com" language="bash" />
      <p>
        CyberX will run all available modules and produce terminal output and a
        JSON report.
      </p>
      <h2>Running individual modules</h2>
      <CodeBlock
        code="# URL Scanner\npython -m cyberx url https://example.com\n\n# DNS Lookup\npython -m cyberx dns example.com\n\n# IP Intelligence\npython -m cyberx ip 93.184.216.34\n\n# Port Checker\npython -m cyberx port example.com --ports 80,443,22"
        language="bash"
      />
      <h2>Getting help</h2>
      <CodeBlock
        code="python -m cyberx --help\npython -m cyberx scan --help"
        language="bash"
      />
      <h2>Next steps</h2>
      <ul>
        <li>
          <Link href="/docs/cli-usage">Learn the full CLI interface</Link>
        </li>
        <li>
          <Link href="/docs/commands/url-scanner">URL Scanner reference</Link>
        </li>
        <li>
          <Link href="/docs/reports">Understanding reports</Link>
        </li>
      </ul>
    </div>
  ),

  "cli-usage": () => (
    <div className="cx-docs-article">
      <h1>CLI Usage</h1>
      <p>
        CyberX follows a consistent command structure. All commands are accessed
        through the <code>python -m cyberx</code> entry point.
      </p>
      <h2>Command structure</h2>
      <CodeBlock
        code="python -m cyberx [command] [target] [options]"
        language="bash"
      />
      <h2>Global flags</h2>
      <ul>
        <li>
          <code>--help</code> — Show help message
        </li>
        <li>
          <code>--version</code> — Show version information
        </li>
        <li>
          <code>--output PATH</code> — Specify report output directory
        </li>
        <li>
          <code>--json</code> — Force JSON-only output
        </li>
        <li>
          <code>--quiet</code> — Suppress terminal output
        </li>
      </ul>
      <h2>Available commands</h2>
      <ul>
        <li>
          <code>scan</code> — Unified scan (all modules)
        </li>
        <li>
          <code>url</code> — URL Scanner
        </li>
        <li>
          <code>ip</code> — IP Intelligence
        </li>
        <li>
          <code>hash</code> — Hash Analyzer
        </li>
        <li>
          <code>password</code> — Password Auditor
        </li>
        <li>
          <code>dns</code> — DNS Lookup
        </li>
        <li>
          <code>file</code> — File Inspector
        </li>
        <li>
          <code>port</code> — Port Checker
        </li>
      </ul>
    </div>
  ),

  reports: () => (
    <div className="cx-docs-article">
      <h1>Reports</h1>
      <p>
        CyberX generates structured JSON reports for every scan. Reports follow
        a standardized schema with consistent severity classification.
      </p>
      <h2>Severity levels</h2>
      <ul>
        <li>
          <strong>CRITICAL</strong> — Immediate action required. High-impact
          vulnerability.
        </li>
        <li>
          <strong>HIGH</strong> — Significant security risk.
        </li>
        <li>
          <strong>MEDIUM</strong> — Moderate risk. Should be addressed.
        </li>
        <li>
          <strong>LOW</strong> — Minor risk or informational with security
          implications.
        </li>
        <li>
          <strong>INFO</strong> — Informational finding. No immediate risk.
        </li>
      </ul>
      <h2>Report location</h2>
      <p>
        By default, reports are saved to <code>./reports/</code> in the current
        directory. The filename is derived from the target.
      </p>
      <CodeBlock
        code="./reports/\n  example.com.json\n  93.184.216.34.json\n  hash_payload.bin.json"
        language="text"
      />
      <h2>Report structure</h2>
      <CodeBlock
        code={`{
  "target": "example.com",
  "timestamp": "2024-01-15T10:30:00Z",
  "modules": ["url", "dns", "ip"],
  "summary": {
    "total": 6,
    "critical": 0,
    "high": 1,
    "medium": 2,
    "low": 1,
    "info": 2
  },
  "findings": [
    {
      "id": "F-001",
      "severity": "HIGH",
      "module": "url",
      "title": "X-Frame-Options Missing",
      "detail": "Target may be vulnerable to clickjacking."
    }
  ]
}`}
        language="json"
      />
    </div>
  ),

  configuration: () => (
    <div className="cx-docs-article">
      <h1>Configuration</h1>
      <p>
        CyberX can be configured through command-line flags or a configuration
        file.
      </p>
      <h2>Command-line options</h2>
      <p>
        All configuration can be passed directly as flags. See{" "}
        <Link href="/docs/cli-usage">CLI Usage</Link> for the full list.
      </p>
      <h2>Configuration file</h2>
      <p>
        CyberX looks for a <code>cyberx.json</code> configuration file in the
        current directory or the user home directory.
      </p>
      <CodeBlock
        code={`{
  "output_dir": "./reports",
  "default_format": "json",
  "timeout": 10,
  "verbose": false
}`}
        language="json"
        filename="cyberx.json"
      />
      <h2>Environment variables</h2>
      <ul>
        <li>
          <code>CYBERX_OUTPUT</code> — Override the output directory
        </li>
        <li>
          <code>CYBERX_TIMEOUT</code> — Set network request timeout in seconds
        </li>
      </ul>
    </div>
  ),

  troubleshooting: () => (
    <div className="cx-docs-article">
      <h1>Troubleshooting</h1>
      <p>Common issues and how to resolve them.</p>
      <h2>Python version error</h2>
      <p>
        If you see an error about Python version, ensure you have Python 3.8 or
        higher:
      </p>
      <CodeBlock code="python --version" language="bash" />
      <h2>Module not found errors</h2>
      <p>
        If CyberX cannot find a module, ensure all dependencies are installed:
      </p>
      <CodeBlock code="pip install -r requirements.txt" language="bash" />
      <h2>Permission errors on port scanning</h2>
      <p>
        Some port scanning operations may require elevated privileges on certain
        systems. Run with appropriate permissions or scan only unprivileged
        ports.
      </p>
      <h2>Network timeouts</h2>
      <p>
        If scans time out, check your network connection. You can increase the
        timeout value in the configuration.
      </p>
      <h2>DNS resolution failures</h2>
      <p>
        If DNS lookups fail, verify that the target domain exists and your DNS
        resolver is working.
      </p>
      <CodeBlock code="nslookup example.com" language="bash" />
    </div>
  ),

  contributing: () => (
    <div className="cx-docs-article">
      <h1>Contributing</h1>
      <p>
        CyberX is open-source and welcomes contributions. This page explains
        how to get started.
      </p>
      <h2>Development setup</h2>
      <CodeBlock
        code="git clone https://github.com/cyberx-cli/cyberx\ncd cyberx\npython -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt\npip install -r requirements-dev.txt"
        language="bash"
      />
      <h2>Running tests</h2>
      <CodeBlock code="pytest tests/" language="bash" />
      <h2>Submitting a pull request</h2>
      <ol>
        <li>Fork the repository on GitHub</li>
        <li>Create a feature branch from main</li>
        <li>Make your changes with tests</li>
        <li>Ensure all tests pass</li>
        <li>Open a pull request with a clear description</li>
      </ol>
      <h2>Reporting issues</h2>
      <p>
        Open an issue on GitHub with a clear description of the problem,
        reproduction steps, and your Python version.
      </p>
      <h2>Code style</h2>
      <p>
        CyberX follows PEP 8. Use <code>black</code> for formatting before
        submitting:
      </p>
      <CodeBlock code="black ." language="bash" />
    </div>
  ),
};

export async function generateStaticParams() {
  return Object.keys(DOC_CONTENT).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const titles: Record<string, string> = {
    introduction: "Introduction",
    installation: "Installation",
    "getting-started": "Getting Started",
    "cli-usage": "CLI Usage",
    reports: "Reports",
    configuration: "Configuration",
    troubleshooting: "Troubleshooting",
    contributing: "Contributing",
  };
  return { title: titles[slug] ?? "Documentation" };
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = DOC_CONTENT[slug as DocSlug];
  const currentHref = `/docs/${slug}`;
  const { prev, next } = getAdjacentPages(currentHref);

  if (!content) {
    return (
      <div className="cx-docs-article">
        <h1>Page not found</h1>
        <p>
          This documentation page does not exist yet.{" "}
          <Link href="/docs/introduction">Return to introduction.</Link>
        </p>
      </div>
    );
  }

  // Breadcrumbs
  const group = DOC_NAV.find((g) => g.items.some((i) => i.href === currentHref));

  return (
    <>
      {group && (
        <div className="cx-breadcrumbs">
          <Link href="/docs">Docs</Link>
          <span className="cx-breadcrumb-sep" aria-hidden="true">/</span>
          <span>{group.title}</span>
          <span className="cx-breadcrumb-sep" aria-hidden="true">/</span>
          <span style={{ color: "var(--cx-text-secondary)" }}>{slug}</span>
        </div>
      )}

      {content()}

      {/* Prev / Next */}
      <nav className="cx-docs-nav" aria-label="Document navigation">
        {prev ? (
          <Link href={prev.href} className="cx-docs-nav-link">
            <span className="cx-docs-nav-label">
              <ChevronLeft size={10} style={{ display: "inline" }} /> Previous
            </span>
            <span className="cx-docs-nav-title">{prev.title}</span>
          </Link>
        ) : (
          <div />
        )}
        {next && (
          <Link
            href={next.href}
            className="cx-docs-nav-link"
            style={{ textAlign: "right" }}
          >
            <span className="cx-docs-nav-label">
              Next <ChevronRight size={10} style={{ display: "inline" }} />
            </span>
            <span className="cx-docs-nav-title">{next.title}</span>
          </Link>
        )}
      </nav>
    </>
  );
}
