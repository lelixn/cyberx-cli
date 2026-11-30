"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Copy, Check, RotateCcw } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type DemoKey = "unified" | "dns" | "hash" | "password";

interface DemoLine {
  type: "cmd" | "output" | "success" | "warn" | "error" | "info" | "blank";
  text: string;
}

const DEMOS: Record<DemoKey, { label: string; command: string; lines: DemoLine[] }> = {
  unified: {
    label: "Unified Scan",
    command: "cyberx scan example.com",
    lines: [
      { type: "cmd", text: "cyberx scan example.com" },
      { type: "info", text: "── CyberX Unified Scan ──────────────────────────" },
      { type: "output", text: "  Target: example.com" },
      { type: "blank", text: "" },
      { type: "info", text: "▶ URL Scanner" },
      { type: "success", text: "  ✓ Status: 200 OK · HTTPS enabled" },
      { type: "warn", text: "  ⚠ X-Frame-Options: not set" },
      { type: "blank", text: "" },
      { type: "info", text: "▶ DNS Lookup" },
      { type: "success", text: "  ✓ A: 93.184.216.34" },
      { type: "success", text: "  ✓ MX: mail.example.com" },
      { type: "blank", text: "" },
      { type: "info", text: "▶ IP Intelligence" },
      { type: "success", text: "  ✓ Location: US · ASN: AS15133" },
      { type: "success", text: "  ✓ Threat Score: 0 / 100" },
      { type: "blank", text: "" },
      { type: "success", text: "── Report: ./reports/example.com.json ──────────" },
    ],
  },
  dns: {
    label: "DNS Lookup",
    command: "cyberx dns example.com --all",
    lines: [
      { type: "cmd", text: "cyberx dns example.com --all" },
      { type: "info", text: "── DNS Lookup ───────────────────────────────────" },
      { type: "blank", text: "" },
      { type: "output", text: "  A Record     : 93.184.216.34" },
      { type: "output", text: "  AAAA Record  : 2606:2800:21f:cb07:6820:80da:af6b:8b2c" },
      { type: "output", text: "  MX Record    : 0 mail.example.com." },
      { type: "output", text: "  NS Record    : a.iana-servers.net." },
      { type: "output", text: "  NS Record    : b.iana-servers.net." },
      { type: "output", text: "  TXT Record   : v=spf1 -all" },
      { type: "output", text: "  SOA Record   : ns1.example.com. noc.example.com." },
      { type: "blank", text: "" },
      { type: "success", text: "  ✓ 7 records resolved in 312ms" },
    ],
  },
  hash: {
    label: "Hash Analysis",
    command: "cyberx hash --file payload.bin",
    lines: [
      { type: "cmd", text: "cyberx hash --file payload.bin" },
      { type: "info", text: "── Hash Analyzer ────────────────────────────────" },
      { type: "blank", text: "" },
      { type: "output", text: "  File    : payload.bin" },
      { type: "output", text: "  Size    : 48,392 bytes" },
      { type: "blank", text: "" },
      { type: "output", text: "  MD5     : 9e107d9d372bb682..." },
      { type: "output", text: "  SHA-1   : da39a3ee5e6b4b0d..." },
      { type: "output", text: "  SHA-256 : e3b0c44298fc1c14..." },
      { type: "output", text: "  SHA-512 : cf83e1357eefb8bd..." },
      { type: "blank", text: "" },
      { type: "warn", text: "  ⚠ SHA-1 match found in threat database" },
      { type: "success", text: "  ✓ Report saved: ./reports/hash_payload.bin.json" },
    ],
  },
  password: {
    label: "Password Audit",
    command: "cyberx password --check",
    lines: [
      { type: "cmd", text: "cyberx password --check" },
      { type: "info", text: "── Password Auditor ─────────────────────────────" },
      { type: "output", text: "  Password: ●●●●●●●●●● (redacted)" },
      { type: "blank", text: "" },
      { type: "output", text: "  Length          : 10 characters" },
      { type: "warn", text: "  Uppercase        : none detected" },
      { type: "success", text: "  Numbers          : present" },
      { type: "success", text: "  Special chars    : present" },
      { type: "blank", text: "" },
      { type: "output", text: "  Entropy          : 42.3 bits" },
      { type: "warn", text: "  Strength          : MEDIUM" },
      { type: "warn", text: "  Common patterns   : dictionary word detected" },
      { type: "blank", text: "" },
      { type: "warn", text: "  ⚠ Recommendation: add uppercase characters" },
    ],
  },
};

