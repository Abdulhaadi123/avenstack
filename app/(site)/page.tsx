import Link from "next/link";
import { Carousel } from "@/components/Carousel";
import { CaseStudyCard } from "@/components/CaseStudies";
import { CtaBand } from "@/components/CtaBand";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ServiceExplorer, type ExplorerItem } from "@/components/ServiceExplorer";
import { Faq, LinkArrow, SectionHead, d } from "@/components/ui";
import { faqs, industries, principles, processStages, techGroups } from "@/lib/content";
import { cta } from "@/lib/nav";
import { defaultDescription, defaultTitle, faqJsonLd, graph, pageMeta } from "@/lib/seo";
import { layers, services } from "@/lib/services";
import { caseStudies } from "@/lib/work";

export const metadata = pageMeta({ title: defaultTitle, description: defaultDescription, path: "/" });

const layerName = Object.fromEntries(layers.map((l) => [l.key, l.name]));

/** The slim version of each service that the interactive explorer needs (the full data stays on the server). */
const explorerItems: ExplorerItem[] = services.map((s) => ({
  slug: s.slug,
  name: s.name,
  icon: s.icon,
  layer: layerName[s.layer],
  short: s.short,
  problem: s.pitch.problem,
  solution: s.pitch.solution,
  deliverables: s.deliverables.slice(0, 4),
  useCase: s.useCases[0],
}));

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph(faqJsonLd(faqs))} />

      {/* ---- hero ---- */}
      <section className="hero bg-white" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow rise" style={d(0)}>
              Software engineering · AI · Digital products
            </p>
            <h1 className="h-display rise" style={d(1)} id="hero-title">
              We engineer intelligent software and digital products that help businesses <em>move forward.</em>
            </h1>
            <p className="lead rise" style={d(2)}>
              AvenstackTech builds custom software, AI systems and SaaS products for startups, growing businesses and established
              companies. We start from the business problem, then build what solves it.
            </p>
            <div className="btn-row rise" style={d(3)}>
              <Link href={cta.project.href} className="btn btn-primary btn-lg">
                {cta.project.label}
                <Icon name="arrow-right" size={18} />
              </Link>
              <Link href={cta.work.href} className="btn btn-secondary btn-lg">
                {cta.work.label}
              </Link>
            </div>
            <ul className="hero-points rise" style={d(4)}>
              <li>
                <Icon name="check" size={18} /> A written plan before we build
              </li>
              <li>
                <Icon name="check" size={18} /> Working software every iteration
              </li>
              <li>
                <Icon name="check" size={18} /> Documented and handed over
              </li>
            </ul>
          </div>
          <div className="hero-visual rise" style={d(2)}>
            <DeviceShowcase
              priority
              label="A laptop, a tablet and a phone on a studio floor. Their screens show real client projects, including Woodward, Cordial Health, Precision Grading and the Ask Mama app."
            />
            <p className="hero-caption">
              <span>Screens from real projects</span>
              <LinkArrow href={cta.work.href}>{cta.work.label}</LinkArrow>
            </p>
          </div>
        </div>
      </section>

      {/* ---- services ---- */}
      <section className="section bg-paper" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <SectionHead
            n="01"
            eyebrow="Services"
            id="services-title"
            title={
              <>
                Nine ways we help a business <em>move forward</em>
              </>
            }
            lead="Choose a service to see the problem it answers, how we approach it and what you receive."
          />
          <div data-reveal>
            <ServiceExplorer items={explorerItems} />
          </div>
          <p className="section-foot" data-reveal>
            <LinkArrow href="/services">See all services and what each includes</LinkArrow>
          </p>
        </div>
      </section>

      {/* ---- why ---- */}
      <section className="section bg-white" id="why" aria-labelledby="why-title">
        <div className="wrap split">
          <div className="split-sticky">
            <SectionHead
              n="02"
              eyebrow="Why AvenstackTech"
              id="why-title"
              title={
                <>
                  An engineering partner that <em>starts with your business</em>
                </>
              }
              lead="Software projects go wrong in predictable ways. These are the principles we run every engagement on to avoid them."
            />
            <Link href="/about" className="btn btn-secondary" data-reveal>
              About AvenstackTech
            </Link>
          </div>
          <ol className="principles" data-stagger>
            {principles.map((p, i) => (
              <li key={p.title}>
                <span className="principle-n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="h3">{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- work ---- */}
      <section className="section bg-paper section-flush-bottom" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <SectionHead
            n="03"
            eyebrow="Work"
            id="work-title"
            title={
              <>
                Products in <em>production</em>
              </>
            }
            lead="A selection of live work across healthcare, sales training, collectibles and construction. The Work page also lists further projects and published mobile apps."
          />
        </div>
        <Carousel label="Featured projects, scroll sideways">
          {caseStudies.map((c) => (
            <CaseStudyCard key={c.id} c={c} />
          ))}
        </Carousel>
        <div className="wrap section-foot" data-reveal>
          <Link href={cta.work.href} className="btn btn-primary">
            {cta.work.label}
            <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </section>

      {/* ---- industries ---- */}
      <section className="section bg-white" id="industries" aria-labelledby="industries-title">
        <div className="wrap">
          <SectionHead
            n="04"
            eyebrow="Industries"
            id="industries-title"
            title={
              <>
                Where the work <em>applies</em>
              </>
            }
            lead="The problems differ by sector, but the pattern is familiar: disconnected tools, manual hand-offs and software that has not kept pace."
          />
          <ul className="industry-list" data-stagger>
            {industries.map((i) => (
              <li key={i.slug}>
                <Link href={`/industries#${i.slug}`}>
                  <span className="industry-icon">
                    <Icon name={i.icon} size={22} />
                  </span>
                  <span className="industry-text">
                    <b>{i.name}</b>
                    <small>{i.short}</small>
                  </span>
                  <Icon name="arrow-right" size={18} className="industry-arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- technology ---- */}
      <section className="section bg-paper" id="technology" aria-labelledby="tech-title">
        <div className="wrap">
          <SectionHead
            n="05"
            eyebrow="Technology"
            id="tech-title"
            title={
              <>
                Proven tools, <em>chosen for the job</em>
              </>
            }
            lead="We prefer technology that is well supported and easy to hire for, and we say so when a project calls for something different."
          />
          <dl className="tech-matrix" data-stagger>
            {techGroups.map((g) => (
              <div key={g.group} className="tech-row">
                <dt>
                  <b>{g.group}</b>
                  <small>{g.text}</small>
                </dt>
                <dd>
                  <ul aria-label={`${g.group} technologies`}>
                    {g.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---- process ---- */}
      <section className="section bg-white" id="process" aria-labelledby="process-title">
        <div className="wrap">
          <SectionHead
            n="06"
            eyebrow="How we work"
            id="process-title"
            title={
              <>
                A clear path from <em>idea to launch</em>
              </>
            }
            lead="Six stages, each ending with something you can review. You always know what is done, what is next and what we need from you."
          />
          <ol className="steps" data-stagger>
            {processStages.map((s) => (
              <li key={s.n}>
                <span className="steps-n">{s.n}</span>
                <h3 className="h4">{s.title}</h3>
                <p>{s.goal}</p>
              </li>
            ))}
          </ol>
          <p className="section-foot" data-reveal>
            <LinkArrow href="/process">See the full process</LinkArrow>
          </p>
        </div>
      </section>

      {/* ---- questions ---- */}
      <section className="section bg-paper" id="faq" aria-labelledby="faq-title">
        <div className="wrap split">
          <div className="split-sticky">
            <SectionHead
              n="07"
              eyebrow="Questions"
              id="faq-title"
              title={
                <>
                  Straight <em>answers</em>
                </>
              }
              lead="How we work, how we price and what happens after launch."
            />
            <Link href={cta.team.href} className="btn btn-secondary" data-reveal>
              {cta.team.label}
            </Link>
          </div>
          <div data-reveal>
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
