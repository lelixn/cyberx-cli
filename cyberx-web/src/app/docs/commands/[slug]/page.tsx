import type { Metadata } from "next";
import Link from "next/link";
import CodeBlock from "@/components/docs/CodeBlock";
import { DOC_NAV } from "@/lib/docs-nav";
import { ChevronRight, ChevronLeft } from "lucide-react";

type CommandSlug =
  | "url-scanner"
  | "ip-intelligence"
  | "hash-analyzer"
  | "password-auditor"
  | "dns-lookup"
  | "file-inspector"
  | "port-checker"
  | "unified-scan";

const COMMAND_TITLES: Record<CommandSlug, string> = {
  "url-scanner": "URL Scanner",
  "ip-intelligence": "IP Intelligence",
  "hash-analyzer": "Hash Analyzer",
  "password-auditor": "Password Auditor",
  "dns-lookup": "DNS Lookup",
  "file-inspector": "File Inspector",
  "port-checker": "Port Checker",
  "unified-scan": "Unified Scan",
};

const COMMAND_CONTENT: Record<CommandSlug, () => React.ReactNode> = {
  "url-scanner": () => (
    <div className="cx-docs-article">
      <h1>URL Scanner</h1>
      <p>
        The URL Scanner module analyzes HTTP and HTTPS endpoints for security
        properties including status codes, SSL/TLS certificate validity, redirect
        chains, response time and security headers.
      </p>
      <h2>Usage</h2>
      <CodeBlock
        code="python -m cyberx url <target-url> [options]"
        language="bash"
      />
      <h2>Examples</h2>
      <CodeBlock
        code="# Basic scan\npython -m cyberx url https://example.com\n\n# Scan with JSON output\npython -m cyberx url https://example.com --json\n\n# Specify output directory\npython -m cyberx url https://example.com --output ./reports"
        language="bash"
      />
      <h2>What it checks</h2>
      <ul>
        <li>HTTP response status code</li>
        <li>HTTPS availability and SSL/TLS certificate validity</li>
        <li>Redirect chain (HTTP → HTTPS, www redirects)</li>
        <li>
          Security headers: <code>X-Frame-Options</code>,{" "}
          <code>Content-Security-Policy</code>,{" "}
          <code>Strict-Transport-Security</code>,{" "}
          <code>X-Content-Type-Options</code>
        </li>
        <li>Response time</li>
        <li>Content-Type and server metadata</li>
      </ul>
      <h2>Options</h2>
      <ul>
        <li>
          <code>--timeout INT</code> — Request timeout in seconds (default: 10)
        </li>
        <li>
          <code>--json</code> — Output JSON only
        </li>
        <li>
          <code>--output PATH</code> — Report output directory
        </li>
      </ul>
    </div>
  ),

  "ip-intelligence": () => (
    <div className="cx-docs-article">
      <h1>IP Intelligence</h1>
      <p>
        The IP Intelligence module resolves IP addresses and hostnames to
        gather geolocation data, Autonomous System Number (ASN), ISP information
        and basic threat scoring.
      </p>
      <h2>Usage</h2>
      <CodeBlock
        code="python -m cyberx ip <ip-address-or-hostname> [options]"
        language="bash"
      />
      <h2>Examples</h2>
      <CodeBlock
        code="# Resolve an IP address\npython -m cyberx ip 93.184.216.34\n\n# Resolve a hostname\npython -m cyberx ip example.com"
        language="bash"
      />
      <h2>What it returns</h2>
      <ul>
        <li>Resolved IP address (if hostname provided)</li>
        <li>Country, region and city (geolocation)</li>
        <li>Autonomous System Number (ASN) and organization</li>
        <li>Internet Service Provider (ISP)</li>
        <li>Threat score (0–100)</li>
        <li>Hosting / datacenter classification</li>
      </ul>
    </div>
  ),

  "hash-analyzer": () => (
    <div className="cx-docs-article">
      <h1>Hash Analyzer</h1>
      <p>
        The Hash Analyzer module computes cryptographic hash digests for files
        or string inputs and can compare them against known hash values.
      </p>
      <h2>Usage</h2>
      <CodeBlock
        code="python -m cyberx hash [options]"
        language="bash"
      />
      <h2>Examples</h2>
      <CodeBlock
        code="# Hash a file\npython -m cyberx hash --file payload.bin\n\n# Hash a string\npython -m cyberx hash --string 'hello world'\n\n# Verify against a known hash\npython -m cyberx hash --file payload.bin --verify abc123..."
        language="bash"
      />
      <h2>Supported algorithms</h2>
      <ul>
        <li>MD5</li>
        <li>SHA-1</li>
        <li>SHA-256</li>
        <li>SHA-512</li>
      </ul>
      <h2>Options</h2>
      <ul>
        <li>
          <code>--file PATH</code> — File to hash
        </li>
        <li>
          <code>--string TEXT</code> — String to hash
        </li>
        <li>
          <code>--verify HASH</code> — Compare output against a known hash
        </li>
        <li>
          <code>--algorithm ALG</code> — Restrict to a specific algorithm
        </li>
      </ul>
    </div>
  ),

  "password-auditor": () => (
    <div className="cx-docs-article">
      <h1>Password Auditor</h1>
      <p>
        The Password Auditor module evaluates password strength locally without
        transmitting your password anywhere. It measures entropy, complexity and
        detects common patterns.
      </p>
      <h2>Usage</h2>
      <CodeBlock
        code="python -m cyberx password --check"
        language="bash"
      />
      <p>
        You will be prompted to enter the password interactively. The input is
        not echoed to the terminal.
      </p>
      <h2>What it evaluates</h2>
      <ul>
        <li>Password length</li>
        <li>Character set diversity (uppercase, lowercase, digits, special)</li>
        <li>Shannon entropy (bits)</li>
        <li>Common dictionary word patterns</li>
        <li>Keyboard pattern detection</li>
        <li>Repeated character detection</li>
        <li>Overall strength rating (WEAK / MEDIUM / STRONG / VERY STRONG)</li>
      </ul>
      <blockquote>
        Your password is never sent over the network. All analysis is performed
        locally.
      </blockquote>
    </div>
  ),

  "dns-lookup": () => (
    <div className="cx-docs-article">
      <h1>DNS Lookup</h1>
      <p>
        The DNS Lookup module queries multiple DNS record types for any domain
        and returns structured results.
      </p>
      <h2>Usage</h2>
      <CodeBlock
        code="python -m cyberx dns <domain> [options]"
        language="bash"
      />
      <h2>Examples</h2>
      <CodeBlock
        code="# Query all records\npython -m cyberx dns example.com --all\n\n# Query specific record type\npython -m cyberx dns example.com --type MX\n\n# Query A records only\npython -m cyberx dns example.com --type A"
        language="bash"
      />
      <h2>Supported record types</h2>
      <ul>
        <li>
          <code>A</code> — IPv4 address
        </li>
        <li>
          <code>AAAA</code> — IPv6 address
        </li>
        <li>
          <code>MX</code> — Mail exchanger
        </li>
        <li>
          <code>NS</code> — Name server
        </li>
        <li>
          <code>TXT</code> — Text records (SPF, DKIM, etc.)
        </li>
        <li>
          <code>CNAME</code> — Canonical name
        </li>
        <li>
          <code>SOA</code> — Start of authority
        </li>
      </ul>
    </div>
  ),

  "file-inspector": () => (
    <div className="cx-docs-article">
      <h1>File Inspector</h1>
      <p>
        The File Inspector module analyzes local files for metadata, MIME type
        identification, file size, embedded hash signatures and other
        file-level indicators.
      </p>
      <h2>Usage</h2>
      <CodeBlock
        code="python -m cyberx file --path <file-path> [options]"
        language="bash"
      />
      <h2>Examples</h2>
      <CodeBlock
        code="# Inspect a file\npython -m cyberx file --path ./document.pdf\n\n# Output JSON report\npython -m cyberx file --path ./archive.zip --json"
        language="bash"
      />
      <h2>What it reports</h2>
      <ul>
        <li>File name and path</li>
        <li>File size (bytes and human-readable)</li>
        <li>MIME type (magic byte detection)</li>
        <li>File extension</li>
        <li>MD5, SHA-256 hashes</li>
        <li>Last modified timestamp</li>
        <li>MIME type / extension mismatch detection</li>
      </ul>
    </div>
  ),

  "port-checker": () => (
    <div className="cx-docs-article">
      <h1>Port Checker</h1>
      <p>
        The Port Checker module scans specified TCP ports on a target host and
        reports their open, closed or filtered state along with common service
        associations.
      </p>
      <h2>Usage</h2>
      <CodeBlock
        code="python -m cyberx port <target> [options]"
        language="bash"
      />
      <h2>Examples</h2>
      <CodeBlock
        code="# Check common ports\npython -m cyberx port example.com\n\n# Check specific ports\npython -m cyberx port example.com --ports 22,80,443,8080\n\n# Check a port range\npython -m cyberx port example.com --range 1-1024"
        language="bash"
      />
      <h2>Options</h2>
      <ul>
        <li>
          <code>--ports LIST</code> — Comma-separated list of ports
        </li>
        <li>
          <code>--range RANGE</code> — Port range (e.g. 1-1024)
        </li>
        <li>
          <code>--timeout INT</code> — Connection timeout per port in seconds
        </li>
      </ul>
      <blockquote>
        Only scan hosts you own or have explicit permission to test. Unauthorized
        port scanning may be illegal in your jurisdiction.
      </blockquote>
    </div>
  ),

  "unified-scan": () => (
    <div className="cx-docs-article">
      <h1>Unified Scan</h1>
      <p>
        The Unified Scan command runs all available CyberX modules against a
        single target and produces a comprehensive combined report.
      </p>
      <h2>Usage</h2>
      <CodeBlock
        code="python -m cyberx scan <target> [options]"
        language="bash"
      />
      <h2>Examples</h2>
      <CodeBlock
        code="# Full unified scan\npython -m cyberx scan example.com\n\n# Save report to custom directory\npython -m cyberx scan example.com --output ./my-reports\n\n# JSON output only\npython -m cyberx scan example.com --json"
        language="bash"
      />
      <h2>Modules included</h2>
      <ul>
        <li>
          <Link href="/docs/commands/url-scanner">URL Scanner</Link>
        </li>
        <li>
          <Link href="/docs/commands/dns-lookup">DNS Lookup</Link>
        </li>
        <li>
          <Link href="/docs/commands/ip-intelligence">IP Intelligence</Link>
        </li>
        <li>
          <Link href="/docs/commands/port-checker">Port Checker</Link> (common
          ports)
        </li>
      </ul>
      <h2>Report output</h2>
      <p>
        The unified scan produces a single consolidated JSON report with
        findings from all modules, deduplicated and sorted by severity. See{" "}
        <Link href="/docs/reports">Reports</Link> for the report format.
      </p>
    </div>
  ),
};

