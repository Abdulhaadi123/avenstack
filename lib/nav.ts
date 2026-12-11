import { company } from "./company";

export interface NavItem {
  href: string;
  label: string;
}

/** The primary navigation. "Services" also opens a menu of the individual services (components/Header.tsx). */
export const primaryNav: NavItem[] = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/industries", label: "Industries" },
  { href: "/process", label: "How We Deliver" },
  { href: "/about", label: "About" },
];

/** One vocabulary for the calls to action, so the same action always has the same words and the same destination. */
export const cta = {
  /** The main action, everywhere. */
  project: { label: "Let's Discuss Your Project", short: "Discuss your project", href: "/contact" },
  work: { label: "Explore Our Work", href: "/work" },
  /** Opens the scheduling link when one is configured; otherwise the form in discovery-call mode. */
  discovery: {
    label: "Book a Discovery Call",
    href: company.bookingUrl ?? "/contact?intent=discovery",
    external: !!company.bookingUrl,
  },
  consultation: { label: "Request a Consultation", href: "/contact?intent=consultation" },
  team: { label: "Contact Our Team", href: "/contact" },
} as const;

/** The footer's link columns (the services column is built from lib/services.ts). */
export const footerNav = {
  company: [
    { href: "/about", label: "About" },
    { href: "/work", label: "Work" },
    { href: "/industries", label: "Industries" },
    { href: "/process", label: "How we deliver" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms and Conditions" },
  ],
} satisfies Record<string, NavItem[]>;
