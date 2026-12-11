import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyCard } from "@/components/CaseStudies";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Checklist, Chips, Faq, PageHero, SectionHead } from "@/components/ui";
import { cta } from "@/lib/nav";
import { breadcrumbJsonLd, faqJsonLd, graph, pageMeta, serviceJsonLd } from "@/lib/seo";
import { MobileApps } from "@/components/MobileApps";
import { layers, serviceBySlug, services } from "@/lib/services";
import { caseStudies, workForService } from "@/lib/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.metaDescription, path: `/services/${s.slug}`, sharedImage: false });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();

  const path = `/services/${s.slug}`;
  const layer = layers.find((l) => l.key === s.layer)!;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: s.name, href: path },
  ];
  const related = services
    .filter((x) => x.slug !== s.slug && (x.layer === s.layer || caseStudies.some((c) => c.services.includes(x.slug) && c.services.includes(s.slug))))
    .slice(0, 3);
  const work = workForService(s.slug);
  const showApps = s.slug === "mobile-applications";
  const consult = `/contact?service=${s.slug}&intent=consultation`;

  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd(crumbs), serviceJsonLd({ name: s.name, description: s.metaDescription, path }), faqJsonLd(s.faqs))} />

      <PageHero
        crumbs={crumbs}
        eyebrow={`Service · ${layer.name} layer`}
        title={s.name}
        lead={s.summary}
        actions={
          <>
            <Link href={consult} className="btn btn-primary btn-lg">
              {cta.consultation.label}
              <Icon name="arrow-right" size={18} />
            </Link>
            <Link href={cta.project.href} className="btn btn-secondary btn-lg">
              {cta.project.label}
            </Link>
          </>
        }
        aside={
          <div className="hero-card">
            <span className="hero-card-icon">
              <Icon name={s.icon} size={34} />
            </span>
            <p className="mini-label">{layer.name} layer</p>
            <p className="hero-card-text">{layer.text}</p>
            {related.length ? (
              <>
                <p className="mini-label">Often combined with</p>
                <ul className="hero-card-links">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/services/${r.slug}`}>
                        {r.name}
                        <Icon name="arrow-right" size={16} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        }
      />

      {/* the business challenge */}
      <section className="section bg-paper" aria-labelledby="challenge-title">
        <div className="wrap">
          <SectionHead
            n="01"
            eyebrow="The business challenge"
            id="challenge-title"
            title={
              <>
                Where this usually <em>hurts</em>
              </>
            }
            lead="The problems that bring businesses to this kind of work."
          />
          <ol className="problems" data-stagger>
            {s.problems.map((p, i) => (
              <li key={p.title}>
                <span className="problem-n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* our approach */}
      <section className="section bg-white" aria-labelledby="approach-title">
        <div className="wrap">
          <SectionHead
            n="02"
            eyebrow="Our approach"
            id="approach-title"
            title={
              <>
                How we <em>go about it</em>
              </>
            }
            lead="Four commitments that shape the work."
          />
          <ul className="approach-grid" data-stagger>
            {s.approach.map((a, i) => (
              <li key={a.title}>
                <span className="approach-n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* what we build + capabilities */}
      <section className="section bg-paper" aria-labelledby="build-title">
        <div className="wrap">
          <SectionHead
            n="03"
            eyebrow="What we build"
            id="build-title"
            title={
              <>
                What you can <em>expect us to build</em>
              </>
            }
          />
          <div className="two-col">
            <div data-reveal>
              <h3 className="mini-label">Typical builds</h3>
              <Checklist items={s.builds} />
            </div>
            <div data-reveal>
              <h3 className="mini-label">Key capabilities</h3>
              <dl className="capabilities">
                {s.capabilities.map((c) => (
                  <div key={c.title}>
                    <dt>{c.title}</dt>
                    <dd>{c.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* practical use cases */}
      <section className="section bg-white" aria-labelledby="usecases-title">
        <div className="wrap">
          <SectionHead
            n="04"
            eyebrow="Practical use cases"
            id="usecases-title"
            title={
              <>
                What this looks like <em>in practice</em>
              </>
            }
          />
          <ul className="usecases" data-stagger>
            {s.useCases.map((u) => (
              <li key={u.title}>
                <h3 className="h3">{u.title}</h3>
                <p>{u.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* deliverables and technology */}
      <section className="section bg-paper" aria-labelledby="deliver-title">
        <div className="wrap two-col">
          <div data-reveal>
            <p className="eyebrow">
              <span className="eyebrow-n">05</span>Deliverables
            </p>
            <h2 className="h2" id="deliver-title">
              What you <em>receive</em>
            </h2>
            <Checklist items={s.deliverables} />
          </div>
          <div data-reveal>
            <p className="eyebrow">Technologies</p>
            <h2 className="h2">
              What we <em>typically use</em>
            </h2>
            <p className="lead">Chosen for the job. We will recommend something different if your situation calls for it.</p>
            <Chips items={s.tech} label={`${s.name} technologies`} />
          </div>
        </div>
      </section>

      {/* development process */}
      <section className="section bg-white" aria-labelledby="steps-title">
        <div className="wrap">
          <SectionHead
            n="06"
            eyebrow="Development process"
            id="steps-title"
            title={
              <>
                From first conversation <em>to handover</em>
              </>
            }
            lead="The steps for this kind of project. See the whole delivery process on the Process page."
          />
          <ol className="steps steps-5" data-stagger>
            {s.steps.map((st, i) => (
              <li key={st.title}>
                <span className="steps-n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h4">{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* relevant projects */}
      {work.length || showApps ? (
        <section className={`section bg-paper${showApps && !work.length ? " section-flush-bottom" : ""}`} aria-labelledby="work-title">
          <div className="wrap">
            <SectionHead
              n="07"
              eyebrow="Related work"
              id="work-title"
              title={
                <>
                  See it <em>in production</em>
                </>
              }
              lead={showApps ? "Mobile apps with a public store listing, and the projects that draw on this service." : "Projects that draw on this service."}
            />
            {work.length ? (
              <ul className="work-grid" data-stagger>
                {work.map((c) => (
                  <CaseStudyCard key={c.id} c={c} />
                ))}
              </ul>
            ) : null}
          </div>
          {showApps ? <MobileApps /> : null}
        </section>
      ) : null}

      <section className="section bg-white" aria-labelledby="faq-title">
        <div className="wrap split">
          <SectionHead
            eyebrow="Questions"
            id="faq-title"
            title={
              <>
                Common <em>questions</em>
              </>
            }
            lead={`About ${s.name.toLowerCase()}.`}
          />
          <div data-reveal>
            <Faq items={s.faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={s.name}
        title={
          <>
            Let&rsquo;s talk about <em>your project.</em>
          </>
        }
        text="Describe what you are trying to achieve. We will reply by email with questions, or suggest a call."
        primary={{ label: cta.consultation.label, href: consult }}
        secondary={cta.discovery}
      />
    </>
  );
}
