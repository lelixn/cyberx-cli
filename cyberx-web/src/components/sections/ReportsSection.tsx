"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Finding {
  id: string;
  severity: "INFO" | "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  module: string;
  title: string;
  detail: string;
}

const FINDINGS: Finding[] = [
  {
    id: "F-001",
    severity: "CRITICAL",
    module: "URL Scanner",
    title: "SSL Certificate Expired",
    detail: "Certificate expired 14 days ago. All traffic is at risk.",
  },
  {
    id: "F-002",
    severity: "HIGH",
    module: "Port Checker",
    title: "Port 23 (Telnet) Open",
    detail: "Unencrypted remote access protocol exposed on the public interface.",
  },
  {
    id: "F-003",
    severity: "MEDIUM",
    module: "URL Scanner",
    title: "X-Frame-Options Header Missing",
    detail: "Target is potentially vulnerable to clickjacking attacks.",
  },
  {
    id: "F-004",
    severity: "MEDIUM",
    module: "Password Auditor",
    title: "Weak Password Detected",
    detail: "Entropy below 40 bits. Dictionary pattern found.",
  },
  {
    id: "F-005",
    severity: "LOW",
    module: "DNS Lookup",
    title: "DNSSEC Not Configured",
    detail: "Domain is not protected against DNS spoofing.",
  },
  {
    id: "F-006",
    severity: "INFO",
    module: "IP Intelligence",
    title: "Hosting Provider Identified",
    detail: "ASN: AS15133 — Edgecast Networks, Los Angeles, US.",
  },
];

const SEVERITY_CONFIG = {
  CRITICAL: { badge: "cx-badge-critical", dot: "#ff5757", bar: 1 },
  HIGH: { badge: "cx-badge-high", dot: "#ff8c32", bar: 0.75 },
  MEDIUM: { badge: "cx-badge-medium", dot: "#f0b900", bar: 0.5 },
  LOW: { badge: "cx-badge-low", dot: "#c6ff45", bar: 0.25 },
  INFO: { badge: "cx-badge-info", dot: "#60a5fa", bar: 0.1 },
};

const STATS = [
  { label: "Total Findings", value: "6", color: "var(--cx-text)" },
  { label: "Critical", value: "1", color: "#ff5757" },
  { label: "High", value: "1", color: "#ff8c32" },
  { label: "Medium", value: "2", color: "#f0b900" },
  { label: "Low", value: "1", color: "var(--cx-lime)" },
  { label: "Info", value: "1", color: "#60a5fa" },
];

export default function ReportsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cx-report-header",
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
        ".cx-report-stat",
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          stagger: 0.07,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".cx-report-stats",
            start: "top 85%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".cx-finding-row",
        { opacity: 0, x: -16 },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".cx-findings-list",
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
      id="reports"
      ref={sectionRef}
      className="cx-scene cx-scene-reports"
      aria-label="Security Reports"
    >
      <div className="cx-container">
        {/* Header */}
        <div
          className="cx-report-header"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginBottom: "48px",
            maxWidth: "580px",
          }}
        >
          <span className="cx-label">
            <span className="cx-label-accent">05</span> Intelligence
          </span>
          <h2 className="cx-display">
            Structured security reports
          </h2>
          <p className="cx-section-subheading">
            Every scan produces a standardized JSON report with severity
            classification from INFO to CRITICAL. Sample findings shown below
            are illustrative.
          </p>
        </div>

        {/* Stats */}
        <div
          className="cx-report-stats"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: "12px",
            marginBottom: "32px",
          }}
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="cx-report-stat cx-surface"
              style={{ padding: "16px", textAlign: "center" }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  letterSpacing: "-0.04em",
                  color: stat.color,
                  fontFamily: "var(--font-geist-mono), monospace",
                  lineHeight: 1,
                  marginBottom: "6px",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "10px",
                  color: "var(--cx-text-muted)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-geist-mono), monospace",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Findings list */}
        <div
          className="cx-findings-list cx-surface"
          style={{ overflow: "hidden" }}
        >
          {/* Table header */}
          <div
            className="cx-findings-head"
            style={{
              display: "grid",
              gridTemplateColumns: "80px 100px 1fr 1fr",
              gap: "16px",
              padding: "12px 20px",
              borderBottom: "1px solid var(--cx-border)",
              fontSize: "10px",
              color: "var(--cx-text-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontFamily: "var(--font-geist-mono), monospace",
            }}
          >
            <span>ID</span>
            <span>Severity</span>
            <span>Finding</span>
            <span>Module</span>
          </div>

          {FINDINGS.map((f) => {
            const cfg = SEVERITY_CONFIG[f.severity];
            return (
              <div
                key={f.id}
                className="cx-finding-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "80px 100px 1fr 1fr",
                  gap: "16px",
                  padding: "14px 20px",
                  borderBottom: "1px solid var(--cx-border)",
                  alignItems: "flex-start",
                  transition: "background 0.15s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background =
                    "var(--cx-surface-hover)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "";
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    color: "var(--cx-text-muted)",
                    fontFamily: "var(--font-geist-mono), monospace",
                    paddingTop: "2px",
                  }}
                >
                  {f.id}
                </span>
                <span>
                  <span className={`cx-badge ${cfg.badge}`}>
                    <span
                      style={{
                        width: "5px",
                        height: "5px",
                        borderRadius: "50%",
                        background: cfg.dot,
                        display: "inline-block",
                        flexShrink: 0,
                      }}
                      aria-hidden="true"
                    />
                    {f.severity}
                  </span>
                </span>
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "var(--cx-text)",
                      marginBottom: "3px",
                    }}
                  >
                    {f.title}
                  </div>
                  <div
                    style={{ fontSize: "12px", color: "var(--cx-text-muted)" }}
                  >
                    {f.detail}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "11px",
                    color: "var(--cx-text-secondary)",
                    fontFamily: "var(--font-geist-mono), monospace",
                    paddingTop: "2px",
                  }}
                >
                  {f.module}
                </span>
              </div>
            );
          })}
        </div>

        <p
          style={{
            fontSize: "11px",
            color: "var(--cx-text-muted)",
            marginTop: "12px",
            fontFamily: "var(--font-geist-mono), monospace",
            textAlign: "center",
          }}
        >
          Illustrative data — not results from a real scan
        </p>
      </div>
    </section>
  );
}
