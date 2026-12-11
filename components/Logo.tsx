/**
 * The AvenstackTech mark: an "A" built as a stack of three layers. A short block sits on a wider one, which sits on two
 * legs with an arch between them. The top block carries the accent colour: the part of the stack that moves things
 * forward. The wordmark is live text, so it stays sharp at every size.
 */

export function Mark({ className, accent = "var(--accent)" }: { className?: string; accent?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 36" aria-hidden="true" focusable="false">
      <rect x="15" y="2" width="10" height="8" rx="1.6" fill={accent} />
      <rect x="9.5" y="12" width="21" height="8" rx="1.6" fill="currentColor" />
      <rect x="4" y="22" width="10" height="8" rx="1.6" fill="currentColor" />
      <rect x="26" y="22" width="10" height="8" rx="1.6" fill="currentColor" />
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
