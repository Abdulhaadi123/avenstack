"use client";

import { useEffect, useRef, useState } from "react";
import type { ProcessStage } from "@/lib/content";
import { Checklist } from "./ui";

/**
 * The delivery process as a long page with a rail beside it. The rail follows your place: the current stage is marked
 * (aria-current="step") and a line fills as you move down. On small screens the rail is hidden and the stages simply stack.
 */
export function ProcessRail({ stages }: { stages: ProcessStage[] }) {
  const [active, setActive] = useState(0);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = Array.from(body.current?.querySelectorAll<HTMLElement>("[data-stage]") ?? []);
    if (!sections.length || !("IntersectionObserver" in window)) return;
    // a stage becomes current when it crosses the middle band of the screen
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.stage));
      },
      { rootMargin: "-38% 0px -58% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div className="rail">
      <nav className="rail-nav" aria-label="Process stages">
        <ol>
          {stages.map((s, i) => (
            <li key={s.n}>
              <a href={`#stage-${s.n}`} aria-current={active === i ? "step" : undefined} className={i <= active ? "is-reached" : undefined}>
                <span className="rail-n">{s.n}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ol>
        <span className="rail-line" aria-hidden="true">
          <i style={{ transform: `scaleY(${((active + 1) / stages.length).toFixed(3)})` }} />
        </span>
      </nav>

      <div className="rail-body" ref={body}>
        {stages.map((s, i) => (
          <section key={s.n} id={`stage-${s.n}`} data-stage={i} className="rail-stage" aria-labelledby={`stage-title-${s.n}`} data-reveal>
            <p className="rail-stage-n" aria-hidden="true">
              {s.n}
            </p>
            <h2 className="h2" id={`stage-title-${s.n}`}>
              {s.title}
            </h2>
            <p className="lead">{s.goal}</p>
            <div className="rail-cols">
              <div>
                <h3 className="mini-label">What we do</h3>
                <Checklist items={s.what} />
              </div>
              <div>
                <h3 className="mini-label">What you get</h3>
                <Checklist items={s.gets} />
                <h3 className="mini-label">What we need from you</h3>
                <Checklist items={s.needs} />
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
