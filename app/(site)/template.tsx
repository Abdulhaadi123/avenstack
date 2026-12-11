import type { ReactNode } from "react";

/** A template (unlike a layout) is remounted on every navigation, which gives each page a short fade-in. */
export default function Template({ children }: Readonly<{ children: ReactNode }>) {
  return <div className="page-in">{children}</div>;
}
