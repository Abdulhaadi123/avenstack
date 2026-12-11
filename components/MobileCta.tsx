"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { cta } from "@/lib/nav";

/**
 * On phones, a persistent button to start a conversation, shown once the opening screen has been scrolled past. It is
 * never shown on the contact page, where the form is the action. On wider screens it does not exist at all.
 */
export function MobileCta() {
  const pathname = usePathname() ?? "/";
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    const phone = window.matchMedia("(max-width: 47.99rem)");
    let raf = 0;
    const paint = () => {
      raf = 0;
      const on = phone.matches && window.scrollY > window.innerHeight * 0.85;
      node.classList.toggle("is-on", on);
      node.toggleAttribute("inert", !on);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    phone.addEventListener("change", paint);
    return () => {
      window.removeEventListener("scroll", onScroll);
      phone.removeEventListener("change", paint);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  if (pathname.startsWith("/contact")) return null;
  return (
    <div className="mobile-cta" ref={el} inert>
      <Link className="btn btn-primary btn-block" href={cta.project.href}>
        {cta.project.label}
      </Link>
    </div>
  );
}
