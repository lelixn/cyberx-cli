"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MODULES } from "@/lib/modules";

gsap.registerPlugin(ScrollTrigger);

export default function ModulesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(7);

  const focusModule = (index: number) => {
    setActive(index);
    window.dispatchEvent(new CustomEvent("cx-module-focus", { detail: { index } }));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cx-mod-copy > *",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
        }
      );
      gsap.fromTo(
        ".cx-mod-node",
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.04,
          ease: "power2.out",
          scrollTrigger: { trigger: ".cx-mod-network", start: "top 82%", once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const current = MODULES[active];

  return (
    <section
      id="modules"
      ref={sectionRef}
      className="cx-scene cx-scene-modules"
      aria-label="Module architecture"
    >
      <div className="cx-container">
        <div className="cx-mod-layout">
          <div className="cx-mod-copy">
            <span className="cx-label">
              <span className="cx-label-accent">03</span> Module architecture
            </span>
            <h2 className="cx-display">Nine modules. One report engine.</h2>
            <p className="cx-section-subheading">
              Hover or select a node to inspect a module. Commands match the
              CyberX CLI — no invented capabilities.
            </p>

            <article className="cx-mod-detail" aria-live="polite">
              <div className="cx-mod-detail-top">
                <h3>{current.name}</h3>
                <code>{current.cmd}</code>
              </div>
              <p>{current.desc}</p>
              <div className="cx-mod-tags">
                {current.tags.map((tag) => (
                  <span key={tag} className="cx-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </div>

          <div className="cx-mod-network" role="list">
            <div className="cx-mod-hub" aria-hidden="true">
              <span>CX</span>
              CORE
            </div>
            {MODULES.map((mod, index) => {
              const angle = (index / MODULES.length) * Math.PI * 2 - Math.PI / 2;
              const radius = 42;
              const x = 50 + Math.cos(angle) * radius;
              const y = 50 + Math.sin(angle) * radius;
              const isActive = active === index;
              return (
                <button
                  key={mod.key}
                  type="button"
                  role="listitem"
                  className={`cx-mod-node${isActive ? " is-active" : ""}`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  onMouseEnter={() => focusModule(index)}
                  onFocus={() => focusModule(index)}
                  onClick={() => focusModule(index)}
                  aria-pressed={isActive}
                >
                  <span className="cx-mono">{String(index + 1).padStart(2, "0")}</span>
                  {mod.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
