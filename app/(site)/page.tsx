import Link from "next/link";
import { CaseStudyCard } from "@/components/CaseStudies";
import { CapabilityPanel, FactsBar, GlobalDelivery, ModelColumns, ProofStrip, RoleList, StandardsGrid, TrustBar } from "@/components/Company";
import { CtaBand } from "@/components/CtaBand";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ServiceExplorer, type ExplorerItem } from "@/components/ServiceExplorer";
import { Faq, LinkArrow, SectionHead, d } from "@/components/ui";
import { audiences, faqs, industries, processStages, techGroups } from "@/lib/content";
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
              Software engineering company
            </p>
            <h1 className="h-display rise" style={d(1)} id="hero-title">
              We engineer intelligent software and digital products that help businesses <em>move forward.</em>
            </h1>
            <p className="lead rise" style={d(2)}>
              AvenstackTech is a software engineering company. Our teams of engineers, architects, designers and QA specialists
              design, build and run custom software, AI systems and cloud platforms for organisations internationally.
            </p>
            <div className="btn-row rise" style={d(3)}>
              <Link href={cta.project.href} className="btn btn-primary btn-lg">
                {cta.project.label}
                <Icon name="arrow-right" size={18} />
              </Link>
              <Link href={cta.discovery.href} className="btn btn-secondary btn-lg">
                {cta.discovery.label}
              </Link>
            </div>
          </div>
          <div className="hero-visual rise" style={d(2)}>
            <CapabilityPanel />
          </div>
        </div>
        <div className="wrap">
          <TrustBar />
          <FactsBar className="stats-hero" />
        </div>
      </section>

      <ProofStrip />

      {/* ---- capabilities ---- */}
      <section className="section bg-paper" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <SectionHead
            n="01"
            eyebrow="Capabilities"
            id="services-title"
            title={
              <>
                Nine services, <em>one engineering team</em>
              </>
            }
            lead="From a single product to a connected platform. Choose a service to see the problem it answers, how we approach it and what you receive."
          />
          <div data-reveal>
            <ServiceExplorer items={explorerItems} />
          </div>
          <p className="section-foot" data-reveal>
            <LinkArrow href="/services">See all services and what each includes</LinkArrow>
          </p>
        </div>
      </section>

      {/* ---- who we work with ---- */}
      <section className="section bg-white" id="industries" aria-labelledby="industries-title">
        <div className="wrap">
          <SectionHead
            n="02"
            eyebrow="Clients and industries"
            id="industries-title"
            title={
              <>
                Built for organisations <em>at every stage</em>
              </>
            }
            lead="Startups, growing businesses and established companies, across eight industries. The problems differ by sector; the pattern is familiar: disconnected tools, manual hand-offs and software that has not kept pace."
          />
          <ul className="audience" aria-label="Who we help" data-stagger>
            {audiences.map((a) => (
              <li key={a.label}>
                <p className="label">{a.label}</p>
                <h3 className="audience-title">{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ul>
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

      {/* ---- delivery process ---- */}
      <section className="section bg-paper" id="process" aria-labelledby="process-title">
        <div className="wrap">
          <SectionHead
            n="03"
            eyebrow="How we deliver"
            id="process-title"
            title={
              <>
                A governed path from <em>brief to production</em>
              </>
            }
            lead="Six delivery stages, each with a defined output and a decision point at the end. You always know what is done, what is next and what we need from you."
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
            <LinkArrow href="/process">See how we deliver, stage by stage</LinkArrow>
          </p>
        </div>
      </section>

      {/* ---- delivery team and engagement models ---- */}
      <section className="section bg-white" id="team" aria-labelledby="team-title">
        <div className="wrap">
          <div className="split">
            <div className="split-sticky">
              <SectionHead
                n="04"
                eyebrow="Delivery team"
                id="team-title"
                title={
                  <>
                    A delivery team, <em>not a single contractor</em>
                  </>
                }
                lead="Every engagement is staffed with the roles the work needs, under one accountable lead. Team size and composition are set in the written plan, at the Define stage."
              />
              <Link href="/about" className="btn btn-secondary" data-reveal>
                About AvenstackTech
              </Link>
            </div>
            <RoleList />
          </div>
          <div className="models-wrap">
            <h3 className="mini-label" data-reveal>
              Ways to engage
            </h3>
            <ModelColumns />
          </div>
        </div>
      </section>

      {/* ---- engineering standards ---- */}
      <section className="section bg-paper" id="standards" aria-labelledby="standards-title">
        <div className="wrap">
          <SectionHead
            n="05"
            eyebrow="Engineering standards"
            id="standards-title"
            title={
              <>
                Built to scale, <em>secure and maintainable</em>
              </>
            }
            lead="Larger systems fail in predictable ways. These are the standards every engagement is built to, so the software holds up as usage, data and teams grow."
          />
          <StandardsGrid />
          <p className="section-note" data-reveal>
            Sector regulations and your customers&rsquo; security requirements are scoped at the Define stage, so the plan covers what your
            business is held to.
          </p>
        </div>
      </section>

      {/* ---- global delivery ---- */}
      <section className="section bg-white" id="global" aria-labelledby="global-title">
        <div className="wrap">
          <SectionHead
            n="06"
            eyebrow="Global delivery"
            id="global-title"
            title={
              <>
                Delivery that works <em>across time zones</em>
              </>
            }
            lead="We work remotely with organisations internationally. The way we communicate keeps a project moving whether or not both teams are online at the same time."
          />
          <GlobalDelivery />
        </div>
      </section>

      {/* ---- technology ---- */}
      <section className="section bg-paper" id="technology" aria-labelledby="tech-title">
        <div className="wrap">
          <SectionHead
            n="07"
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

      {/* ---- delivered products ---- */}
      <section className="section bg-white" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="split work-split">
            <div>
              <SectionHead
                n="08"
                eyebrow="Delivered products"
                id="work-title"
                title={
                  <>
                    Live products, <em>delivered for clients</em>
                  </>
                }
                lead="Web platforms, AI systems and mobile apps across healthcare, sales technology, collectibles and construction, each in production today."
              />
              <Link href={cta.work.href} className="btn btn-primary" data-reveal>
                {cta.work.label}
                <Icon name="arrow-right" size={18} />
              </Link>
            </div>
            <div className="work-visual">
              <DeviceShowcase label="A laptop, a tablet and a phone on a studio floor, with screens from client products including Woodward, Cordial Health, Precision Grading and the Ask Mama app." />
            </div>
          </div>
          <ul className="work-grid" data-stagger>
            {caseStudies.slice(0, 3).map((c) => (
              <CaseStudyCard key={c.id} c={c} />
            ))}
          </ul>
        </div>
      </section>

      {/* ---- questions ---- */}
      <section className="section bg-paper" id="faq" aria-labelledby="faq-title">
        <div className="wrap split">
          <div className="split-sticky">
            <SectionHead
              n="09"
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
