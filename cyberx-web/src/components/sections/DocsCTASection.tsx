"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const DOC_LINKS = [
  { label: "Getting Started", href: "/docs/getting-started", desc: "Set up and run your first scan" },
  { label: "Installation", href: "/docs/installation", desc: "Requirements and setup guide" },
  { label: "Commands", href: "/docs/commands/url-scanner", desc: "Full command reference" },
  { label: "Modules", href: "/docs/commands/url-scanner", desc: "Per-module documentation" },
  { label: "Reports", href: "/docs/reports", desc: "JSON report format and severity" },
  { label: "Configuration", href: "/docs/configuration", desc: "Runtime configuration options" },
];

export default function DocsCTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cx-docs-cta-content",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="cx-scene cx-scene-docs"
      aria-label="Documentation"
    >
      <div className="cx-container">
        <div className="cx-docs-cta-content">
          <div>
            <span className="cx-label">
              <span className="cx-label-accent">REF</span> Documentation
            </span>
            <h2
              className="cx-display"
              style={{ marginTop: "16px", marginBottom: "16px" }}
            >
              Everything you need to know
            </h2>
            <p className="cx-section-subheading">
              Comprehensive documentation for every module, command, report
              format and configuration option.
            </p>
            <Link
              href="/docs"
              className="cx-button cx-button-primary"
              style={{ marginTop: "28px" }}
            >
              <BookOpen size={15} aria-hidden="true" />
              Browse Documentation
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
            }}
          >
            {DOC_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: "block",
                  padding: "14px 16px",
                  background: "var(--cx-surface-hover)",
                  border: "1px solid var(--cx-border)",
                  borderRadius: "10px",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "rgba(198,255,69,0.3)";
                  el.style.background = "rgba(198,255,69,0.04)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "var(--cx-border)";
                  el.style.background = "var(--cx-surface-hover)";
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "var(--cx-text)",
                    marginBottom: "3px",
                  }}
                >
                  {link.label}
                </div>
                <div
                  style={{ fontSize: "11px", color: "var(--cx-text-muted)" }}
                >
                  {link.desc}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .cx-docs-cta-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 56px;
          align-items: center;
        }
        @media (max-width: 860px) {
          .cx-docs-cta-content {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }
      `}</style>
    </section>
  );
}