export default function TerminalShowcase() {
  const [activeDemo, setActiveDemo] = useState<DemoKey>("unified");
  const [visibleLines, setVisibleLines] = useState<DemoLine[]>([]);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const runDemo = (key: DemoKey) => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setVisibleLines([]);
    setRunning(true);

    const lines = DEMOS[key].lines;
    lines.forEach((line, i) => {
      const timer = setTimeout(
        () => {
          setVisibleLines((prev) => [...prev, line]);
          if (i === lines.length - 1) setRunning(false);
        },
        300 + i * 180
      );
      timersRef.current.push(timer);
    });
  };

  useEffect(() => {
    runDemo(activeDemo);
    return () => timersRef.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeDemo]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [visibleLines]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cx-ts-header, .cx-ts-tabs, .cx-ts-terminal",
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleCopy = () => {
    navigator.clipboard
      .writeText(DEMOS[activeDemo].command)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <section
      id="terminal"
      ref={sectionRef}
      className="cx-scene cx-scene-terminal"
      aria-label="Terminal Showcase"
    >
      <div className="cx-container">
        {/* Header */}
        <div
          className="cx-ts-header"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "16px",
            marginBottom: "48px",
          }}
        >
          <span className="cx-label">
            <span className="cx-label-accent">04</span> Terminal world
          </span>
          <h2 className="cx-display">The CLI is the interface.</h2>
          <p className="cx-section-subheading">
            Explore simulated output from each module. No network connection
            required.
          </p>
        </div>

        {/* Demo selector tabs */}
        <div
          className="cx-ts-tabs"
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "24px",
          }}
          role="tablist"
          aria-label="Demo scenarios"
        >
          {(Object.keys(DEMOS) as DemoKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setActiveDemo(key)}
              role="tab"
              aria-selected={activeDemo === key}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                fontSize: "13px",
                fontFamily: "var(--font-geist-mono), monospace",
                border: "1px solid",
                borderColor:
                  activeDemo === key
                    ? "rgba(198,255,69,0.4)"
                    : "var(--cx-border)",
                background:
                  activeDemo === key
                    ? "var(--cx-lime-soft)"
                    : "transparent",
                color:
                  activeDemo === key
                    ? "var(--cx-lime)"
                    : "var(--cx-text-secondary)",
                transition: "all 0.2s ease",
                cursor: "pointer",
              }}
            >
              {DEMOS[key].label}
            </button>
          ))}
        </div>

        {/* Terminal */}
        <div className="cx-ts-terminal cx-terminal cx-terminal-float">
          <div className="cx-terminal-header">
            <div className="cx-terminal-dots">
              <span className="cx-terminal-dot cx-dot-red" aria-hidden="true" />
              <span className="cx-terminal-dot cx-dot-yellow" aria-hidden="true" />
              <span className="cx-terminal-dot cx-dot-green" aria-hidden="true" />
            </div>
            <div
              className="cx-terminal-title"
              style={{ flex: 1, textAlign: "left", paddingLeft: "8px" }}
            >
              {DEMOS[activeDemo].command}
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <button
                onClick={() => runDemo(activeDemo)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  fontSize: "11px",
                  color: "var(--cx-text-muted)",
                  transition: "color 0.2s",
                  cursor: "pointer",
                  background: "none",
                  border: "none",
                  fontFamily: "inherit",
                }}
                aria-label="Replay demo"
              >
                <RotateCcw size={11} aria-hidden="true" />
              </button>
              <button
                onClick={handleCopy}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  fontSize: "11px",
                  color: copied ? "var(--cx-lime)" : "var(--cx-text-muted)",
                  transition: "color 0.2s",
                  cursor: "pointer",
                  background: "none",
                  border: "none",
                  fontFamily: "inherit",
                }}
                aria-label="Copy command"
              >
                {copied ? (
                  <Check size={11} aria-hidden="true" />
                ) : (
                  <Copy size={11} aria-hidden="true" />
                )}
                {copied ? "copied" : "copy"}
              </button>
            </div>
          </div>

          <div
            ref={bodyRef}
            className="cx-terminal-body"
            style={{ maxHeight: "340px", overflowY: "auto" }}
            aria-live="polite"
          >
            {visibleLines.map((line, i) => {
              if (line.type === "blank")
                return <div key={i} style={{ height: "6px" }} />;
              if (line.type === "cmd")
                return (
                  <div key={i} className="cx-terminal-line">
                    <span className="cx-terminal-prompt" aria-hidden="true">
                      ❯
                    </span>
                    <span className="cx-terminal-cmd"> {line.text}</span>
                  </div>
                );
              const cls = {
                output: "cx-terminal-output",
                success: "cx-terminal-output cx-terminal-output-success",
                warn: "cx-terminal-output cx-terminal-output-warn",
                error: "cx-terminal-output cx-terminal-output-error",
                info: "cx-terminal-output cx-terminal-output-info",
              }[line.type] ?? "cx-terminal-output";
              return (
                <div key={i} className={cls}>
                  {line.text}
                </div>
              );
            })}
            {running && (
              <div className="cx-terminal-line">
                <span className="cx-terminal-cursor" aria-hidden="true" />
              </div>
            )}
          </div>

          <div
            style={{
              padding: "8px 16px",
              borderTop: "1px solid var(--cx-border)",
              fontSize: "10px",
              color: "var(--cx-text-muted)",
              fontFamily: "var(--font-geist-mono), monospace",
            }}
          >
            ⚡ Simulated demo output — not connected to any network target
          </div>
        </div>
      </div>
    </section>
  );
}
