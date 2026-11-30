"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface SecuritySquareProps {
  className?: string;
}

export default function SecuritySquare({ className = "" }: SecuritySquareProps) {
  const squareRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Entrance animation
    gsap.fromTo(
      card,
      {
        opacity: 0,
        scale: 0.85,
        rotateY: -25,
        rotateX: 18,
        y: 20,
      },
      {
        opacity: 1,
        scale: 1,
        rotateY: -8,
        rotateX: 6,
        y: 0,
        duration: 0.8,
        delay: 0.4,
        ease: "power3.out",
      }
    );

    // Subtle idle floating animation
    const floatAnim = gsap.to(card, {
      y: -6,
      rotateY: -5,
      rotateX: 4,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // 3D tilt tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(card, {
        rotateY: (x / (rect.width / 2)) * 14 - 6,
        rotateX: -(y / (rect.height / 2)) * 14 + 4,
        duration: 0.35,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateY: -8,
        rotateX: 6,
        duration: 0.6,
        ease: "power2.out",
      });
    };

    const targetEl = squareRef.current;
    if (targetEl) {
      targetEl.addEventListener("mousemove", handleMouseMove);
      targetEl.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      floatAnim.kill();
      if (targetEl) {
        targetEl.removeEventListener("mousemove", handleMouseMove);
        targetEl.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return (
    <div
      ref={squareRef}
      className={`cx-security-square-wrapper ${className}`}
      style={{
        perspective: "1000px",
        display: "inline-block",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        ref={cardRef}
        className="cx-security-square"
        style={{
          width: "210px",
          height: "210px",
          position: "relative",
          background:
            "radial-gradient(circle at 30% 30%, rgba(26, 32, 22, 0.95), rgba(11, 14, 9, 0.98))",
          border: "1px solid rgba(198, 255, 69, 0.38)",
          borderRadius: "14px",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transformStyle: "preserve-3d",
          boxShadow: isHovered
            ? "0 18px 45px rgba(0, 0, 0, 0.75), 0 0 28px rgba(198, 255, 69, 0.22), inset 0 0 16px rgba(198, 255, 69, 0.08)"
            : "0 14px 38px rgba(0, 0, 0, 0.65), 0 0 16px rgba(198, 255, 69, 0.12), inset 0 0 10px rgba(198, 255, 69, 0.04)",
          transition: "box-shadow 0.3s ease, border-color 0.3s ease",
          borderColor: isHovered
            ? "rgba(198, 255, 69, 0.6)"
            : "rgba(198, 255, 69, 0.38)",
          overflow: "hidden",
          userSelect: "none",
        }}
      >
        {/* Fine background grid texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(198, 255, 69, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(198, 255, 69, 0.04) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* Animated Scan Line Beam */}
        <div
          className="cx-scan-line"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            height: "2px",
            background:
              "linear-gradient(90deg, transparent, rgba(198, 255, 69, 0.8), transparent)",
            boxShadow: "0 0 8px rgba(198, 255, 69, 0.6)",
            animation: "scanBeam 3.6s ease-in-out infinite",
            zIndex: 3,
            pointerEvents: "none",
          }}
        />

        {/* Corner Technical Markings */}
        <div
          style={{
            position: "absolute",
            top: "6px",
            left: "6px",
            width: "6px",
            height: "6px",
            borderTop: "1.5px solid var(--cx-lime)",
            borderLeft: "1.5px solid var(--cx-lime)",
            zIndex: 4,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "6px",
            right: "6px",
            width: "6px",
            height: "6px",
            borderTop: "1.5px solid var(--cx-lime)",
            borderRight: "1.5px solid var(--cx-lime)",
            zIndex: 4,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "6px",
            left: "6px",
            width: "6px",
            height: "6px",
            borderBottom: "1.5px solid var(--cx-lime)",
            borderLeft: "1.5px solid var(--cx-lime)",
            zIndex: 4,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "6px",
            right: "6px",
            width: "6px",
            height: "6px",
            borderBottom: "1.5px solid var(--cx-lime)",
            borderRight: "1.5px solid var(--cx-lime)",
            zIndex: 4,
          }}
        />

        {/* Top Header Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            zIndex: 4,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: "var(--cx-lime)",
                boxShadow: "0 0 6px var(--cx-lime)",
                animation: "pulse-dot 1.8s infinite",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "9px",
                fontWeight: 600,
                letterSpacing: "0.12em",
                color: "var(--cx-lime)",
              }}
            >
              CX // PROTOCOL 01
            </span>
          </div>

          {/* Small Scan Radar Indicator */}
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "50%",
              border: "1px solid rgba(198, 255, 69, 0.4)",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "1px",
                borderRadius: "50%",
                borderTop: "1.5px solid var(--cx-lime)",
                animation: "radarSpin 1.6s linear infinite",
              }}
            />
            <span
              style={{
                width: "3px",
                height: "3px",
                borderRadius: "50%",
                background: "var(--cx-lime)",
              }}
            />
          </div>
        </div>

        {/* Center Typography: SECURITY ANALYSIS */}
        <div
          style={{
            position: "relative",
            zIndex: 4,
            marginBlock: "auto",
            transform: "translateZ(18px)",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "9px",
              letterSpacing: "0.14em",
              color: "var(--cx-text-muted)",
              marginBottom: "3px",
              textTransform: "uppercase",
            }}
          >
            SYSTEM IDENT
          </div>
          <div
            style={{
              fontSize: "23px",
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
              color: "#f5f5f0",
              fontFamily: "var(--font-geist), sans-serif",
            }}
          >
            SECURITY
          </div>
          <div
            style={{
              fontSize: "23px",
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
              color: "var(--cx-lime)",
              textShadow: "0 0 16px rgba(198, 255, 69, 0.45)",
              marginTop: "3px",
              fontFamily: "var(--font-geist), sans-serif",
            }}
          >
            ANALYSIS
          </div>
        </div>

        {/* Bottom Technical Metadata Row */}
        <div
          style={{
            position: "relative",
            zIndex: 4,
            borderTop: "1px solid rgba(211, 221, 192, 0.12)",
            paddingTop: "8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "8.5px",
            color: "var(--cx-text-muted)",
            letterSpacing: "0.06em",
          }}
        >
          <span>HASH: 9E107D</span>
          <span style={{ color: "var(--cx-lime)" }}>256-BIT</span>
          <span>LIVE</span>
        </div>
      </div>

      <style>{`
        @keyframes scanBeam {
          0% { top: 0%; opacity: 0; }
          15% { opacity: 0.8; }
          85% { opacity: 0.8; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes radarSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
