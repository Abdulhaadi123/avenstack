import type { ReactNode } from "react";
import { CtaBand } from "./CtaBand";
import { JsonLd } from "./JsonLd";
import { PageHero } from "./ui";
import { legalUpdated } from "@/lib/content";
import { breadcrumbJsonLd, graph } from "@/lib/seo";

/** The frame of a legal page: a short hero, the date of the text, and the text itself in a readable column. */
export function LegalPage({ title, path, intro, children }: { title: string; path: string; intro: string; children: ReactNode }) {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: title, href: path },
  ];
  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd(crumbs))} />
      <PageHero crumbs={crumbs} eyebrow="Legal" title={title} lead={intro} />
      <section className="section bg-paper" aria-label={title}>
        <div className="wrap legal">
          <p className="legal-date">Last updated: {legalUpdated}</p>
          <div className="legal-body">{children}</div>
        </div>
      </section>
      <CtaBand
        eyebrow="Questions"
        title={
          <>
            Anything unclear? <em>Ask us.</em>
          </>
        }
        text="If something here is not clear, or you would like to exercise a right described on this page, write to us."
      />
    </>
  );
}
