import { MARK } from "@/lib/brand-mark";

/**
 * The AvenstackTech mark: the company's initials, a white "A" beside an ink "S", on an ember tile. The shapes come from
 * lib/brand-mark.ts, which scripts/build-brand.py generates (it also writes the logo files in public/brand), so the site
 * and the downloadable logos can never drift apart. The wordmark is live text, so it stays sharp at every size.
 */

export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d={MARK.tile} fill={MARK.ember} />
      <path d={MARK.a} fill={MARK.white} fillRule="evenodd" />
      <path d={MARK.s} fill={MARK.ink} />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`.trim()}>
      <Mark className="logo-mark" />
      <span className="logo-word">
        Avenstack<span>Tech</span>
      </span>
    </span>
  );
}
