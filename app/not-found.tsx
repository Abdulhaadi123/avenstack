import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SiteChrome } from "@/components/SiteChrome";
import { cta } from "@/lib/nav";
import { services } from "@/lib/services";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

/** The 404 page: it keeps the site's header and footer, and offers the ways forward. */
export default function NotFound() {
  return (
    <SiteChrome>
      <section className="page-hero bg-white notfound" aria-labelledby="page-title">
        <div className="wrap">
          <p className="eyebrow">Error 404</p>
          <h1 className="h1" id="page-title">
            That page <em>is not here.</em>
          </h1>
          <p className="lead">The address may have changed, or there may be a typo. These are the places most people are looking for.</p>
          <div className="btn-row">
            <Link href="/" className="btn btn-primary btn-lg">
              Go to the home page
              <Icon name="arrow-right" size={18} />
            </Link>
            <Link href={cta.project.href} className="btn btn-secondary btn-lg">
              {cta.project.label}
            </Link>
          </div>
        </div>
      </section>
      <section className="section bg-paper" aria-label="Popular pages">
        <div className="wrap">
          <ul className="notfound-links">
            {[
              { href: "/services", label: "Services" },
              { href: "/work", label: "Work" },
              { href: "/industries", label: "Industries" },
              { href: "/process", label: "Process" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  {l.label}
                  <Icon name="arrow-right" size={16} />
                </Link>
              </li>
            ))}
          </ul>
          <p className="notfound-count">Looking for a specific service? We offer {services.length}, listed on the <Link href="/services">services page</Link>.</p>
        </div>
      </section>
    </SiteChrome>
  );
}
