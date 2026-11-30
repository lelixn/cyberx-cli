"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

interface SearchResult {
  title: string;
  href: string;
  excerpt: string;
}

const SEARCH_INDEX: SearchResult[] = [
  { title: "Introduction", href: "/docs/introduction", excerpt: "Overview of CyberX and its capabilities." },
  { title: "Installation", href: "/docs/installation", excerpt: "How to install CyberX and its dependencies." },
  { title: "Getting Started", href: "/docs/getting-started", excerpt: "Run your first security scan with CyberX." },
  { title: "CLI Usage", href: "/docs/cli-usage", excerpt: "Global flags, options and command structure." },
  { title: "URL Scanner", href: "/docs/commands/url-scanner", excerpt: "Scan URLs for HTTP status, SSL and security headers." },
  { title: "IP Intelligence", href: "/docs/commands/ip-intelligence", excerpt: "Resolve IP addresses with geolocation and ASN data." },
  { title: "Hash Analyzer", href: "/docs/commands/hash-analyzer", excerpt: "Compute and verify file or string hashes." },
  { title: "Password Auditor", href: "/docs/commands/password-auditor", excerpt: "Audit password strength and entropy." },
  { title: "DNS Lookup", href: "/docs/commands/dns-lookup", excerpt: "Query DNS records for any domain." },
  { title: "File Inspector", href: "/docs/commands/file-inspector", excerpt: "Inspect file metadata, MIME type and hashes." },
  { title: "Port Checker", href: "/docs/commands/port-checker", excerpt: "Check open ports on a target host." },
  { title: "Unified Scan", href: "/docs/commands/unified-scan", excerpt: "Run all modules in a single coordinated scan." },
  { title: "Reports", href: "/docs/reports", excerpt: "JSON report format and severity classification." },
  { title: "Configuration", href: "/docs/configuration", excerpt: "Runtime configuration and environment variables." },
  { title: "Troubleshooting", href: "/docs/troubleshooting", excerpt: "Common issues and how to resolve them." },
  { title: "Contributing", href: "/docs/contributing", excerpt: "How to contribute to the CyberX project." },
];

export default function DocsSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleSearch = useCallback((q: string) => {
    setQuery(q);
    if (!q.trim()) {
      setResults([]);
      return;
    }
    const lower = q.toLowerCase();
    const filtered = SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(lower) ||
        item.excerpt.toLowerCase().includes(lower)
    ).slice(0, 6);
    setResults(filtered);
  }, []);

  const handleSelect = (href: string) => {
    router.push(href);
    setQuery("");
    setResults([]);
    setOpen(false);
  };

  return (
    <div
      style={{
        position: "relative",
        margin: "0 12px 20px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "var(--cx-surface)",
          border: "1px solid var(--cx-border)",
          borderRadius: "8px",
          padding: "8px 12px",
          transition: "border-color 0.2s ease",
        }}
        onFocus={() => setOpen(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setTimeout(() => setOpen(false), 150);
          }
        }}
      >
        <Search size={13} style={{ color: "var(--cx-text-muted)", flexShrink: 0 }} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search docs…"
          aria-label="Search documentation"
          style={{
            flex: 1,
            background: "none",
            border: "none",
            outline: "none",
            fontSize: "13px",
            color: "var(--cx-text)",
            fontFamily: "inherit",
          }}
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setResults([]); }}
            aria-label="Clear search"
            style={{ color: "var(--cx-text-muted)", display: "flex" }}
          >
            <X size={12} aria-hidden="true" />
          </button>
        )}
      </div>

      {open && results.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            right: 0,
            background: "var(--cx-surface)",
            border: "1px solid var(--cx-border-strong)",
            borderRadius: "10px",
            overflow: "hidden",
            zIndex: 50,
            boxShadow: "0 16px 48px rgba(0,0,0,0.4)",
          }}
          role="listbox"
          aria-label="Search results"
        >
          {results.map((result) => (
            <button
              key={result.href}
              role="option"
              onClick={() => handleSelect(result.href)}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "2px",
                width: "100%",
                padding: "10px 14px",
                textAlign: "left",
                transition: "background 0.15s ease",
                cursor: "pointer",
                background: "none",
                border: "none",
                borderBottom: "1px solid var(--cx-border)",
                fontFamily: "inherit",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "var(--cx-surface-hover)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "";
              }}
            >
              <span style={{ fontSize: "13px", fontWeight: 500, color: "var(--cx-text)" }}>
                {result.title}
              </span>
              <span style={{ fontSize: "11px", color: "var(--cx-text-muted)" }}>
                {result.excerpt}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
