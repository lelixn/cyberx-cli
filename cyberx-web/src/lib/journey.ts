export const JOURNEY = [
  { id: "hero", num: "01", label: "CORE", href: "#hero" },
  { id: "capabilities", num: "02", label: "CAPABILITIES", href: "#capabilities" },
  { id: "modules", num: "03", label: "MODULES", href: "#modules" },
  { id: "terminal", num: "04", label: "TERMINAL", href: "#terminal" },
  { id: "reports", num: "05", label: "INTELLIGENCE", href: "#reports" },
  { id: "installation", num: "06", label: "INSTALL", href: "#installation" },
  { id: "opensource", num: "07", label: "OPEN SOURCE", href: "#opensource" },
] as const;

export type JourneyId = (typeof JOURNEY)[number]["id"];

export const GITHUB_URL = "https://github.com/lelixn/cyberx-cli";
