/**
 * Company identity and contact details: the one place to fill in facts about the business.
 *
 * Nothing here is invented. Anything the business has not supplied is `null`, and every component that shows a
 * contact detail simply leaves it out while it is `null` (so the site never shows a placeholder link).
 *
 * Set the values with environment variables (see .env.example) or edit the defaults below.
 */

const env = (name: string): string | null => {
  const value = process.env[name]?.trim();
  return value ? value : null;
};

/** Optional public links to the company's profiles. Only configured ones are rendered. */
export interface SocialLinks {
  linkedin: string | null;
  github: string | null;
  x: string | null;
}

export interface Founder {
  name: string;
  role: string;
  /** One or more short paragraphs, written by or approved by the founder. */
  bio: string[];
  /** Optional path to a portrait in /public, e.g. "/team/founder.jpg". */
  photo?: string;
  linkedin?: string;
}

export const company = {
  name: "AvenstackTech",
  /** Used where the full name is too long, e.g. the wordmark. */
  shortName: "Avenstack",
  /** The registered name for the footer and legal pages. Set NEXT_PUBLIC_LEGAL_NAME if it differs. */
  legalName: env("NEXT_PUBLIC_LEGAL_NAME") ?? "AvenstackTech",
  positioning: "We engineer intelligent software and digital products that help businesses move forward.",
  description:
    "AvenstackTech is a software engineering company. We build custom software, AI systems, SaaS products, web and mobile applications, APIs and cloud infrastructure for businesses that want technology to do real work.",

  /** Public contact details. `null` until configured. */
  email: env("NEXT_PUBLIC_CONTACT_EMAIL"),
  phone: env("NEXT_PUBLIC_CONTACT_PHONE"),
  /** A single line, e.g. "City, Country". */
  location: env("NEXT_PUBLIC_COMPANY_LOCATION"),
  /** A scheduling link (Cal.com, Calendly, Google Calendar). When set, "Book a discovery call" opens it. */
  bookingUrl: env("NEXT_PUBLIC_BOOKING_URL"),
  social: {
    linkedin: env("NEXT_PUBLIC_LINKEDIN_URL"),
    github: env("NEXT_PUBLIC_GITHUB_URL"),
    x: env("NEXT_PUBLIC_X_URL"),
  } satisfies SocialLinks,
} as const;

/**
 * The founder's introduction for the About page. The page shows this block only when it is filled in:
 * it must be real, supplied information. Example of the shape:
 *
 *   export const founder: Founder | null = {
 *     name: "Full Name",
 *     role: "Founder",
 *     bio: ["Two or three sentences about their background and why they started the company."],
 *   };
 */
export const founder: Founder | null = null;

/** The tel: href for the phone number, digits and a leading plus only. */
export const phoneHref = company.phone ? `tel:${company.phone.replace(/[^\d+]/g, "")}` : null;
