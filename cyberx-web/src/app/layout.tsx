import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CyberX — Open Source Security Toolkit",
    template: "%s | CyberX",
  },
  description:
    "CyberX is an open-source Python cybersecurity toolkit for URL scanning, IP intelligence, hash analysis, DNS lookup, password auditing and unified security reporting.",
  keywords: [
    "CyberX",
    "Cybersecurity",
    "Security Toolkit",
    "CLI",
    "Open Source",
    "Python",
    "URL Scanner",
    "IP Intelligence",
    "Hash Analyzer",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="cx-app-content">{children}</div>
      </body>
    </html>
  );
}
