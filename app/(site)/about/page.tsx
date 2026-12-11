import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero, SectionHead } from "@/components/ui";
import { company, founder } from "@/lib/company";
import { aboutBeliefs, disciplines, principles, processStages } from "@/lib/content";
import { cta } from "@/lib/nav";
import { breadcrumbJsonLd, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About AvenstackTech",
  description:
    "AvenstackTech is a software engineering company. Our mission, our engineering principles and how we work with businesses to build software and AI.",
  path: "/about",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="About AvenstackTech"
        title={
          <>
            A software engineering company <em>focused on outcomes</em>
          </>
        }
        lead={company.description}
        actions={
          <Link href={cta.team.href} className="btn btn-primary btn-lg">
            {cta.team.label}
            <Icon name="arrow-right" size={18} />
          </Link>
        }
      />

      {/* mission */}
      <section className="section bg-paper" aria-labelledby="mission-title">
        <div className="wrap split">
          <SectionHead n="01" eyebrow="Our mission" id="mission-title" title={<>Technology that <em>does real work</em></>} />
          <div data-reveal>
            <p className="statement">
              We help businesses move forward by building software and intelligent systems that work as hard as the people behind them.
            </p>
            <div className="prose">
              <p>
                Most businesses do not need more technology. They need the right technology, applied to the right problem, by people who
                will say when something is not worth building.
              </p>
              <p>
                That is the standard we hold ourselves to: understand the problem first, build the smallest thing that solves it, and
                leave you with software you can run, change and trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* company approach */}
      <section className="section bg-white" aria-labelledby="approach-title">
        <div className="wrap">
          <SectionHead n="02" eyebrow="Company approach" id="approach-title" title={<>How we <em>see the work</em></>} lead="Four beliefs that shape every engagement." />
          <ul className="approach-grid" data-stagger>
            {aboutBeliefs.map((b, i) => (
              <li key={b.title}>
                <span className="approach-n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* engineering philosophy */}
      <section className="section bg-paper" aria-labelledby="philosophy-title">
        <div className="wrap split">
          <div className="split-sticky">
            <SectionHead n="03" eyebrow="Engineering philosophy" id="philosophy-title" title={<>How we <em>build software</em></>} lead="The principles every project is run on." />
          </div>
          <ol className="principles principles-light" data-stagger>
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

      {/* team capabilities */}
      <section className="section bg-white" aria-labelledby="team-title">
        <div className="wrap">
          <SectionHead n="04" eyebrow="Team capabilities" id="team-title" title={<>The disciplines <em>on every project</em></>} lead="A project draws on several kinds of expertise. These are the ones we bring together." />
          <ul className="discipline-grid" data-stagger>
            {disciplines.map((d) => (
              <li key={d.title}>
                <span className="discipline-icon">
                  <Icon name={d.icon} size={26} />
                </span>
                <h3 className="h3">{d.title}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* methodology */}
      <section className="section bg-paper" aria-labelledby="method-title">
        <div className="wrap">
          <SectionHead n="05" eyebrow="Development methodology" id="method-title" title={<>Iterative, <em>transparent, tested</em></>} lead="We work in short iterations that each end in working software you can review, with six stages from discovery to improvement." />
          <ol className="steps steps-6 steps-light" data-stagger>
            {processStages.map((s) => (
              <li key={s.n}>
                <span className="steps-n">{s.n}</span>
                <h3 className="h4">{s.title}</h3>
                <p>{s.goal}</p>
              </li>
            ))}
          </ol>
          <p className="section-foot" data-reveal>
            <Link href="/process" className="link-arrow">
              The full process, stage by stage
              <Icon name="arrow-right" size={16} />
            </Link>
          </p>
        </div>
      </section>

      {/* founder: only shown when real information has been supplied (lib/company.ts) */}
      {founder ? (
        <section className="section bg-white" aria-labelledby="founder-title">
          <div className="wrap split">
            <SectionHead n="06" eyebrow="Founder" id="founder-title" title={<>Meet <em>{founder.name}</em></>} lead={founder.role} />
            <div className="founder" data-reveal>
              {founder.photo ? <Image className="founder-photo" src={founder.photo} alt={`Portrait of ${founder.name}`} width={360} height={360} /> : null}
              <div className="prose">
                {founder.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {founder.linkedin ? (
                  <p>
                    <a href={founder.linkedin} target="_blank" rel="noopener noreferrer">
                      {founder.name} on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        eyebrow="Work with us"
        title={
          <>
            Let&rsquo;s see whether we are <em>the right fit.</em>
          </>
        }
        text="Tell us about your project. We will tell you honestly whether and how we can help."
        primary={cta.team}
        secondary={cta.discovery}
      />
    </>
  );
}
