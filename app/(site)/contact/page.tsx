import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/ui";
import { company, phoneHref } from "@/lib/company";
import { allowed, intentByKey } from "@/lib/inquiry";
import { breadcrumbJsonLd, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Start a Project: Contact AvenstackTech",
  description:
    "Tell AvenstackTech about your project. Send an inquiry, book a discovery call or request a consultation about software, AI, SaaS, web, mobile or cloud work.",
  path: "/contact",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Contact", href: "/contact" },
];

const next = [
  { title: "You send the details", text: "A few lines on the project, the service you need and a rough budget are enough to begin." },
  { title: "We read it properly", text: "A member of our team reads your message and replies by email, with questions or a suggestion to talk." },
  { title: "We talk it through", text: "A discovery call covers your goals, constraints and budget, and ends with an honest view of how we would approach it." },
  { title: "You get a proposal", text: "If it is a fit, a scoped proposal with a plan and a price follows. If it is not, we will say so and, where we can, point you elsewhere." },
];

const include = [
  "What you are trying to achieve, and for whom",
  "What exists today: systems, tools, documents",
  "Any deadline or event the project is tied to",
  "Anything you already know you do not want",
];

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** First value of a query parameter. */
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const q = await searchParams;
  const intent = intentByKey(one(q.intent));
  const service = allowed.service.has(one(q.service)) ? one(q.service) : "";
  const budget = allowed.budget.has(one(q.budget)) ? one(q.budget) : "";

  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd(crumbs))} />

      <section className="page-hero page-hero-contact bg-white" aria-labelledby="page-title">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow rise">Start a project</p>
          <h1 className="h1 rise" id="page-title">
            {intent.heading}
          </h1>
          <p className="lead rise">{intent.lead}</p>
        </div>
      </section>

      <section className="contact bg-paper" aria-label="Project inquiry">
        <div className="wrap contact-grid">
          <div className="contact-card" data-reveal>
            <noscript>
              <p className="notice notice-compact">
                The form needs JavaScript.{company.email ? ` Please email us at ${company.email} instead.` : " Please enable it, or try another browser."}
              </p>
            </noscript>
            <ContactForm initialIntent={intent.key} initialService={service} initialBudget={budget} contactEmail={company.email} />
          </div>

          <aside className="contact-side" aria-label="What happens next">
            <h2 className="h3">What happens next</h2>
            <ol className="contact-steps">
              {next.map((s, i) => (
                <li key={s.title}>
                  <span>{i + 1}</span>
                  <div>
                    <b>{s.title}</b>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="h3">Helpful to include</h2>
            <ul className="plain-list">
              {include.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <div className="contact-note">
              <h2 className="h4">Discovery call and consultation</h2>
              <p>
                A <b>discovery call</b> is a conversation about a project you want to build, ending with our view on whether and how
                we would approach it. A <b>consultation</b> is for a specific technical question or decision. For a consultation we
                confirm the scope and any terms with you before the work begins.
              </p>
            </div>

            {company.email || company.phone || company.location ? (
              <div className="contact-details">
                <h2 className="h4">Contact details</h2>
                <ul>
                  {company.email ? (
                    <li>
                      <Icon name="mail" size={18} />
                      <a href={`mailto:${company.email}`}>{company.email}</a>
                    </li>
                  ) : null}
                  {company.phone && phoneHref ? (
                    <li>
                      <Icon name="call" size={18} />
                      <a href={phoneHref}>{company.phone}</a>
                    </li>
                  ) : null}
                  {company.location ? (
                    <li>
                      <Icon name="pin" size={18} />
                      <span>{company.location}</span>
                    </li>
                  ) : null}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </section>
    </>
  );
}
