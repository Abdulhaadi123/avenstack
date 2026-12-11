import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Chips, PageHero, SectionHead } from "@/components/ui";
import { cta } from "@/lib/nav";
import { breadcrumbJsonLd, graph, pageMeta } from "@/lib/seo";
import { layers, servicesInLayer } from "@/lib/services";

export const metadata = pageMeta({
  title: "Software, AI and Product Engineering Services",
  description:
    "Nine engineering services: custom software, AI development, SaaS, web and mobile applications, APIs, process automation, cloud and DevOps, and UI/UX design.",
  path: "/services",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
];

/** The services in the order they are shown (layer by layer), for the running number on each row. */
const order = layers.flatMap((l) => servicesInLayer(l.key)).map((s) => s.slug);

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Services"
        title={
          <>
            Nine services, <em>one engineering team</em>
          </>
        }
        lead="Every product has layers: what people see, the intelligence inside it, the services that run it and the platform beneath. We work across all four, so the pieces fit together."
        actions={
          <>
            <Link href={cta.project.href} className="btn btn-primary btn-lg">
              {cta.project.label}
              <Icon name="arrow-right" size={18} />
            </Link>
            <Link href={cta.consultation.href} className="btn btn-secondary btn-lg">
              {cta.consultation.label}
            </Link>
          </>
        }
      />

      {layers.map((layer, li) => (
        <section key={layer.key} id={`layer-${layer.key}`} className={`section ${li % 2 === 0 ? "bg-paper" : "bg-white"}`} aria-labelledby={`${layer.key}-title`}>
          <div className="wrap">
            <SectionHead n={String(li + 1).padStart(2, "0")} eyebrow={`${layer.name} layer`} id={`${layer.key}-title`} title={layer.name} lead={layer.text} />
            <ul className="service-rows" data-stagger>
              {servicesInLayer(layer.key).map((s) => {
                const n = order.indexOf(s.slug) + 1;
                return (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="service-row">
                      <span className="service-row-n">{String(n).padStart(2, "0")}</span>
                      <span className="service-row-main">
                        <span className="service-row-title">
                          <span className="service-row-icon">
                            <Icon name={s.icon} size={22} />
                          </span>
                          <b>{s.name}</b>
                        </span>
                        <span className="service-row-short">{s.short}</span>
                      </span>
                      <span className="service-row-detail">
                        <span className="mini-label">The problem it answers</span>
                        <span>{s.pitch.problem}</span>
                      </span>
                      <span className="service-row-go" aria-hidden="true">
                        <Icon name="arrow-right" size={22} />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      <section className="section bg-paper" aria-labelledby="unsure-title">
        <div className="wrap split">
          <SectionHead
            eyebrow="Not sure where to start?"
            id="unsure-title"
            title={
              <>
                Describe the problem. <em>We will help shape the answer.</em>
              </>
            }
            lead="Many projects begin with a business problem rather than a technology. A short conversation is usually enough to tell whether it needs custom software, an AI feature, an integration or something simpler."
          />
          <div data-reveal>
            <p className="mini-label">Services most often combined</p>
            <Chips
              label="Common combinations"
              items={["Custom software + Cloud and DevOps", "SaaS + Web applications", "AI + Backend and API engineering", "Automation + AI", "Mobile + Backend and API engineering", "UX design + Web applications"]}
            />
            <div className="btn-row">
              <Link href={cta.consultation.href} className="btn btn-primary">
                {cta.consultation.label}
              </Link>
              <Link href="/process" className="btn btn-secondary">
                See how we work
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
