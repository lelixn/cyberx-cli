"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Terminal, FileText, ArrowRight, Shield } from "lucide-react";
import SecuritySquare from "./SecuritySquare";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.12 });
      tl.fromTo(
        ".cx-hero-badge",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
      )
        .fromTo(
          ".cx-hero-h1 .cx-hero-line",
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" },
          "-=0.12"
        )
        .fromTo(
          ".cx-hero-desc, .cx-hero-cta, .cx-hero-meta, .cx-hero-scroll",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power2.out" },
          "-=0.28"
        )
        .fromTo(
          ".cx-hero-object",
          { opacity: 0, y: 24, rotateY: -18 },
          { opacity: 1, y: 0, rotateY: 0, duration: 0.8, ease: "power3.out" },
          0.35
        );

      if (!prefersReduced) {
        gsap.to(".cx-hero-copy", {
          y: -48,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        gsap.to(".cx-hero-object", {
          y: 80,
          rotateY: 18,
          scale: 0.86,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={heroRef} className="cx-hero" aria-label="CyberX Core">
      <div className="cx-container cx-hero-stage">
        <div className="cx-hero-copy">
          <div className="cx-hero-badge" style={{ opacity: 0 }}>
            <span className="cx-label">
              <span className="cx-dot-indicator cx-dot-indicator-pulse" />
              <Shield size={12} style={{ color: "var(--cx-lime)" }} aria-hidden="true" />
              OPEN SOURCE SECURITY TOOLKIT
            </span>
          </div>

          <h1 className="cx-hero-h1">
            <div className="cx-hero-line" style={{ opacity: 0 }}>
              <span>Security analysis.</span>
            </div>
            <div className="cx-hero-line" style={{ opacity: 0 }}>
              <span className="cx-hero-accent">Built for the terminal.</span>
            </div>
          </h1>

          <p className="cx-hero-desc" style={{ opacity: 0 }}>
            CyberX is a modular open-source Python CLI toolkit for cybersecurity
            analysis. Scan URLs, resolve IPs, audit passwords, inspect files and
            generate structured JSON reports — all from your terminal.
          </p>

          <div className="cx-hero-actions">
            <Link href="#installation" className="cx-button cx-button-primary cx-hero-cta" style={{ opacity: 0 }}>
              <Terminal size={15} aria-hidden="true" />
              Get Started
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/docs" className="cx-button cx-button-secondary cx-hero-cta" style={{ opacity: 0 }}>
              <FileText size={15} aria-hidden="true" />
              Documentation
            </Link>
          </div>

          <div className="cx-hero-meta" style={{ opacity: 0 }}>
            {["Python 3.8+", "MIT License", "9 Modules", "Structured JSON", "Local computation"].map(
              (tag) => (
                <span key={tag} className="cx-pill">
                  {tag}
                </span>
              )
            )}
          </div>
        </div>

        <div className="cx-hero-object">
          <SecuritySquare />
        </div>

        <a href="#capabilities" className="cx-hero-scroll" style={{ opacity: 0 }}>
          <span className="cx-mono">SCROLL</span>
          <span className="cx-hero-scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