export async function generateStaticParams() {
  return Object.keys(COMMAND_CONTENT).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return { title: COMMAND_TITLES[slug as CommandSlug] ?? "Command Reference" };
}

const ALL_DOC_PAGES = DOC_NAV.flatMap((g) => g.items);

export default async function CommandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = COMMAND_CONTENT[slug as CommandSlug];
  const currentHref = `/docs/commands/${slug}`;
  const idx = ALL_DOC_PAGES.findIndex((p) => p.href === currentHref);
  const prev = idx > 0 ? ALL_DOC_PAGES[idx - 1] : null;
  const next = idx < ALL_DOC_PAGES.length - 1 ? ALL_DOC_PAGES[idx + 1] : null;

  if (!content) {
    return (
      <div className="cx-docs-article">
        <h1>Command not found</h1>
        <p>
          <Link href="/docs/commands/url-scanner">
            Browse available commands →
          </Link>
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="cx-breadcrumbs">
        <Link href="/docs">Docs</Link>
        <span className="cx-breadcrumb-sep" aria-hidden="true">/</span>
        <span>Commands</span>
        <span className="cx-breadcrumb-sep" aria-hidden="true">/</span>
        <span style={{ color: "var(--cx-text-secondary)" }}>
          {COMMAND_TITLES[slug as CommandSlug] ?? slug}
        </span>
      </div>

      {content()}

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
