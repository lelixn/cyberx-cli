"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CAPABILITIES } from "@/lib/modules";

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cx-cap-intro > *",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
        }
      );
      gsap.fromTo(
        ".cx-cap-item",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: { trigger: ".cx-cap-orbit", start: "top 80%", once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="cx-scene cx-scene-capabilities"
      aria-label="Capabilities"
    >
      <div className="cx-container">
        <div className="cx-cap-layout">
          <div className="cx-cap-intro">
            <span className="cx-label">
              <span className="cx-label-accent">02</span> Capabilities
            </span>
            <h2 className="cx-display">
              A toolkit that stays
              <br />
              in the shell.
            </h2>
            <p className="cx-section-subheading">
              CyberX is built as discrete CLI modules. Each capability maps to a
              command you can run independently or together in a unified scan.
            </p>
          </div>

          <ol className="cx-cap-orbit">
            {CAPABILITIES.map((item, index) => (
              <li key={item.title} className="cx-cap-item">
                <span className="cx-cap-index cx-mono">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
