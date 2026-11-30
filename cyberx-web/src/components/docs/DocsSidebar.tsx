"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOC_NAV } from "@/lib/docs-nav";
export type { NavItem, NavGroup } from "@/lib/docs-nav";
export { DOC_NAV };

export default function DocsSidebar() {
  const pathname = usePathname();

  return (
    <aside className="cx-docs-sidebar" aria-label="Documentation navigation">
      <div style={{ padding: "0 12px 16px", marginBottom: "8px" }}>
        <Link
          href="/docs"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "13px",
            fontWeight: 600,
            color: "var(--cx-text)",
          }}
        >
          <span
            style={{
              width: "22px",
              height: "22px",
              background: "var(--cx-lime)",
              borderRadius: "5px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "9px",
              fontWeight: 800,
              color: "var(--cx-bg)",
              fontFamily: "var(--font-geist-mono), monospace",
              flexShrink: 0,
            }}
          >
            CX
          </span>
          Documentation
        </Link>
      </div>

      {DOC_NAV.map((group) => (
        <div key={group.title} className="cx-sidebar-group">
          <div className="cx-sidebar-group-title">{group.title}</div>
          {group.items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`cx-sidebar-link${isActive ? " active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.title}
              </Link>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
