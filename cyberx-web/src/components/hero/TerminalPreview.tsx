"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { RotateCcw } from "lucide-react";

type LineType = "cmd" | "output" | "success" | "warn" | "error" | "info" | "blank";

interface TermLine {
  type: LineType;
  text: string;
  delay: number;
}

const DEMO_LINES: TermLine[] = [
  { type: "cmd", text: "cyberx scan example.com", delay: 400 },
  { type: "info", text: "── Initializing CyberX v0.1.0 ──────────────────", delay: 900 },
  { type: "output", text: "  Target   : example.com", delay: 1100 },
  { type: "output", text: "  Mode     : unified", delay: 1250 },
  { type: "output", text: "  Format   : JSON + Terminal", delay: 1400 },
  { type: "blank", text: "", delay: 1550 },
  { type: "info", text: "▶ Running URL Scanner…", delay: 1700 },
  { type: "success", text: "  ✓ Status        : 200 OK", delay: 2100 },
  { type: "success", text: "  ✓ HTTPS         : enabled", delay: 2300 },
  { type: "output", text: "  ○ Redirect      : http → https", delay: 2500 },
  { type: "warn", text: "  ⚠ X-Frame-Options: not set", delay: 2700 },
  { type: "blank", text: "", delay: 2900 },
  { type: "info", text: "▶ Running DNS Lookup…", delay: 3100 },
  { type: "success", text: "  ✓ A             : 93.184.216.34", delay: 3450 },
  { type: "success", text: "  ✓ MX            : mail.example.com", delay: 3600 },
  { type: "output", text: "  ○ NS            : a.iana-servers.net", delay: 3750 },
  { type: "blank", text: "", delay: 3900 },
  { type: "info", text: "▶ Running IP Intelligence…", delay: 4100 },
  { type: "success", text: "  ✓ Location      : US / California", delay: 4450 },
  { type: "success", text: "  ✓ ASN           : AS15133 Edgecast", delay: 4650 },
  { type: "output", text: "  ○ Threat Score  : 0 / 100", delay: 4850 },
  { type: "blank", text: "", delay: 5050 },
  { type: "success", text: "── Report saved to: ./reports/example.com.json ─", delay: 5300 },
  { type: "success", text: "   Summary: 3 findings (1 warn, 2 info, 0 critical)", delay: 5500 },
  { type: "blank", text: "", delay: 5700 },
  { type: "output", text: "  Scan completed in 1.84s", delay: 5900 },
];

function getLineClass(type: LineType): string {
  switch (type) {
    case "success": return "cx-terminal-output-success";
    case "warn": return "cx-terminal-output-warn";
    case "error": return "cx-terminal-output-error";
    case "info": return "cx-terminal-output-info";
    case "blank": return "";
    default: return "cx-terminal-output";
  }
}

export default function TerminalPreview() {
  const [visibleLines, setVisibleLines] = useState<TermLine[]>([]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const startDemo = () => {
    // Clear any running timers
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setVisibleLines([]);
    setRunning(true);
    setDone(false);

    DEMO_LINES.forEach((line, i) => {
      const timer = setTimeout(() => {
        setVisibleLines((prev) => [...prev, line]);
        if (i === DEMO_LINES.length - 1) {
          setRunning(false);
          setDone(true);
        }
      }, line.delay);
      timersRef.current.push(timer);
    });
  };

  // Auto-start on mount
  useEffect(() => {
    const timer = setTimeout(startDemo, 600);
    return () => {
      clearTimeout(timer);
      timersRef.current.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [visibleLines]);

  // Animate new lines
  useEffect(() => {
    if (visibleLines.length > 0) {
      const lines = bodyRef.current?.querySelectorAll(".cx-term-line-anim");
      const last = lines?.[lines.length - 1];
      if (last) {
        gsap.fromTo(last, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.2, ease: "power2.out" });
      }
    }
  }, [visibleLines]);

  return (
    <div
      className="cx-terminal"
      style={{
        background: "rgba(13, 14, 11, 0.93)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow:
          "0 24px 70px rgba(0,0,0,0.7), 0 0 0 1px rgba(198,255,69,0.18), inset 0 1px 0 rgba(255,255,255,0.05)",
      }}
    >
      {/* Header */}
      <div className="cx-terminal-header">
        <div className="cx-terminal-dots">
          <span className="cx-terminal-dot cx-dot-red" aria-hidden="true" />
          <span className="cx-terminal-dot cx-dot-yellow" aria-hidden="true" />
          <span className="cx-terminal-dot cx-dot-green" aria-hidden="true" />
        </div>
        <div className="cx-terminal-title">cyberx — simulated demo output</div>
        <button
          onClick={startDemo}
          aria-label="Replay terminal demo"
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
            padding: "2px 4px",
            borderRadius: "4px",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--cx-lime)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--cx-text-muted)")}
        >
          <RotateCcw size={11} aria-hidden="true" />
          {done ? "replay" : ""}
        </button>
      </div>

      {/* Body */}
      <div
        ref={bodyRef}
        className="cx-terminal-body"
        style={{
          maxHeight: "400px",
          overflowY: "auto",
          scrollbarWidth: "thin",
        }}
        aria-live="polite"
        aria-label="Terminal output"
      >
        {visibleLines.map((line, i) => {
          if (line.type === "blank") {
            return <div key={i} className="cx-term-line-anim" style={{ height: "6px" }} />;
          }
          if (line.type === "cmd") {
            return (
              <div key={i} className="cx-terminal-line cx-term-line-anim">
                <span className="cx-terminal-prompt" aria-hidden="true">❯</span>
                <span className="cx-terminal-cmd"> {line.text}</span>
              </div>
            );
          }
          return (
            <div
              key={i}
              className={`cx-terminal-output cx-term-line-anim ${getLineClass(line.type)}`}
            >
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

      {/* Footer label */}
      <div
        style={{
          padding: "8px 16px",
          borderTop: "1px solid var(--cx-border)",
          fontSize: "10px",
          color: "var(--cx-text-muted)",
          fontFamily: "var(--font-geist-mono), monospace",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>⚡ SIMULATED OUTPUT — not a real scan</span>
        <span style={{ color: done ? "var(--cx-lime)" : "var(--cx-text-muted)" }}>
          {done ? "● complete" : running ? "● running…" : ""}
        </span>
      </div>
    </div>
  );
}
