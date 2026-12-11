"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Checklist } from "./ui";
import { Icon, type IconName } from "./Icon";

export interface ExplorerItem {
  slug: string;
  name: string;
  icon: IconName;
  layer: string;
  short: string;
  problem: string;
  solution: string;
  deliverables: string[];
  useCase: { title: string; text: string };
}

/**
 * The services as a conversation about problems: choose a service and see the business problem it answers, how we answer
 * it, what you receive and a typical use. It follows the ARIA tabs pattern (arrow keys, Home and End move between the
 * tabs). Every panel is in the page's HTML, so it is all readable without script and by search engines.
 */
export function ServiceExplorer({ items }: { items: ExplorerItem[] }) {
  const [selected, setSelected] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (to: number) => {
    const next = (to + items.length) % items.length;
    setSelected(next);
    tabs.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    switch (e.key) {
      case "ArrowDown":
      case "ArrowRight":
        e.preventDefault();
        move(i + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        e.preventDefault();
        move(i - 1);
        break;
      case "Home":
        e.preventDefault();
        move(0);
        break;
      case "End":
        e.preventDefault();
        move(items.length - 1);
        break;
    }
  };

  return (
    <div className="explorer">
      <div className="explorer-tabs" role="tablist" aria-label="Services" aria-orientation="vertical">
        {items.map((s, i) => (
          <button
            key={s.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={selected === i}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={selected === i ? 0 : -1}
            className="explorer-tab"
            onClick={() => setSelected(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="explorer-n">{String(i + 1).padStart(2, "0")}</span>
            <Icon name={s.icon} size={20} />
            <span className="explorer-name">{s.name}</span>
          </button>
        ))}
      </div>

      <div className="explorer-panels">
        {items.map((s, i) => (
          <div
            key={s.slug}
            role="tabpanel"
            id={`${base}-panel-${i}`}
            aria-labelledby={`${base}-tab-${i}`}
            hidden={selected !== i}
            className="explorer-panel"
          >
            <div className="explorer-head">
              <p className="eyebrow">{s.layer} layer</p>
              <h3 className="h3">{s.name}</h3>
              <p className="explorer-short">{s.short}</p>
            </div>

            <div className="explorer-cols">
              <div>
                <p className="mini-label">The problem</p>
                <p className="explorer-text">{s.problem}</p>
                <p className="mini-label">How we answer it</p>
                <p className="explorer-text">{s.solution}</p>
              </div>
              <div>
                <p className="mini-label">You receive</p>
                <Checklist items={s.deliverables} />
                <p className="mini-label">A typical use</p>
                <p className="explorer-text">
                  <b>{s.useCase.title}.</b> {s.useCase.text}
                </p>
              </div>
            </div>

            <div className="btn-row">
              <Link href={`/services/${s.slug}`} className="btn btn-primary">
                Explore this service <Icon name="arrow-right" size={18} />
              </Link>
              <Link href={`/contact?service=${s.slug}&intent=consultation`} className="btn btn-secondary">
                Request a Consultation
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
