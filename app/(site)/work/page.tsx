import Link from "next/link";
import { CaseStudyRow } from "@/components/CaseStudies";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { MobileApps } from "@/components/MobileApps";
import { ProjectLibrary } from "@/components/ProjectLibrary";
import { PageHero, SectionHead } from "@/components/ui";
import { cta } from "@/lib/nav";
import { breadcrumbJsonLd, graph, pageMeta } from "@/lib/seo";
import { caseStudies, library } from "@/lib/work";

export const metadata = pageMeta({
  title: "Our Work: Software, AI Platforms and Mobile Apps",
  description:
    "Products in production: AI clinical documentation, sales coaching, voice AI and more, plus further platforms and published mobile apps. See what we built.",
  path: "/work",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
];

export default function WorkPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Work"
        title={
          <>
            Products in production, <em>built for real clients</em>
          </>
        }
        lead="A selection of live work across healthcare, sales training, voice AI, collectibles and construction, plus further AI platforms and published mobile apps."
        actions={
          <Link href={cta.project.href} className="btn btn-primary btn-lg">
            {cta.project.label}
            <Icon name="arrow-right" size={18} />
          </Link>
        }
      />

      <section className="section bg-paper" id="featured" aria-labelledby="featured-title">
        <div className="wrap">
          <SectionHead
            n="01"
            eyebrow="Featured projects"
            id="featured-title"
            title={
              <>
                What we built, <em>and for whom</em>
              </>
            }
            lead="Each project links to the live product. We describe what we built; we publish results only when a client has confirmed them."
          />
          <div className="cases">
            {caseStudies.map((c, i) => (
              <CaseStudyRow key={c.id} c={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white" id="library" aria-labelledby="library-title">
        <div className="wrap">
          <SectionHead
            n="02"
            eyebrow="Project library"
            id="library-title"
            title={
              <>
                More products <em>we have built</em>
              </>
            }
            lead={`${library.length} further AI platforms and mobile apps for clients in healthcare, finance, travel, education and more. Most are private client products, so they appear here without public links.`}
          />
          <div data-reveal>
            <ProjectLibrary />
          </div>
        </div>
      </section>

      <section className="section bg-paper section-flush-bottom" id="apps" aria-labelledby="apps-title">
        <div className="wrap">
          <SectionHead
            n="03"
            eyebrow="Mobile"
            id="apps-title"
            title={
              <>
                Apps published on <em>the stores</em>
              </>
            }
            lead="iOS and Android apps with a public store listing, from AI assistants and story generators to HR, business and consumer apps."
          />
        </div>
        <MobileApps />
      </section>

      <CtaBand
        eyebrow="Your project"
        title={
          <>
            Seen something that <em>looks like your problem?</em>
          </>
        }
        text="Tell us about it. We will reply with questions, or suggest a call to talk it through."
      />
    </>
  );
}
