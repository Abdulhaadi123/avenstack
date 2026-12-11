import Link from "next/link";
import { BrowserShot } from "@/components/BrowserShot";
import { Icon } from "@/components/Icon";
import { Checklist, Chips } from "@/components/ui";
import { serviceBySlug } from "@/lib/services";
import type { CaseStudy } from "@/lib/work";

/** A featured project on the Work page: the story on one side, the live product on the other. */
export function CaseStudyRow({ c, index }: { c: CaseStudy; index: number }) {
  const related = c.services.map((s) => serviceBySlug(s)).filter((s): s is NonNullable<typeof s> => !!s);
  return (
    <article className="case" id={c.id} aria-labelledby={`${c.id}-title`} data-reveal>
      <div className="case-copy">
        <p className="case-meta">
          <span className="case-n">{String(index + 1).padStart(2, "0")}</span>
          <b>{c.client}</b>
          <span>{c.sector}</span>
        </p>
        <h3 className="h3 case-title" id={`${c.id}-title`}>
          {c.title}
        </h3>
        <p className="case-headline">{c.headline}</p>
        <p className="label">What we built</p>
        <Checklist items={c.did} />
        <Chips items={c.stack} label={`${c.title} technology`} />
        <div className="case-links">
          <a href={c.link} target="_blank" rel="noopener noreferrer" className="link-arrow">
            Visit the live site<span className="sr-only"> for {c.title} (opens in a new tab)</span>
            <Icon name="arrow-up-right" size={16} />
          </a>
        </div>
        {related.length ? (
          <p className="case-services">
            <span>Services used:</span>{" "}
            {related.map((s, i) => (
              <span key={s.slug}>
                {i > 0 ? ", " : ""}
                <Link href={`/services/${s.slug}`}>{s.name}</Link>
              </span>
            ))}
          </p>
        ) : null}
      </div>
      <a href={c.link} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="case-shot">
        <BrowserShot src={c.image} w={c.w} h={c.h} url={c.link} sizes="(min-width: 62rem) 55vw, 100vw" />
      </a>
    </article>
  );
}

/** A project as a card: used in the home page's row and on service pages. Links to the project's place on the Work page. */
export function CaseStudyCard({ c }: { c: CaseStudy }) {
  return (
    <li className="work-card">
      <Link href={`/work#${c.id}`} className="work-card-link">
        <div className="work-card-visual">
          <BrowserShot src={c.image} w={c.w} h={c.h} url={c.link} sizes="(min-width: 40rem) 25rem, 84vw" />
        </div>
        <div className="work-card-body">
          <p className="eyebrow">{c.sector}</p>
          <h3 className="h3">{c.title}</h3>
          <p>{c.headline}</p>
          <span className="link-arrow">
            See the project
            <Icon name="arrow-right" size={16} />
          </span>
        </div>
      </Link>
    </li>
  );
}
