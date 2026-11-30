"use client";

import { JOURNEY } from "@/lib/journey";
import { useActiveSection } from "@/hooks/useActiveSection";

export default function JourneyIndicator() {
  const active = useActiveSection();

  return (
    <nav className="cx-journey" aria-label="Experience chapters">
      <ol className="cx-journey-list">
        {JOURNEY.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={item.href}
                className={`cx-journey-item${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "true" : undefined}
              >
                <span className="cx-journey-num" aria-hidden="true">
                  {item.num}
                </span>
                <span className="cx-journey-label">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
