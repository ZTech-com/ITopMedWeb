"use client";

import { useEffect } from "react";

/**
 * Blocks marked data-show play their entrance once, when they come into the window.
 * Only blocks that are still below the window are hidden first, so nothing flickers
 * and the page stays complete if this never runs.
 */
export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.show = "in";
          seen.unobserve(e.target);
        }
      },
      // Everything above the window counts as seen, so a fast scroll cannot leave a block hidden.
      { rootMargin: "100000px 0px -14% 0px" },
    );
    for (const el of document.querySelectorAll<HTMLElement>("[data-show]")) {
      if (el.getBoundingClientRect().top < innerHeight) continue;
      el.dataset.show = "wait";
      seen.observe(el);
    }
    return () => seen.disconnect();
  }, []);
  return null;
}

