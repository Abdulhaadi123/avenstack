"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll reveals. Elements marked data-reveal (or containers marked data-stagger) fade and rise into place the first
 * time they enter the viewport. It is progressive: the CSS hides these elements only when JavaScript is running AND the
 * visitor has not asked for reduced motion, and a fail-safe in the page head shows everything if this never starts.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in), [data-stagger]:not(.is-in)"));

    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-in"));
      root.dataset.revealReady = "true";
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      // a little before the element is fully in view, so it is already moving as it arrives
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    targets.forEach((t) => io.observe(t));
    root.dataset.revealReady = "true";
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
