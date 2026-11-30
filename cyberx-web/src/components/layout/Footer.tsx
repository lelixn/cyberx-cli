import Link from "next/link";
import { Terminal } from "lucide-react";
import { GITHUB_URL } from "@/lib/journey";

const FOOTER_LINKS = {
  Documentation: [
    { label: "Introduction", href: "/docs/introduction" },
    { label: "Installation", href: "/docs/installation" },
    { label: "Getting Started", href: "/docs/getting-started" },
    { label: "CLI Usage", href: "/docs/cli-usage" },
    { label: "Commands", href: "/docs/commands/url-scanner" },
    { label: "Reports", href: "/docs/reports" },
  ],
  Modules: [
    { label: "URL Scanner", href: "/docs/commands/url-scanner" },
    { label: "IP Intelligence", href: "/docs/commands/ip-intelligence" },
    { label: "Hash Analyzer", href: "/docs/commands/hash-analyzer" },
    { label: "Password Auditor", href: "/docs/commands/password-auditor" },
    { label: "DNS Lookup", href: "/docs/commands/dns-lookup" },
    { label: "Port Checker", href: "/docs/commands/port-checker" },
  ],
  Project: [
    { label: "GitHub", href: GITHUB_URL },
    { label: "Contributing", href: "/docs/contributing" },
    { label: "Documentation", href: "/docs" },
    { label: "License (MIT)", href: "/docs/contributing" },
    { label: "Troubleshooting", href: "/docs/troubleshooting" },
  ],
};

export default function Footer() {
  const year = 2026;

  return (
    <footer id="exit" className="cx-footer">
      <div className="cx-footer-shell">
        <div className="cx-footer-grid">
          <div>
            <Link href="/" className="cx-brand">
              <div className="cx-brand-mark">CX</div>
              <span>CyberX</span>
            </Link>
            <p className="cx-footer-brand-desc">
              An open-source Python cybersecurity toolkit for URL scanning, IP
              intelligence, hash analysis, DNS lookup, password auditing and
              unified security reporting.
            </p>
            <div style={{ marginTop: "20px" }}>
              <span className="cx-pill">
                <span className="cx-dot-indicator" />
                v0.1.0 · MIT License
              </span>
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <div className="cx-footer-col-title">{group}</div>
              {links.map((link) =>
                link.href.startsWith("http") ? (
                  <a
                    key={link.label}
                    href={link.href}
                    className="cx-footer-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link key={link.label} href={link.href} className="cx-footer-link">
                    {link.label}
                  </Link>
                )
              )}
            </div>
          ))}
        </div>

        <div className="cx-footer-bottom">
          <div>© {year} CyberX. Open-source under the MIT License.</div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Terminal size={12} aria-hidden="true" />
            Built for the terminal.
          </div>
        </div>
      </div>
    </footer>
  );
}
