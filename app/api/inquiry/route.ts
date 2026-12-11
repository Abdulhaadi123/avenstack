import { NextResponse } from "next/server";
import { company } from "@/lib/company";
import { validateInquiry, type FieldErrors } from "@/lib/inquiry";
import { confirmationEmail, oneLine, teamEmail, type Inquiry } from "@/lib/mail";
import { clientIp, sameOrigin } from "@/lib/request";
import { siteUrl } from "@/lib/seo";

/**
 * The inquiry endpoint behind the contact form. It really delivers: by email through SendGrid and/or to a webhook (a CRM,
 * Slack, Zapier, a database), whichever the host has configured (see .env.example). If neither is configured it says so
 * honestly with a 503; it never pretends a message was sent.
 *
 * Abuse protection, all server-side: same-origin check, size limit, per-address rate limit, a honeypot field, a minimum
 * time-to-fill, strict validation, and escaping of everything that goes into an email.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Body = { ok: boolean; message: string; fieldErrors?: FieldErrors };
const reply = (body: Body, status: number, headers?: Record<string, string>) => NextResponse.json(body, { status, headers });

/** The line a visitor is told to use when the form cannot take their message. */
const fallback = company.email ? ` You can also email us at ${company.email}.` : "";

/* ---- a small, best-effort rate limit: 6 requests per ten minutes per address, counted in memory ----
   On a long-running server this is a real limit. On a serverless host each instance keeps its own count, so use the host's
   own rate limiting (or a shared store) for a hard limit. */
const WINDOW_MS = 10 * 60_000;
const LIMIT = 6;
const hits = new Map<string, number[]>();
function limited(address: string, now = Date.now()) {
  const recent = (hits.get(address) ?? []).filter((t) => now - t < WINDOW_MS);
  const over = recent.length >= LIMIT;
  if (!over) recent.push(now);
  hits.set(address, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return over;
}

/** Text from the visitor: a string, control characters removed, trimmed, and cut one character past the limit so validation can see an overflow. */
function clean(value: unknown, max: number, multiline = false): string {
  if (typeof value !== "string") return "";
  const stripped = multiline ? value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "") : value.replace(/[\u0000-\u001f\u007f]+/g, " ");
  return stripped.trim().slice(0, max + 1);
}

/** The shortest time (ms) a person could take to read the form and write a message: faster than this is a script. */
const MIN_FILL_MS = 2000;

export async function POST(request: Request) {
  if (!sameOrigin(request.headers)) return reply({ ok: false, message: "This request did not come from our website." }, 403);
  if (limited(clientIp(request.headers))) {
    return reply({ ok: false, message: "Too many messages from this address. Please try again in a few minutes." }, 429, { "Retry-After": "600" });
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 40_000) return reply({ ok: false, message: "That message is too long." }, 413);

  let input: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 40_000) return reply({ ok: false, message: "That message is too long." }, 413);
    input = JSON.parse(raw);
  } catch {
    return reply({ ok: false, message: "Please send a valid inquiry." }, 400);
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) return reply({ ok: false, message: "Please send a valid inquiry." }, 400);

  // honeypot: bots fill the hidden field. Answer as if it worked, and deliver nothing.
  if (clean(input.website, 200)) return reply({ ok: true, message: "Thank you." }, 200);

  const inquiry: Inquiry = {
    name: clean(input.name, 120),
    email: clean(input.email, 254),
    company: clean(input.company, 120),
    service: clean(input.service, 60),
    budget: clean(input.budget, 40),
    timeline: clean(input.timeline, 40),
    message: clean(input.message, 5000, true),
    intent: clean(input.intent, 20) || "project",
    availability: clean(input.availability, 200),
  };

  const fieldErrors = validateInquiry(inquiry);
  if (Object.keys(fieldErrors).length) {
    return reply({ ok: false, message: "Please check the highlighted fields.", fieldErrors }, 400);
  }

  // the form always reports how long it was open; a request that leaves it out, or reports less than a person needs, is a script
  const elapsed = typeof input.elapsed === "number" ? input.elapsed : Number.NaN;
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return reply({ ok: false, message: "That was very quick. Please check your message and send it again." }, 429);
  }

  const { SENDGRID_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, LEAD_WEBHOOK_URL } = process.env;
  const emailOn = !!(SENDGRID_API_KEY && CONTACT_TO_EMAIL && CONTACT_FROM_EMAIL);
  const webhookUrl = parseWebhook(LEAD_WEBHOOK_URL);
  if (!emailOn && !webhookUrl) {
    console.error("Inquiry received but no delivery channel is configured: set SENDGRID_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL, or LEAD_WEBHOOK_URL.");
    return reply({ ok: false, message: `Our inquiry form is not connected to an inbox yet, so we could not take your message.${fallback}` }, 503);
  }

  const fromName = process.env.CONTACT_FROM_NAME || company.name;
  const team = (CONTACT_TO_EMAIL ?? "").split(",").map((e) => e.trim()).filter(Boolean);

  // deliver to every configured channel at once; the message counts as received when at least one accepts it
  const results = await Promise.all([
    emailOn
      ? sendMail(SENDGRID_API_KEY!, {
          to: team,
          from: { email: CONTACT_FROM_EMAIL!, name: `${fromName} website` },
          replyTo: { email: inquiry.email, name: oneLine(inquiry.name) },
          ...teamEmail(inquiry),
          category: "inquiry",
        })
      : Promise.resolve("skipped" as const),
    webhookUrl ? postWebhook(webhookUrl, inquiry) : Promise.resolve("skipped" as const),
  ]);

  if (!results.includes("ok")) {
    const unreachable = results.includes("unreachable");
    return reply(
      { ok: false, message: `${unreachable ? "We could not reach our inbox just now." : "We could not deliver your message."} Please try again shortly.${fallback}` },
      502,
    );
  }

  // the confirmation to the visitor is a courtesy: if it fails, their message has still reached us
  if (emailOn && process.env.CONTACT_SEND_CONFIRMATION !== "false") {
    const replyTo = process.env.CONTACT_REPLY_EMAIL || team[0];
    await sendMail(SENDGRID_API_KEY!, {
      to: [inquiry.email],
      from: { email: CONTACT_FROM_EMAIL!, name: fromName },
      replyTo: { email: replyTo, name: fromName },
      ...confirmationEmail(inquiry, replyTo),
      category: "inquiry-confirmation",
    });
  }

  return reply({ ok: true, message: "Message sent." }, 200);
}

