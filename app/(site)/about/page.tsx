import Image from "next/image";
import Link from "next/link";
import { FactsBar, GlobalDelivery, RoleList, TeamGrid } from "@/components/Company";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero, SectionHead } from "@/components/ui";
import { company, founder, team } from "@/lib/company";
import { aboutBeliefs, disciplines, principles } from "@/lib/content";
import { cta } from "@/lib/nav";
import { breadcrumbJsonLd, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About AvenstackTech",
  description:
    "AvenstackTech is a software engineering company. Who we are, how our delivery teams are organised, our engineering principles and the markets we work in.",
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
            A software engineering company <em>built around delivery</em>
          </>
        }
        lead={company.description}
        actions={
          <>
            <Link href={cta.team.href} className="btn btn-primary btn-lg">
              {cta.team.label}
              <Icon name="arrow-right" size={18} />
            </Link>
            <Link href="/process" className="btn btn-secondary btn-lg">
              How we deliver
            </Link>
          </>
        }
      />

      {/* who we are */}
      <section className="section bg-paper" aria-labelledby="mission-title">
        <div className="wrap">
          <div className="split">
            <SectionHead n="01" eyebrow="Who we are" id="mission-title" title={<>Engineers who <em>run the project too</em></>} />
            <div data-reveal>
              <p className="statement">
                AvenstackTech designs, builds and runs software for businesses that depend on it, from a first release to a connected platform.
              </p>
              <div className="prose">
                <p>
                  We are a software engineering company. Our work covers custom software, AI systems, SaaS products, web and mobile
                  applications, APIs, automation and cloud infrastructure, delivered by cross-functional teams under a single accountable
                  engagement lead.
                </p>
                <p>
                  We work with startups that need a credible first release, growing businesses that have outgrown their tools, and
                  established companies modernising or connecting what they already run. We work remotely and internationally, in writing
                  first, with a demo of working software every iteration.
                </p>
              </div>
            </div>
          </div>
          <FactsBar className="stats-about" />
        </div>
      </section>

      {/* the team */}
      <section className="section bg-white" aria-labelledby="team-title">
        <div className="wrap">
          <SectionHead
            n="02"
            eyebrow="Our team"
            id="team-title"
            title={<>Four disciplines, <em>one delivery team</em></>}
            lead="A project draws on several kinds of expertise. These are the ones we bring together on every engagement, organised into the roles below."
          />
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
          <div className="about-roles">
            <h3 className="mini-label" data-reveal>
              Roles on an engagement
            </h3>
            <RoleList />
          </div>
          {team.length ? (
            <div className="about-roles">
              <h3 className="mini-label" data-reveal>
                The people
              </h3>
              <TeamGrid />
            </div>
          ) : null}
        </div>
      </section>

      {/* engineering philosophy */}
      <section className="section bg-paper" aria-labelledby="philosophy-title">
        <div className="wrap split">
          <div className="split-sticky">
            <SectionHead n="03" eyebrow="Engineering principles" id="philosophy-title" title={<>How we <em>build software</em></>} lead="The principles every project is run on." />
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

      {/* how we work with clients */}
      <section className="section bg-white" aria-labelledby="approach-title">
        <div className="wrap">
          <SectionHead n="04" eyebrow="Working with clients" id="approach-title" title={<>How we <em>see the work</em></>} lead="Four beliefs that shape every engagement." />
          <ul className="approach-grid" data-stagger>
            {aboutBeliefs.map((b, i) => (
              <li key={b.title}>
                <span className="approach-n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
          <p className="section-foot" data-reveal>
            <Link href="/process" className="link-arrow">
              The delivery process, governance and standards
              <Icon name="arrow-right" size={16} />
            </Link>
          </p>
        </div>
      </section>

      {/* where we work */}
      <section className="section bg-paper" aria-labelledby="global-title">
        <div className="wrap">
          <SectionHead
            n="05"
            eyebrow="Where we work"
            id="global-title"
            title={<>An international <em>delivery practice</em></>}
            lead="We work remotely with organisations in several markets, and organise the work so that distance and time zones do not slow it down."
          />
          <GlobalDelivery />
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
