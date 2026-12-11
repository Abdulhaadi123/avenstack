import Link from "next/link";
import type { ReactNode } from "react";
import { company } from "@/lib/company";
import { cta } from "@/lib/nav";
import { Icon } from "./Icon";

interface Action {
  label: string;
  href: string;
  external?: boolean;
}

/**
 * The conversion band that closes every page. One primary action and one secondary; the copy is written for the page it
 * sits on. External links (a scheduling page) open in a new tab and say so.
 */
export function CtaBand({
  eyebrow = "Start a project",
  title = (
    <>
      Have something to build? <em>Let&rsquo;s talk it through.</em>
    </>
  ),
  text = "Tell us what you are trying to achieve. We will reply by email with questions, or with a proposal to talk.",
  primary = cta.project,
  secondary = cta.discovery,
}: {
  eyebrow?: string;
  title?: ReactNode;
  text?: string;
  primary?: Action;
  secondary?: Action;
}) {
  const button = (a: Action, className: string, arrow = false) =>
    a.external ? (
      <a className={className} href={a.href} target="_blank" rel="noopener noreferrer">
        {a.label}
        <span className="sr-only"> (opens in a new tab)</span>
        {arrow ? <Icon name="arrow-up-right" size={18} /> : null}
      </a>
    ) : (
      <Link className={className} href={a.href}>
        {a.label}
        {arrow ? <Icon name="arrow-right" size={18} /> : null}
      </Link>
    );

  return (
    <section className="cta-band bg-ink" aria-labelledby="cta-heading">
      <div className="wrap cta-grid">
        <div data-reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="h2" id="cta-heading">
            {title}
          </h2>
          <p className="lead">{text}</p>
        </div>
        <div className="cta-actions" data-reveal>
          {button(primary, "btn btn-primary btn-lg", true)}
          {button(secondary, "btn btn-secondary btn-lg")}
          {company.email ? (
            <p className="cta-mail">
              Prefer email? <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
