"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, phoneHref } from "@/lib/company";
import { cta, primaryNav } from "@/lib/nav";
import { services } from "@/lib/services";
import { Icon } from "./Icon";

const focusable = 'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

/**
 * The small-screen menu: a full-screen sheet with the main links, the services in a disclosure, the main action and the
 * contact details. It locks page scroll while open, traps keyboard focus, closes with Escape or on navigation, and gives
 * focus back to its button.
 */
export function MobileMenu() {
  const pathname = usePathname() ?? "/";
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const button = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("nav-locked");
    const first = sheet.current?.querySelector<HTMLElement>(focusable);
    first?.focus();
    const btn = button.current;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenAt(null);
        return;
      }
      if (e.key !== "Tab" || !sheet.current) return;
      // keep Tab inside the sheet and its button
      const items = [btn, ...Array.from(sheet.current.querySelectorAll<HTMLElement>(focusable))].filter(
        (el): el is HTMLElement => !!el && el.offsetParent !== null,
      );
      if (!items.length) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    // a phone turned sideways or a window widened past the breakpoint: the sheet is no longer needed
    const mq = window.matchMedia("(min-width: 62rem)");
    const onWide = () => mq.matches && setOpenAt(null);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      root.classList.remove("nav-locked");
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
      btn?.focus({ preventScroll: true });
    };
  }, [open]);

  const current = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="mobile-menu">
      <button
        ref={button}
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="mobile-sheet"
        onClick={() => setOpenAt(open ? null : pathname)}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <i />
        <i />
      </button>

      <div id="mobile-sheet" ref={sheet} className="sheet" hidden={!open} role="dialog" aria-modal="true" aria-label="Site menu">
        <nav aria-label="Mobile">
          <ul className="sheet-links">
            <li>
              <details className="sheet-services" open={current("/services")}>
                <summary>
                  <span>Services</span>
                  <Icon name="chevron-down" size={22} />
                </summary>
                <ul>
                  <li>
                    <Link href="/services">All services</Link>
                  </li>
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} aria-current={current(`/services/${s.slug}`) ? "page" : undefined}>
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
            {primaryNav
              .filter((i) => i.href !== "/services")
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={current(item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
        <div className="sheet-foot">
          <Link href={cta.project.href} className="btn btn-primary btn-block">
            {cta.project.label}
          </Link>
          <Link href="/contact?intent=discovery" className="btn btn-secondary btn-block">
            {cta.discovery.label}
          </Link>
          {company.email || company.phone ? (
            <p className="sheet-contact">
              {company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : null}
              {company.phone && phoneHref ? <a href={phoneHref}>{company.phone}</a> : null}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
