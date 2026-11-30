export const MODULES = [
  {
    key: "url",
    name: "URL Scanner",
    cmd: "cyberx url",
    desc: "Analyzes HTTP/HTTPS endpoints for status codes, redirect chains, SSL/TLS validity, security headers and content metadata.",
    tags: ["HTTP", "SSL", "Headers"],
    accent: "lime" as const,
  },
  {
    key: "ip",
    name: "IP Intelligence",
    cmd: "cyberx ip",
    desc: "Resolves hostnames, geolocation, ASN, ISP and threat intelligence data for any IP address.",
    tags: ["Geolocation", "ASN", "Threat"],
    accent: "lime" as const,
  },
  {
    key: "hash",
    name: "Hash Analyzer",
    cmd: "cyberx hash",
    desc: "Computes MD5, SHA-1, SHA-256 and SHA-512 digests for files or strings and compares against known hash values.",
    tags: ["MD5", "SHA-256", "SHA-512"],
    accent: "lime" as const,
  },
  {
    key: "password",
    name: "Password Auditor",
    cmd: "cyberx password",
    desc: "Evaluates password strength, entropy, complexity and common pattern detection without transmitting data externally.",
    tags: ["Entropy", "Strength", "Patterns"],
    accent: "yellow" as const,
  },
  {
    key: "dns",
    name: "DNS Lookup",
    cmd: "cyberx dns",
    desc: "Queries DNS record types including A, AAAA, MX, NS, TXT, CNAME and SOA for any domain.",
    tags: ["A/AAAA", "MX", "TXT", "NS"],
    accent: "lime" as const,
  },
  {
    key: "file",
    name: "File Inspector",
    cmd: "cyberx file",
    desc: "Inspects files for metadata, MIME type, hash signatures, size analysis and embedded data indicators.",
    tags: ["MIME", "Metadata", "Hashes"],
    accent: "lime" as const,
  },
  {
    key: "port",
    name: "Port Checker",
    cmd: "cyberx port",
    desc: "Scans specified ports on a target host to determine open, closed or filtered states and associated services.",
    tags: ["TCP", "UDP", "Services"],
    accent: "lime" as const,
  },
  {
    key: "scan",
    name: "Unified Scan",
    cmd: "cyberx scan",
    desc: "Runs available modules in a single coordinated scan and produces a comprehensive unified report.",
    tags: ["All Modules", "Combined"],
    accent: "lime" as const,
    featured: true,
  },
  {
    key: "report",
    name: "Report Engine",
    cmd: "cyberx report",
    desc: "Generates standardized structured JSON reports with severity classification from INFO to CRITICAL.",
    tags: ["JSON", "Severity", "Structured"],
    accent: "yellow" as const,
  },
] as const;

export const CAPABILITIES = [
  {
    title: "Modular security toolkit",
    body: "Each command is a focused module. Use one tool or compose a unified scan.",
  },
  {
    title: "URL analysis",
    body: "Inspect status codes, redirects, TLS and security headers from the CLI.",
  },
  {
    title: "IP intelligence",
    body: "Resolve host, ASN, ISP and geolocation context for an address.",
  },
  {
    title: "DNS lookup",
    body: "Query A, AAAA, MX, NS, TXT, CNAME and SOA records.",
  },
  {
    title: "Hash analysis",
    body: "Compute MD5, SHA-1, SHA-256 and SHA-512 for files or strings.",
  },
  {
    title: "Password auditing",
    body: "Measure entropy and common patterns locally — no external telemetry.",
  },
  {
    title: "File inspection",
    body: "Read MIME type, metadata and hash signatures from a file path.",
  },
  {
    title: "Port checking",
    body: "Probe specified ports and report open, closed or filtered state.",
  },
  {
    title: "Unified scans",
    body: "Coordinate modules against a target and collect one report.",
  },
  {
    title: "JSON report generation",
    body: "Export structured findings with severity for local tooling.",
  },
] as const;

export const INSTALL_STEPS = [
  {
    step: "01",
    title: "Prerequisites",
    code: "python --version\n# Python 3.8 or higher required",
    note: "Ensure Python 3.8+ is installed on your system.",
  },
  {
    step: "02",
    title: "Clone the repository",
    code: "git clone https://github.com/cyberx-cli/cyberx\ncd cyberx",
    note: "Clone the CyberX repository from GitHub.",
  },
  {
    step: "03",
    title: "Install dependencies",
    code: "pip install -r requirements.txt",
    note: "Install required Python packages from the requirements file.",
  },
  {
    step: "04",
    title: "Verify installation",
    code: "python -m cyberx --version\n# CyberX v0.1.0",
    note: "Confirm CyberX is installed and responding.",
  },
  {
    step: "05",
    title: "Run your first scan",
    code: "python -m cyberx scan example.com",
    note: "Replace example.com with a domain you have permission to scan.",
  },
] as const;
