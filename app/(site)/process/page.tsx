import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { GlobalDelivery, GovernanceGrid, ModelColumns, RoleList, StandardsGrid } from "@/components/Company";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ProcessRail } from "@/components/ProcessRail";
import { Faq, PageHero, SectionHead } from "@/components/ui";
import { faqs, principles, processStages } from "@/lib/content";
import { cta } from "@/lib/nav";
import { breadcrumbJsonLd, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How We Deliver: Process, Team and Governance",
  description:
    "How AvenstackTech delivers software: six stages, a staffed delivery team, milestone governance, engineering standards and a way of working that suits international clients.",
  path: "/process",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "How We Deliver", href: "/process" },
];

/** The questions that are about how we work, from the shared list. */
const processFaqs = faqs.filter((f) => /price|pricing|owns|after launch|start|phase/i.test(f.q));

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="How we deliver"
        title={
          <>
            A governed delivery model, <em>with something to show at every step</em>
          </>
        }
        lead="Software projects are risky when they are opaque. We deliver through a staffed team, a written plan and six stages that each end in a result you can review and a decision for you to make."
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

      <section className="section bg-white" aria-labelledby="team-title">
        <div className="wrap split">
          <div className="split-sticky">
            <SectionHead
              n="01"
              eyebrow="Delivery team"
              id="team-title"
              title={
                <>
                  A team staffed <em>for the work</em>
                </>
              }
              lead="Every engagement has the roles it needs under one accountable lead. Team size and composition are set in the written plan at the Define stage, and change as the work does."
            />
          </div>
          <RoleList />
        </div>
      </section>

      <section className="section bg-paper" aria-labelledby="governance-title">
        <div className="wrap">
          <SectionHead
            n="02"
            eyebrow="Governance"
            id="governance-title"
            title={
              <>
                Plans, reports and <em>sign-off you control</em>
              </>
            }
            lead="Larger projects stay on course when scope, progress and change are managed in the open. This is how we run it."
          />
          <GovernanceGrid />
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="models-title">
        <div className="wrap">
          <SectionHead
            n="03"
            eyebrow="Engagement models"
            id="models-title"
            title={
              <>
                Three ways <em>to work together</em>
              </>
            }
            lead="The right model depends on how well the work is understood and how long it will run. We recommend one after discovery and put the terms in writing."
          />
          <ModelColumns />
        </div>
      </section>

      <section className="section bg-paper" aria-labelledby="standards-title">
        <div className="wrap">
          <SectionHead
            n="04"
            eyebrow="Engineering standards"
            id="standards-title"
            title={
              <>
                Built to scale, <em>secure and maintainable</em>
              </>
            }
            lead="The standards every engagement is built to, so the software holds up as usage, data and teams grow."
          />
          <StandardsGrid />
          <p className="section-note" data-reveal>
            Sector regulations and your customers&rsquo; security requirements are scoped at the Define stage, so the plan covers what your
            business is held to.
          </p>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="global-title">
        <div className="wrap">
          <SectionHead
            n="05"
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

      <section className="section bg-paper" aria-labelledby="principles-title">
        <div className="wrap split">
          <div className="split-sticky">
            <SectionHead
              n="06"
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
          <SectionHead n="07" eyebrow="Questions" id="pfaq-title" title={<>Before <em>we start</em></>} lead="Pricing, ownership and what comes after launch." />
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
