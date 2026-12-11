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

export interface TeamMember {
  name: string;
  role: string;
  /** One or two sentences, written by or approved by the person. */
  bio?: string;
  /** Optional path to a portrait in /public, e.g. "/team/jane.jpg". */
  photo?: string;
  linkedin?: string;
}

/** A client the company has permission to name. Names only, or a logo in /public when the client has approved it. */
export interface ClientLogo {
  name: string;
  /** Path in /public, e.g. "/clients/acme.svg". Without it the name is shown as text. */
  logo?: string;
  href?: string;
}

/** A client's own words, shown only with their permission. */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

/** A company fact that has been supplied, ready to display. */
export interface Fact {
  value: string;
  label: string;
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

/**
 * The people on the team, for the About page. Empty until real, approved information is supplied: no names, roles or
 * photographs are invented. Example of the shape:
 *
 *   export const team: TeamMember[] = [
 *     { name: "Full Name", role: "Head of Engineering", bio: "One or two sentences.", photo: "/team/full-name.jpg" },
 *   ];
 */
export const team: TeamMember[] = [];

/**
 * Clients the company may name publicly, and their approved quotes. Both stay empty until a client has agreed, and the
 * "Trusted by" strip and testimonials on the home page appear only when something is here.
 */
export const clients: ClientLogo[] = [];
export const testimonials: Testimonial[] = [];

/**
 * The markets the company serves. These come from the brief for the site; edit the list if it changes. They appear in the
 * footer and on the Global delivery section.
 */
export const markets = ["United Kingdom", "United States", "United Arab Emirates", "Saudi Arabia", "Australia"] as const;

/**
 * Company facts that appear as numbers on the home and About pages. None are shown until they are supplied through
 * environment variables (see .env.example), so the site never prints a figure that has not been confirmed.
 */
const factEnv = (name: string, label: string, pattern: RegExp): Fact | null => {
  const value = env(name);
  return value && pattern.test(value) ? { value, label } : null;
};

export const facts: Fact[] = [
  factEnv("NEXT_PUBLIC_FOUNDED_YEAR", "Year founded", /^\d{4}$/),
  factEnv("NEXT_PUBLIC_TEAM_SIZE", "People in the team", /^[\w+.,\- ]{1,12}$/),
  factEnv("NEXT_PUBLIC_PROJECTS_DELIVERED", "Projects delivered", /^[\w+.,\- ]{1,12}$/),
  factEnv("NEXT_PUBLIC_COUNTRIES_SERVED", "Countries served", /^[\w+.,\- ]{1,12}$/),
].filter((f): f is Fact => f !== null);

/** The tel: href for the phone number, digits and a leading plus only. */
export const phoneHref = company.phone ? `tel:${company.phone.replace(/[^\d+]/g, "")}` : null;
