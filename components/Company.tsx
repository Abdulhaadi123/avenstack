import Image from "next/image";
import Link from "next/link";
import { clients, facts, markets, team, testimonials } from "@/lib/company";
import { deliveryRoles, engagementModels, globalPractices, governance, marketNotes, standards, trustPoints } from "@/lib/content";
import { layers, servicesInLayer } from "@/lib/services";
import { Icon } from "./Icon";

/**
 * The building blocks that present AvenstackTech as a company: how it is staffed, run and governed, the standards it
 * builds to and how it works across markets. Pages place these inside their own sections.
 */

/** The home page hero's right-hand panel: the four engineering layers and the services in each, all linked. */
export function CapabilityPanel() {
  return (
    <aside className="capability bg-ink" aria-labelledby="capability-title">
      <header className="capability-head">
        <p className="label">Capabilities</p>
        <h2 className="capability-title" id="capability-title">
          What we engineer
        </h2>
      </header>
      <ol className="capability-layers">
        {layers.map((l, i) => (
          <li key={l.key}>
            <div className="capability-layer">
              <span className="capability-n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <b>{l.name}</b>
                <small>{l.text}</small>
              </div>
            </div>
            <ul className="capability-services">
              {servicesInLayer(l.key).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>
                    <Icon name={s.icon} size={16} />
                    <span>{s.name}</span>
                    <Icon name="arrow-right" size={14} className="capability-arrow" />
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <Link href="/services" className="capability-foot">
        See every service
        <Icon name="arrow-right" size={16} />
      </Link>
    </aside>
  );
}

/** Four statements about what working with the company is like, under the home page hero. */
export function TrustBar() {
  return (
    <ul className="trust" aria-label="What to expect" data-stagger>
      {trustPoints.map((t) => (
        <li key={t.title}>
          <span className="trust-icon">
            <Icon name={t.icon} size={22} />
          </span>
          <div>
            <b>{t.title}</b>
            <p>{t.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Company figures (founding year, team size and so on). Renders nothing until at least one has been configured. */
export function FactsBar({ className = "" }: { className?: string }) {
  if (!facts.length) return null;
  return (
    <dl className={`stats ${className}`.trim()} data-stagger>
      {facts.map((f) => (
        <div key={f.label}>
          <dd>{f.value}</dd>
          <dt>{f.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/** The roles an engagement is staffed with. */
export function RoleList() {
  return (
    <ul className="roles" data-stagger>
      {deliveryRoles.map((r) => (
        <li key={r.role}>
          <span className="role-icon">
            <Icon name={r.icon} size={20} />
          </span>
          <div>
            <h3 className="h4">{r.role}</h3>
            <p>{r.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** How a delivery is governed: plan, reporting, change control and sign-off. */
export function GovernanceGrid() {
  return (
    <ol className="governance" data-stagger>
      {governance.map((g, i) => (
        <li key={g.title}>
          <span className="governance-n">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="h4">{g.title}</h3>
          <p>{g.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** The ways of engaging: fixed-scope, phased programme and ongoing support. */
export function ModelColumns() {
  return (
    <ul className="models" data-stagger>
      {engagementModels.map((m, i) => (
        <li key={m.name}>
          <p className="label">Model {String(i + 1).padStart(2, "0")}</p>
          <h3 className="h3">{m.name}</h3>
          <p>{m.text}</p>
          <p className="models-best">
            <span>Best for</span>
            {m.bestFor}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** The engineering standards every engagement is built to, as a ruled grid. */
export function StandardsGrid() {
  return (
    <ul className="standards" data-stagger>
      {standards.map((s) => (
        <li key={s.title}>
          <span className="standards-icon">
            <Icon name={s.icon} size={22} />
          </span>
          <h3 className="h4">{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** How distance and time zones are handled, and what each market needs considering. */
export function GlobalDelivery() {
  return (
    <div className="global">
      <div>
        <h3 className="mini-label">How we work across distance</h3>
        <ul className="practices" data-stagger>
          {globalPractices.map((p) => (
            <li key={p.title}>
              <b>{p.title}</b>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="mini-label">What we plan for in each market</h3>
        <dl className="market-notes" data-stagger>
          {marketNotes.map((m) => (
            <div key={m.region}>
              <dt>{m.region}</dt>
              <dd>{m.text}</dd>
            </div>
          ))}
        </dl>
        <ul className="market-list" aria-label="Markets">
          {markets.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Clients the company may name and quotes it may use. Renders nothing until some have been supplied. */
export function ProofStrip() {
  if (!clients.length && !testimonials.length) return null;
  return (
    <section className="section bg-white proof" aria-label="Clients">
      <div className="wrap">
        {clients.length ? (
          <>
            <p className="label proof-label">Trusted by</p>
            <ul className="proof-logos" data-stagger>
              {clients.map((c) => (
                <li key={c.name}>
                  {c.logo ? <Image src={c.logo} alt={c.name} width={140} height={40} /> : <span>{c.name}</span>}
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {testimonials.length ? (
          <ul className="quotes" data-stagger>
            {testimonials.map((t) => (
              <li key={t.name + t.company}>
                <blockquote>
                  <p>{t.quote}</p>
                  <footer>
                    <b>{t.name}</b>, {t.role}, {t.company}
                  </footer>
                </blockquote>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

/** The team, for the About page. Renders nothing until real members have been added in lib/company.ts. */
export function TeamGrid() {
  if (!team.length) return null;
  return (
    <ul className="team-grid" data-stagger>
      {team.map((m) => (
        <li key={m.name}>
          {m.photo ? <Image className="team-photo" src={m.photo} alt={`Portrait of ${m.name}`} width={320} height={320} /> : null}
          <h3 className="h4">{m.name}</h3>
          <p className="team-role">{m.role}</p>
          {m.bio ? <p>{m.bio}</p> : null}
          {m.linkedin ? (
            <a href={m.linkedin} target="_blank" rel="noopener noreferrer">
              {m.name} on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
