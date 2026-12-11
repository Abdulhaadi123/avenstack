"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";

/**
 * A row of cards that scrolls sideways with scroll-snap. Native scrolling does the work (touch, trackpad, keyboard); the two
 * buttons move by about one screenful, and a thin bar shows how far along you are. It does not move by itself. The buttons
 * and bar are updated directly on the elements (no re-render on every scroll event).
 */
export function Carousel({ label, children, narrow = false }: { label: string; children: ReactNode; narrow?: boolean }) {
  const track = useRef<HTMLUListElement>(null);
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const at = el.scrollLeft;
      if (prev.current) prev.current.disabled = at <= 4;
      if (next.current) next.current.disabled = max <= 4 || at >= max - 4;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? (0.12 + 0.88 * (at / max)).toFixed(3) : 1})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    raf = requestAnimationFrame(paint);
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("li");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    const by = Math.max(1, Math.floor(el.clientWidth / step)) * step;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * by, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className="carousel">
      <ul className={`carousel-track${narrow ? " is-narrow" : ""}`} ref={track} tabIndex={0} aria-label={label}>
        {children}
      </ul>
      <div className="wrap carousel-nav">
        <span className="carousel-bar" aria-hidden="true">
          <i ref={bar} />
        </span>
        <div className="carousel-buttons">
          <button type="button" ref={prev} className="round-btn" aria-label="Scroll to earlier items" onClick={() => go(-1)}>
            <Icon name="arrow-left" size={20} />
          </button>
          <button type="button" ref={next} className="round-btn" aria-label="Scroll to more items" onClick={() => go(1)}>
            <Icon name="arrow-right" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
