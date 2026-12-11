import Link from "next/link";
import { company, markets, phoneHref } from "@/lib/company";
import { footerNav } from "@/lib/nav";
import { services } from "@/lib/services";
import { Logo } from "./Logo";

/** The footer: who we are, where to go, how to reach us (only the details that have been configured) and the legal links. */
export function Footer() {
  const social = [
    { label: "LinkedIn", href: company.social.linkedin },
    { label: "GitHub", href: company.social.github },
    { label: "X", href: company.social.x },
  ].filter((s): s is { label: string; href: string } => !!s.href);

  return (
    <footer className="site-footer bg-ink">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand" aria-label="AvenstackTech, home">
            <Logo />
          </Link>
          <p>{company.positioning}</p>
          <p className="footer-markets">Delivering software for organisations in {markets.slice(0, -1).join(", ")} and {markets[markets.length - 1]}.</p>
          {company.email || company.phone || company.location ? (
            <address className="footer-contact">
              {company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : null}
              {company.phone && phoneHref ? <a href={phoneHref}>{company.phone}</a> : null}
              {company.location ? <span>{company.location}</span> : null}
            </address>
          ) : null}
          {social.length ? (
            <ul className="footer-social" aria-label="Social profiles">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <nav aria-label="Services" className="footer-col footer-services">
          <h2 className="footer-h">Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="footer-col">
          <h2 className="footer-h">Company</h2>
          <ul>
            {footerNav.company.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal" className="footer-col">
          <h2 className="footer-h">Legal</h2>
          <ul>
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="wrap footer-base">
        <p>
          © {new Date().getFullYear()} {company.legalName}. All rights reserved.
        </p>
        <p className="footer-note">Software engineering, AI and digital product development.</p>
      </div>
    </footer>
  );
}
