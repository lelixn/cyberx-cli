"use client";

import Link from "next/link";

interface TOCItem {
  id: string;
  title: string;
  level: number;
}

interface TableOfContentsProps {
  items: TOCItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  if (items.length === 0) return null;

  return (
    <nav
      className="cx-docs-toc"
      aria-label="Table of contents"
      style={{
        position: "sticky",
        top: "84px",
        display: "none",
        flexDirection: "column",
        gap: "4px",
      }}
    >
      <div
        style={{
          fontSize: "10px",
          fontFamily: "var(--font-geist-mono), monospace",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--cx-text-muted)",
          marginBottom: "10px",
        }}
      >
        On this page
      </div>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          style={{
            fontSize: "12px",
            color: "var(--cx-text-secondary)",
            transition: "color 0.2s ease",
            paddingLeft: item.level === 3 ? "12px" : "0",
            lineHeight: 1.5,
            paddingBlock: "3px",
            display: "block",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.color =
              "var(--cx-lime)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.color =
              "var(--cx-text-secondary)";
          }}
        >
          {item.title}
        </a>
      ))}
    </nav>
  );
}