/** Any other method gets a clear answer rather than a framework default. */
export function GET() {
  return reply({ ok: false, message: "Use POST to send an inquiry." }, 405, { Allow: "POST" });
}

type Outcome = "ok" | "refused" | "unreachable";

interface Mail {
  to: string[];
  from: { email: string; name: string };
  replyTo: { email: string; name: string };
  subject: string;
  html: string;
  text: string;
  category: string;
}

/**
 * One email through SendGrid's v3 Mail Send API. SENDGRID_API_BASE switches the region (https://api.eu.sendgrid.com for EU
 * data residency). Click and open tracking are off: links stay as written and no tracking pixel is added. Success is 202.
 */
async function sendMail(key: string, m: Mail): Promise<Outcome> {
  const base = (process.env.SENDGRID_API_BASE || "https://api.sendgrid.com").replace(/\/+$/, "");
  try {
    const response = await fetch(`${base}/v3/mail/send`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        personalizations: [{ to: m.to.map((email) => ({ email })) }],
        from: m.from,
        reply_to: m.replyTo,
        subject: m.subject,
        content: [
          { type: "text/plain", value: m.text },
          { type: "text/html", value: m.html },
        ],
        categories: [m.category],
        tracking_settings: { click_tracking: { enable: false, enable_text: false }, open_tracking: { enable: false } },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return "ok";
    // SendGrid explains a refusal in its body: log the reason (never the key or the visitor's message)
    const detail = await response.text().catch(() => "");
    console.error(`SendGrid refused the ${m.category} email: ${response.status} ${detail.slice(0, 400)}`);
    return "refused";
  } catch (error) {
    console.error(`SendGrid could not be reached for the ${m.category} email:`, error instanceof Error ? error.message : error);
    return "unreachable";
  }
}

/** The webhook address, if one is set and sensible: https (or http to localhost, for development). */
function parseWebhook(value: string | undefined): URL | null {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value.trim());
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    return url.protocol === "https:" || (url.protocol === "http:" && local) ? url : null;
  } catch {
    return null;
  }
}

/** Posts the inquiry as JSON to the configured webhook. LEAD_WEBHOOK_SECRET, if set, is sent as a bearer token. */
async function postWebhook(url: URL, inquiry: Inquiry): Promise<Outcome> {
  const secret = process.env.LEAD_WEBHOOK_SECRET;
  const payload: { event: string; receivedAt: string; source: string; inquiry: Inquiry } = {
    event: "inquiry.created",
    receivedAt: new Date().toISOString(),
    source: siteUrl,
    inquiry,
  };
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(secret ? { Authorization: `Bearer ${secret}` } : {}) },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return "ok";
    console.error(`The inquiry webhook refused the message: ${response.status}`);
    return "refused";
  } catch (error) {
    console.error("The inquiry webhook could not be reached:", error instanceof Error ? error.message : error);
    return "unreachable";
  }
}
