"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Copy, Check, Terminal } from "lucide-react";
import { INSTALL_STEPS } from "@/lib/modules";

gsap.registerPlugin(ScrollTrigger);

function CodeLine({ code, label }: { code: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard
      .writeText(code)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <div className="cx-code-block">
      <div className="cx-code-block-header">
        <span>{label}</span>
        <button className="cx-code-copy" onClick={handleCopy} aria-label="Copy code">
          {copied ? (
            <>
              <Check size={11} aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy size={11} aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="cx-code-content">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function InstallationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cx-install-header",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".cx-install-step",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".cx-install-steps",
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
      id="installation"
      ref={sectionRef}
      className="cx-scene cx-scene-install"
      aria-label="Installation"
    >
      <div className="cx-container">
        <div className="cx-install-layout">
          {/* Left */}
          <div className="cx-install-header">
            <span className="cx-label">
              <span className="cx-label-accent">06</span> Installation
            </span>
            <h2
              className="cx-display"
              style={{ marginTop: "16px", marginBottom: "16px" }}
            >
              Get running in minutes
            </h2>
            <p className="cx-section-subheading">
              CyberX is a Python CLI toolkit. Install it by cloning the
              repository and installing the dependencies with pip.
            </p>

            <div
              style={{
                marginTop: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "14px 16px",
                  background: "var(--cx-surface)",
                  border: "1px solid var(--cx-border)",
                  borderRadius: "10px",
                }}
              >
                <Terminal
                  size={16}
                  style={{ color: "var(--cx-lime)", flexShrink: 0 }}
                  aria-hidden="true"
                />
                <div>
                  <div
                    style={{ fontSize: "13px", fontWeight: 500, marginBottom: "2px" }}
                  >
                    Python 3.8+
                  </div>
                  <div
                    style={{ fontSize: "12px", color: "var(--cx-text-muted)" }}
                  >
                    Required runtime environment
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "14px 16px",
                  background: "var(--cx-surface)",
                  border: "1px solid var(--cx-border)",
                  borderRadius: "10px",
                }}
              >
                <span
                  style={{
                    fontSize: "14px",
                    color: "var(--cx-lime)",
                    flexShrink: 0,
                    fontFamily: "var(--font-geist-mono), monospace",
                  }}
                  aria-hidden="true"
                >
                  pip
                </span>
                <div>
                  <div
                    style={{ fontSize: "13px", fontWeight: 500, marginBottom: "2px" }}
                  >
                    pip (bundled with Python)
                  </div>
                  <div
                    style={{ fontSize: "12px", color: "var(--cx-text-muted)" }}
                  >
                    Package installer for dependencies
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — steps */}
          <div
            className="cx-install-steps"
            style={{ display: "flex", flexDirection: "column", gap: "24px" }}
          >
            {INSTALL_STEPS.map((step) => (
              <div key={step.step} className="cx-install-step">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "11px",
                      color: "var(--cx-lime)",
                      fontWeight: 600,
                    }}
                  >
                    {step.step}
                  </span>
                  <span
                    style={{ fontSize: "14px", fontWeight: 500, color: "var(--cx-text)" }}
                  >
                    {step.title}
                  </span>
                </div>
                <CodeLine code={step.code} label="bash" />
                {step.note && (
                  <p
                    style={{
                      fontSize: "12px",
                      color: "var(--cx-text-muted)",
                      marginTop: "6px",
                      lineHeight: 1.5,
                    }}
                  >
                    {step.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .cx-install-layout {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 64px;
          align-items: flex-start;
        }
        @media (max-width: 860px) {
          .cx-install-layout {
            grid-template-columns: 1fr;
            gap: 36px;
          }
        }
      `}</style>
    </section>
  );
}
