"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { cta, primaryNav } from "@/lib/nav";
import { layers, servicesInLayer } from "@/lib/services";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/**
 * The site header: a bar that is transparent over the opening screen, turns to dark glass once the page moves, slips
 * away while you read downward and returns the moment you scroll up. A hairline under it fills as you scroll.
 *
 * "Services" is a split control: the link goes to the services page; the small arrow beside it opens a menu of the nine
 * services (hover, click and keyboard all work; Escape closes it and returns focus).
 */
export function Header() {
  const pathname = usePathname() ?? "/";
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  // The menu is open for one path only, so it closes by itself when the page changes (no effect needed).
  const [openAt, setOpenAt] = useState<string | null>(null);
  const menuOpen = openAt === pathname;
  const menuOpenRef = useRef(menuOpen);
  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  const setMenu = useCallback(
    (open: boolean) => {
      window.clearTimeout(closeTimer.current);
      setOpenAt(open ? pathname : null);
    },
    [pathname],
  );
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenAt(null), 160);
  };
  const cancelClose = () => window.clearTimeout(closeTimer.current);

  // scroll state: solid bar, hide on the way down, show on the way up, progress line
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let lastY = window.scrollY;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const y = window.scrollY;
      const dy = y - lastY;
      el.classList.toggle("is-scrolled", y > 8);
      const busy = menuOpenRef.current || el.contains(document.activeElement) || document.documentElement.classList.contains("nav-locked");
      if (y < 320 || dy < -4 || busy) el.classList.remove("is-hidden");
      else if (dy > 6) el.classList.add("is-hidden");
      if (Math.abs(dy) > 4) lastY = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty("--progress", max > 0 ? Math.min(1, y / max).toFixed(4) : "0");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Escape closes the menu and returns focus to its button; a click or focus outside closes it too
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenAt(null);
        toggle.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (bar.current && !bar.current.contains(e.target as Node)) setOpenAt(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  const current = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className="site-header"
      ref={bar}
      onMouseLeave={scheduleClose}
      onMouseEnter={cancelClose}
      onBlur={(e) => {
        if (menuOpen && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenAt(null);
      }}
    >
      <div className="header-bar wrap">
        <Link href="/" className="brand" aria-label="AvenstackTech, home">
          <Logo />
        </Link>

        <nav className="nav" aria-label="Primary">
          {primaryNav.map((item) =>
            item.href === "/services" ? (
              <div className="nav-item nav-split" key={item.href} onMouseEnter={() => setMenu(true)}>
                <Link href={item.href} aria-current={current(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
                <button
                  ref={toggle}
                  type="button"
                  className="nav-toggle"
                  aria-expanded={menuOpen}
                  aria-controls="services-menu"
                  aria-label={menuOpen ? "Close services menu" : "Open services menu"}
                  onClick={() => setMenu(!menuOpen)}
                >
                  <Icon name="chevron-down" size={16} />
                </button>
              </div>
            ) : (
              <div className="nav-item" key={item.href} onMouseEnter={() => setOpenAt(null)}>
                <Link href={item.href} aria-current={current(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </div>
            ),
          )}
        </nav>

        <div className="header-actions">
          <Link href={cta.project.href} className="btn btn-primary btn-sm header-cta">
            {cta.project.short}
          </Link>
          <MobileMenu />
        </div>
      </div>

      <div id="services-menu" className="mega" hidden={!menuOpen} onMouseEnter={cancelClose}>
        <div className="wrap mega-grid">
          <div className="mega-intro">
            <p className="eyebrow">What we build</p>
            <p className="mega-lede">Nine services, organised by the layer of the product they work on.</p>
            <Link href="/services" className="link-arrow" onClick={() => setOpenAt(null)}>
              All services <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          <div className="mega-cols">
            {layers.map((layer) => (
              <div key={layer.key} className="mega-col">
                <p className="mega-layer">{layer.name}</p>
                <ul>
                  {servicesInLayer(layer.key).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} onClick={() => setOpenAt(null)}>
                        <span className="mega-icon">
                          <Icon name={s.icon} size={20} />
                        </span>
                        <span>
                          <b>{s.name}</b>
                          <small>{s.short}</small>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="header-progress" aria-hidden="true" />
    </header>
  );
}
