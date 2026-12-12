import { MARK } from "@/lib/brand-mark";

/**
 * The AvenstackTech mark: the company's initials, one letter holding the other. A navy "A" with a steel-blue "S" across it
 * and a thin clear gap where they cross; no background. The shapes come from lib/brand-mark.ts, which
 * scripts/build-brand.py generates (it also writes the logo files in public/brand), so the site and the downloadable logos
 * can never drift apart. On a dark band the colours switch to white and sky through --logo-a / --logo-s. The wordmark is
 * live text, so it stays sharp at every size.
 */

export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${MARK.width} ${MARK.height}`} aria-hidden="true" focusable="false">
      <path d={MARK.a} fill="var(--logo-a, #10294d)" fillRule="evenodd" />
      <path d={MARK.s} fill="var(--logo-s, #5f87bd)" />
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
