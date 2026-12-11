import { services } from "./services";

/**
 * The inquiry form's fields and choices, shared by the form (browser) and the API route (server) so that what is
 * offered and what is accepted can never drift apart.
 */

export const intents = [
  {
    key: "project",
    label: "Discuss a project",
    heading: "Let's discuss your project",
    lead: "Tell us what you are trying to build or fix. The more specific you are, the more useful our first reply will be.",
    messageHint: "What are you building, who is it for, and what does a good outcome look like?",
  },
  {
    key: "discovery",
    label: "Book a discovery call",
    heading: "Book a discovery call",
    lead: "A discovery call is a conversation about your goals, constraints and rough budget, so that we can tell you honestly whether and how we would approach the work. It carries no obligation.",
    messageHint: "A few lines on the project or problem, so that the call can start with substance.",
  },
  {
    key: "consultation",
    label: "Request a consultation",
    heading: "Request a consultation",
    lead: "If you are weighing technical options, such as architecture, build versus buy, or the feasibility of an AI idea, describe the question. We will confirm the scope and any terms with you before the work begins.",
    messageHint: "What decision are you trying to make, and what have you considered so far?",
  },
] as const;

export type IntentKey = (typeof intents)[number]["key"];
export const intentByKey = (key: string | null | undefined) => intents.find((i) => i.key === key) ?? intents[0];

export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const budgetOptions = [
  { value: "under-3k", label: "Under $3,000" },
  { value: "3k-5k", label: "$3,000 – $5,000" },
  { value: "5k-10k", label: "$5,000 – $10,000" },
  { value: "10k-25k", label: "$10,000 – $25,000" },
  { value: "25k-plus", label: "$25,000+" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const timelineOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-3-months", label: "Within 1–3 months" },
  { value: "3-plus-months", label: "3 months or later" },
  { value: "exploring", label: "Just exploring" },
] as const;

const values = <T extends readonly { value: string }[]>(list: T) => new Set<string>(list.map((o) => o.value));
export const allowed = {
  service: values(serviceOptions),
  budget: values(budgetOptions),
  timeline: values(timelineOptions),
  intent: new Set<string>(intents.map((i) => i.key)),
};

export const labelOf = (list: readonly { value: string; label: string }[], value: string) =>
  list.find((o) => o.value === value)?.label ?? value;

/** The limits the form enforces in the browser and the API enforces again on the server. */
export const limits = {
  name: { min: 2, max: 120 },
  email: { max: 254 },
  company: { max: 120 },
  message: { min: 20, max: 5000 },
  availability: { max: 200 },
} as const;

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** A free-mail provider is allowed (a founder may write from one); the form asks for a business address but does not block. */
export interface InquiryPayload {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  intent: string;
  availability: string;
  /** Honeypot: real visitors never see or fill this field. */
  website: string;
  /** Milliseconds between the form being shown and being sent: bots submit instantly. */
  elapsed: number;
}

export type FieldErrors = Partial<Record<keyof InquiryPayload, string>>;

/** Validates the visitor's fields. Used in the browser (to guide) and on the server (to enforce). */
export function validateInquiry(p: Pick<InquiryPayload, "name" | "email" | "company" | "service" | "budget" | "timeline" | "message" | "intent" | "availability">): FieldErrors {
  const errors: FieldErrors = {};
  if (p.name.length < limits.name.min) errors.name = "Please enter your name.";
  else if (p.name.length > limits.name.max) errors.name = `Please keep your name under ${limits.name.max} characters.`;

  if (!p.email) errors.email = "Please enter your email address.";
  else if (!emailPattern.test(p.email) || p.email.length > limits.email.max) errors.email = "That email address does not look right.";

  if (p.company.length > limits.company.max) errors.company = `Please keep this under ${limits.company.max} characters.`;
  if (!allowed.service.has(p.service)) errors.service = "Please choose the service you need.";
  if (!allowed.budget.has(p.budget)) errors.budget = "Please choose an estimated budget.";
  // the timeline is optional
  if (p.timeline && !allowed.timeline.has(p.timeline)) errors.timeline = "Please choose a timeline from the list.";
  if (!allowed.intent.has(p.intent)) errors.intent = "Please choose how you would like to start.";

  if (p.message.length < limits.message.min) errors.message = `Please tell us a little more (at least ${limits.message.min} characters).`;
  else if (p.message.length > limits.message.max) errors.message = `Please keep this under ${limits.message.max} characters.`;

  if (p.availability.length > limits.availability.max) errors.availability = `Please keep this under ${limits.availability.max} characters.`;
  return errors;
}
