"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Checklist } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { cta } from "@/lib/nav";
import { library, type LibraryItem } from "@/lib/work";

const FILTERS = [
  { id: "all", label: "All projects" },
  { id: "web", label: "Web platforms" },
  { id: "mobile", label: "Mobile apps" },
] as const;
type Filter = (typeof FILTERS)[number]["id"];

const PAGE = 9;
const typeLabel: Record<LibraryItem["type"], string> = { web: "Web platform", mobile: "Mobile app" };

/**
 * Further projects as a filterable grid. Each opens a dialog (the native <dialog>: focus is trapped, Escape closes it and
 * focus returns to the card) with a larger screenshot and what was built; the arrow keys and the buttons move between projects.
 */
export function ProjectLibrary() {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const items = useMemo(() => (filter === "all" ? library : library.filter((p) => p.type === filter)), [filter]);
  const visible = expanded ? items : items.slice(0, PAGE);
  const counts = useMemo(() => ({ all: library.length, web: library.filter((p) => p.type === "web").length, mobile: library.filter((p) => p.type === "mobile").length }), []);

  const index = items.findIndex((p) => p.id === openId);
  const current = index >= 0 ? items[index] : null;

  // open and close the dialog in step with state
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (current && !el.open) {
      el.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!current && el.open) el.close();
  }, [current]);

  // the dialog can also close itself (Escape, the backdrop): bring state and page scrolling back in step
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      document.documentElement.style.overflow = "";
      setOpenId(null);
    };
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("close", onClose);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index < 0) return;
      setOpenId(items[(index + dir + items.length) % items.length].id);
    },
    [index, items],
  );

  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, step]);

  const pick = (id: Filter) => {
    setFilter(id);
    setExpanded(false);
  };

  return (
    <div className="library">
      <div className="library-filters" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" onClick={() => pick(f.id)} aria-pressed={filter === f.id} className="filter-btn">
            {f.label}
            <span>{counts[f.id]}</span>
          </button>
        ))}
      </div>

      <ul className="library-grid">
        {visible.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => setOpenId(p.id)} className="lib-card" aria-haspopup="dialog">
              <span className="lib-img">
                <Image src={p.image} alt="" width={p.w} height={p.h} sizes="(min-width: 62rem) 24rem, (min-width: 40rem) 45vw, 100vw" />
                <span className="lib-tag">{typeLabel[p.type]}</span>
              </span>
              <span className="lib-body">
                <span className="lib-industry">{p.industry}</span>
                <b>{p.title}</b>
                <span className="lib-summary">{p.summary}</span>
                <span className="link-arrow">
                  View details
                  <Icon name="arrow-right" size={16} />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {items.length > PAGE ? (
        <div className="library-more">
          <button type="button" className="btn btn-secondary" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded}>
            {expanded ? "Show fewer projects" : `Show all ${items.length} projects`}
          </button>
        </div>
      ) : null}

      <dialog ref={dialog} className="project-dialog" aria-labelledby="project-title" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        {current ? (
          <div className="pd-frame">
            <div className="pd-bar">
              <span className="pd-count" aria-live="polite">
                {index + 1} / {items.length}
              </span>
              <div className="pd-buttons">
                <button type="button" className="round-btn round-btn-sm" onClick={() => step(-1)} aria-label="Previous project">
                  <Icon name="arrow-left" size={18} />
                </button>
                <button type="button" className="round-btn round-btn-sm" onClick={() => step(1)} aria-label="Next project">
                  <Icon name="arrow-right" size={18} />
                </button>
                <button type="button" className="round-btn round-btn-sm" onClick={() => dialog.current?.close()} aria-label="Close">
                  <Icon name="x" size={18} />
                </button>
              </div>
            </div>
            <div className="pd-scroll">
              <div className="pd-shot">
                <Image key={current.id} src={current.image} alt={`${current.title} screenshot`} width={current.w} height={current.h} sizes="(min-width: 62rem) 940px, 100vw" />
              </div>
              <div className="pd-text">
                <div>
                  <p className="pd-industry">{current.industry}</p>
                  <h3 className="h3" id="project-title">
                    {current.title}
                  </h3>
                  <span className="badge">{typeLabel[current.type]}</span>
                </div>
                <div>
                  <p className="pd-summary">{current.summary}</p>
                  <Checklist items={current.highlights} />
                  <div className="pd-cta">
                    <p>Need something similar?</p>
                    <Link href={cta.project.href} className="btn btn-primary" onClick={() => dialog.current?.close()}>
                      {cta.project.label}
                      <Icon name="arrow-right" size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
