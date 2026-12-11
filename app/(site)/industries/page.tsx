import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/ui";
import { industries } from "@/lib/content";
import { cta } from "@/lib/nav";
import { breadcrumbJsonLd, graph, pageMeta } from "@/lib/seo";
import { serviceBySlug } from "@/lib/services";

export const metadata = pageMeta({
  title: "Industries We Build Software For",
  description:
    "Where our software, AI and automation work applies: SaaS, healthcare, fintech, e-commerce, logistics, real estate, education and professional services.",
  path: "/industries",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Industries", href: "/industries" },
];

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Industries"
        title={
          <>
            Different sectors, <em>familiar problems</em>
          </>
        }
        lead="Disconnected tools, manual hand-offs and software that has not kept pace show up everywhere. This is where we most often apply our work, and what it typically involves."
        actions={
          <Link href={cta.project.href} className="btn btn-primary btn-lg">
            {cta.project.label}
            <Icon name="arrow-right" size={18} />
          </Link>
        }
      />

      <section className="section bg-paper" aria-label="Industries">
        <div className="wrap">
          <nav className="jump" aria-label="Jump to an industry" data-reveal>
            <ul>
              {industries.map((i) => (
                <li key={i.slug}>
                  <a href={`#${i.slug}`}>{i.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="industry-blocks">
            {industries.map((i, k) => (
              <article key={i.slug} id={i.slug} className="industry-block" aria-labelledby={`${i.slug}-title`} data-reveal>
                <header>
                  <span className="industry-block-n">{String(k + 1).padStart(2, "0")}</span>
                  <span className="industry-icon industry-icon-lg">
                    <Icon name={i.icon} size={28} />
                  </span>
                  <h2 className="h2" id={`${i.slug}-title`}>
                    {i.name}
                  </h2>
                  <p className="lead">{i.short}</p>
                </header>
                <div className="industry-cols">
                  <div>
                    <h3 className="mini-label">Where it hurts</h3>
                    <ul className="plain-list">
                      {i.challenges.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mini-label">What we typically build</h3>
                    <ul className="plain-list">
                      {i.builds.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mini-label">Services most involved</h3>
                    <ul className="plain-list plain-list-links">
                      {i.services.map((slug) => {
                        const s = serviceBySlug(slug);
                        return s ? (
                          <li key={slug}>
                            <Link href={`/services/${slug}`}>
                              {s.name}
                              <Icon name="arrow-right" size={16} />
                            </Link>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="regulated-title">
        <div className="wrap split">
          <div className="split-sticky">
            <p className="eyebrow">A note on regulated work</p>
            <h2 className="h2" id="regulated-title">
              Sensitive data <em>deserves a plan</em>
            </h2>
          </div>
          <div className="prose" data-reveal>
            <p>
              Healthcare, finance and education involve personal and regulated data. We do not claim certifications we have not been
              awarded, and we will not tell you a design is compliant on the strength of a sales conversation.
            </p>
            <p>
              What we do is raise data handling, access control, audit trails and hosting location at the start of the project, build
              them into the design, and work with your own compliance or legal advisers on the requirements that apply to you.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Your sector"
        title={
          <>
            Tell us about <em>your business.</em>
          </>
        }
        text="If your industry is not listed, that is fine. The questions we ask are about your work, not your category."
      />
    </>
  );
}
