export interface NavItem {
  title: string;
  href: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const DOC_NAV: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { title: "Introduction", href: "/docs/introduction" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Getting Started", href: "/docs/getting-started" },
      { title: "CLI Usage", href: "/docs/cli-usage" },
    ],
  },
  {
    title: "Commands",
    items: [
      { title: "URL Scanner", href: "/docs/commands/url-scanner" },
      { title: "IP Intelligence", href: "/docs/commands/ip-intelligence" },
      { title: "Hash Analyzer", href: "/docs/commands/hash-analyzer" },
      { title: "Password Auditor", href: "/docs/commands/password-auditor" },
      { title: "DNS Lookup", href: "/docs/commands/dns-lookup" },
      { title: "File Inspector", href: "/docs/commands/file-inspector" },
      { title: "Port Checker", href: "/docs/commands/port-checker" },
      { title: "Unified Scan", href: "/docs/commands/unified-scan" },
    ],
  },
  {
    title: "Reference",
    items: [
      { title: "Reports", href: "/docs/reports" },
      { title: "Configuration", href: "/docs/configuration" },
      { title: "Troubleshooting", href: "/docs/troubleshooting" },
      { title: "Contributing", href: "/docs/contributing" },
    ],
  },
];
