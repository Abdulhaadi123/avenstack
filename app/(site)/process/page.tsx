import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ProcessRail } from "@/components/ProcessRail";
import { Faq, PageHero, SectionHead } from "@/components/ui";
import { faqs, principles, processStages } from "@/lib/content";
import { cta } from "@/lib/nav";
import { breadcrumbJsonLd, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Process: From First Conversation to Launch",
  description:
    "How AvenstackTech delivers software: six stages from discovery to improvement, with what we do, what you receive and what we need from you at each one.",
  path: "/process",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Process", href: "/process" },
];

/** The questions that are about how we work, from the shared list. */
const processFaqs = faqs.filter((f) => /price|pricing|owns|after launch|start/i.test(f.q));

const rhythm = [
  { icon: "calendar" as const, title: "A regular rhythm", text: "Work happens in iterations of one to two weeks, each ending with a demo of working software." },
  { icon: "message" as const, title: "Written, visible progress", text: "Decisions, progress and open questions are written down and shared, so nothing depends on a call you missed." },
  { icon: "shield" as const, title: "Quality built in", text: "Every change is reviewed and tested automatically before it reaches you." },
  { icon: "globe" as const, title: "Built for distance", text: "We work remotely with clients internationally, and schedule calls around your working day." },
];

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Our process"
        title={
          <>
            A clear path, <em>with something to show at every step</em>
          </>
        }
        lead="Software projects are risky when they are opaque. Ours are built in six stages, each with a defined purpose, a tangible result and a decision for you at the end."
        actions={
          <>
            <Link href={cta.project.href} className="btn btn-primary btn-lg">
              {cta.project.label}
              <Icon name="arrow-right" size={18} />
            </Link>
            <Link href={cta.discovery.href} className="btn btn-secondary btn-lg">
              {cta.discovery.label}
            </Link>
          </>
        }
      />

      <section className="section bg-paper" aria-label="The six stages">
        <div className="wrap">
          <ProcessRail stages={processStages} />
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="rhythm-title">
        <div className="wrap">
          <SectionHead
            eyebrow="Working together"
            id="rhythm-title"
            title={
              <>
                What it is like <em>to work with us</em>
              </>
            }
            lead="The practical side of how a project runs."
          />
          <ul className="approach-grid" data-stagger>
            {rhythm.map((r) => (
              <li key={r.title}>
                <span className="approach-icon">
                  <Icon name={r.icon} size={22} />
                </span>
                <h3 className="h3">{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-paper" aria-labelledby="principles-title">
        <div className="wrap split">
          <div className="split-sticky">
            <SectionHead
              eyebrow="Engineering principles"
              id="principles-title"
              title={
                <>
                  The beliefs <em>behind the process</em>
                </>
              }
            />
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

      <section className="section bg-white" aria-labelledby="pfaq-title">
        <div className="wrap split">
          <SectionHead eyebrow="Questions" id="pfaq-title" title={<>Before <em>we start</em></>} lead="Pricing, ownership and what comes after launch." />
          <div data-reveal>
            <Faq items={processFaqs} />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready to begin?"
        title={
          <>
            Stage one is <em>a conversation.</em>
          </>
        }
        text="Tell us what you are trying to achieve and we will take it from there."
      />
    </>
  );
}
