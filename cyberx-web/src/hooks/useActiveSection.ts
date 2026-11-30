"use client";

import { useEffect, useState } from "react";
import { JOURNEY, type JourneyId } from "@/lib/journey";

export function useActiveSection(defaultId: JourneyId = "hero") {
  const [active, setActive] = useState<JourneyId>(defaultId);

  useEffect(() => {
    const ids = JOURNEY.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const top = visible[0]?.target.id as JourneyId | undefined;
        if (top) setActive(top);
      },
      {
        rootMargin: "-28% 0px -48% 0px",
        threshold: [0.12, 0.25, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return active;
}
