"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function BackgroundEffects() {
  const rootRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const glow = glowRef.current;

    if (!root || !glow) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Primary ambient orb drift
      gsap.to(".cx-ambient-orb-primary", {
        x: 60,
        y: -40,
        scale: 1.1,
        duration: 11,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Secondary ambient orb drift
      gsap.to(".cx-ambient-orb-secondary", {
        x: -50,
        y: 35,
        scale: 0.88,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2,
      });

      // Grid subtle scroll
      gsap.to(".cx-grid-layer", {
        backgroundPosition: "60px 60px",
        duration: 40,
        repeat: -1,
        ease: "none",
      });
    }, root);

    // Cursor reactive glow — smooth follow
    const moveX = gsap.quickTo(glow, "x", {
      duration: 0.8,
      ease: "power2.out",
    });
    const moveY = gsap.quickTo(glow, "y", {
      duration: 0.8,
      ease: "power2.out",
    });

    const handleMouseMove = (e: MouseEvent) => {
      moveX(e.clientX);
      moveY(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="cx-background" aria-hidden="true">
      {/* Solid dark base */}
      <div className="cx-background-base" />

      {/* Animated technical grid */}
      <div className="cx-grid-layer" />

      {/* Primary ambient lime orb */}
      <div className="cx-ambient-orb cx-ambient-orb-primary" />

      {/* Secondary ambient yellow orb */}
      <div className="cx-ambient-orb cx-ambient-orb-secondary" />

      {/* Cursor-responsive light */}
      <div ref={glowRef} className="cx-cursor-glow" />

      {/* Grain overlay */}
      <div className="cx-noise-layer" />
    </div>
  );
}
