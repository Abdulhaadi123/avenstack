import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "./Icon";

/** Index of an item inside a staggered group, for CSS (`style={d(2)}`). */
export const d = (i: number) => ({ "--i": i }) as CSSProperties;

/** A section's opening: a small label (optionally numbered), the headline and a line of context. */
export function SectionHead({
  eyebrow,
  n,
  title,
  lead,
  center,
  id,
  as: Heading = "h2",
}: {
  eyebrow: string;
  n?: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  id?: string;
  as?: "h1" | "h2";
}) {
  return (
    <header className={`sec-head${center ? " is-center" : ""}`} data-reveal>
      <p className="eyebrow">
        {n ? <span className="eyebrow-n">{n}</span> : null}
        {eyebrow}
      </p>
      <Heading className="h2" id={id}>
        {title}
      </Heading>
      {lead ? <p className="lead">{lead}</p> : null}
    </header>
  );
}

export interface Crumb {
  name: string;
  href: string;
}

/** Breadcrumb trail; the last item is the current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.href}>
              {last ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <>
                  <Link href={c.href}>{c.name}</Link>
                  <Icon name="chevron-down" size={14} className="crumb-sep" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** The top of every inner page: white, with the breadcrumb trail, the page's one H1, a lead and the page's actions. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  actions,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="page-hero bg-white" aria-labelledby="page-title">
      <div className="wrap page-hero-grid">
        <div className="page-hero-copy">
          {crumbs ? <Breadcrumbs items={crumbs} /> : null}
          <p className="eyebrow rise" style={d(0)}>
            {eyebrow}
          </p>
          <h1 className="h1 rise" style={d(1)} id="page-title">
            {title}
          </h1>
          {lead ? (
            <p className="lead rise" style={d(2)}>
              {lead}
            </p>
          ) : null}
          {actions ? (
            <div className="btn-row rise" style={d(3)}>
              {actions}
            </div>
          ) : null}
        </div>
        {aside ? (
          <div className="page-hero-aside rise" style={d(2)}>
            {aside}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** A checked list. */
export function Checklist({ items }: { items: readonly string[] }) {
  return (
    <ul className="checklist">
      {items.map((t) => (
        <li key={t}>
          <Icon name="check" size={18} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Questions and answers as native disclosures: keyboard accessible, with no script. */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            <span>{f.q}</span>
            <span className="faq-icon" aria-hidden="true">
              <Icon name="plus" size={20} />
            </span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Small tags, e.g. technologies. */
export function Chips({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul className="chips" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export function LinkArrow({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="link-arrow">
      {children}
      <Icon name="arrow-right" size={16} />
    </Link>
  );
}
