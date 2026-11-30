"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GitFork, Star, Code2, Heart } from "lucide-react";
import { GITHUB_URL } from "@/lib/journey";

// PLACEHOLDER: Replace with the actual Product Hunt post URL and numeric post ID when available.
// 1. Go to https://www.producthunt.com and submit your product.
// 2. After submission, copy the post slug and numeric post ID from the URL.
// 3. Update the two constants below — no other code changes needed.
const PH_POST_URL = "https://www.producthunt.com/posts/cyberx-cli";
const PH_POST_ID = "YOUR_POST_ID"; // e.g. "987654"

gsap.registerPlugin(ScrollTrigger);

// Product Hunt badge href is constructed at runtime (client component) so no prerender issues.
const PH_BADGE_HREF = `${PH_POST_URL}?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-featured`;
const PH_BADGE_SRC = `https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=${PH_POST_ID}&theme=dark`;

export default function OpenSourceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cx-oss-content",
        { opacity: 0, y: 32 },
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
      id="opensource"
      ref={sectionRef}
      className="cx-scene cx-scene-oss"
      aria-label="Open Source"
    >
      <div className="cx-container">
        <div
          className="cx-oss-content"
          style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}
        >
          <span className="cx-label">
            <span className="cx-label-accent">07</span> Open Source
          </span>
            <h2
            className="cx-display"
            style={{ marginTop: "16px", marginBottom: "16px", maxWidth: "none" }}
          >
            Built openly. Built together.
          </h2>
          <p
            className="cx-section-subheading"
            style={{ maxWidth: "none", textAlign: "center" }}
          >
            CyberX is free, open-source software released under the MIT License.
            Contributions, bug reports and feedback are welcome.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              marginTop: "32px",
              flexWrap: "wrap",
            }}
          >
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cx-button cx-button-secondary"
              style={{ gap: "8px" }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              View on GitHub
            </a>
            <Link
              href="/docs/contributing"
              className="cx-button cx-button-ghost"
            >
              <Code2 size={15} aria-hidden="true" />
              Contribute
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "24px",
              marginTop: "40px",
              flexWrap: "wrap",
            }}
          >
            {[
              { icon: Star, label: "Star the repo" },
              { icon: GitFork, label: "Fork & contribute" },
              { icon: Heart, label: "MIT Licensed" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "13px",
                  color: "var(--cx-text-secondary)",
                }}
              >
                <Icon size={15} style={{ color: "var(--cx-lime)" }} aria-hidden="true" />
                {label}
              </div>
            ))}
          </div>

          {/* ── Product Hunt badge ── */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "40px",
            }}
          >
            <a
              href={PH_BADGE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Find CyberX CLI on Product Hunt"
              style={{
                display: "inline-block",
                borderRadius: "8px",
                overflow: "hidden",
                /* Subtle lime outline so the badge sits inside the CyberX palette */
                outline: "1px solid rgba(198, 255, 69, 0.18)",
                transition: "outline-color 0.2s ease",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.outlineColor =
                  "rgba(198, 255, 69, 0.55)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.outlineColor =
                  "rgba(198, 255, 69, 0.18)")
              }
            >
              {/* Official Product Hunt embed badge — dark theme */}
              {/* Replace PH_POST_URL and PH_POST_ID constants (top of file) once the product is live */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PH_BADGE_SRC}
                alt="CyberX CLI - Open source cybersecurity toolkit | Product Hunt"
                width={250}
                height={54}
                style={{ display: "block" }}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
