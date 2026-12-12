import { budgetOptions, intentByKey, labelOf, serviceOptions, timelineOptions, type InquiryPayload } from "./inquiry";

/**
 * The two emails an inquiry sends: the notice to the team and a short confirmation to the person who wrote. Each has an
 * HTML version (table layout with inline styles, which is what email clients render reliably) and a plain-text version.
 * Everything the visitor typed is escaped before it goes into HTML. No images, fonts or tracking pixels.
 */

export type Inquiry = Pick<InquiryPayload, "name" | "email" | "company" | "service" | "budget" | "timeline" | "message" | "intent" | "availability">;

const INK = "#0b1f3d";
const ACCENT = "#9db8de";
const BODY = "#3f4e69";
const FAINT = "#5a6882";
const RULE = "#dde5f0";
const PAPER = "#f4f7fb";
const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** A value for a subject or a name: one line, no control characters. */
export const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();

const para = (s: string) => escape(s).replace(/\r?\n/g, "<br>");

function frame({ preheader, body, footer }: { preheader: string; body: string; footer: string }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>AvenstackTech</title>
</head>
<body style="margin:0;padding:0;background:${PAPER};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escape(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${PAPER};">
  <tr><td align="center" style="padding:32px 16px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
      <tr><td style="background:${INK};border-radius:12px 12px 0 0;padding:22px 32px;border-bottom:3px solid ${ACCENT};">
        <span style="font-family:${FONT};font-size:19px;font-weight:700;letter-spacing:-0.3px;color:#ffffff;">Avenstack<span style="font-weight:400;color:#b9bfcc;">Tech</span></span>
      </td></tr>
      <tr><td style="background:#ffffff;border-radius:0 0 12px 12px;padding:32px;font-family:${FONT};color:${BODY};font-size:15px;line-height:1.6;">
        ${body}
      </td></tr>
      <tr><td style="padding:18px 32px 0;font-family:${FONT};font-size:12px;line-height:1.6;color:${FAINT};text-align:center;">${footer}</td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

const row = (label: string, value: string) =>
  `<tr><td style="padding:8px 16px 8px 0;font-family:${FONT};font-size:13px;color:${FAINT};vertical-align:top;white-space:nowrap;">${escape(label)}</td><td style="padding:8px 0;font-family:${FONT};font-size:15px;color:${INK};vertical-align:top;">${value}</td></tr>`;

/** The notice to the team. */
export function teamEmail(i: Inquiry) {
  const intent = intentByKey(i.intent);
  const service = labelOf(serviceOptions, i.service);
  const budget = labelOf(budgetOptions, i.budget);
  const timeline = i.timeline ? labelOf(timelineOptions, i.timeline) : "Not given";
  const subject = oneLine(`${intent.label}: ${i.name}${i.company ? ` (${i.company})` : ""} – ${service}`).slice(0, 200);

  const html = frame({
    preheader: `${intent.label} from ${oneLine(i.name)}`,
    body: `
      <p style="margin:0 0 4px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:${FAINT};">New inquiry</p>
      <h1 style="margin:0 0 20px;font-size:22px;line-height:1.3;color:${INK};">${escape(intent.label)}</h1>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-top:1px solid ${RULE};border-bottom:1px solid ${RULE};margin-bottom:24px;">
        ${row("Name", escape(i.name))}
        ${row("Email", `<a href="mailto:${escape(i.email)}" style="color:${INK};">${escape(i.email)}</a>`)}
        ${row("Company", i.company ? escape(i.company) : "Not given")}
        ${row("Service", escape(service))}
        ${row("Budget", escape(budget))}
        ${row("Timeline", escape(timeline))}
        ${i.availability ? row("Availability", escape(i.availability)) : ""}
      </table>
      <p style="margin:0 0 8px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:${FAINT};">Project description</p>
      <p style="margin:0;color:${INK};">${para(i.message)}</p>`,
    footer: "Reply to this email to answer the sender directly.",
  });

  const text = [
    `New inquiry: ${intent.label}`,
    "",
    `Name: ${i.name}`,
    `Email: ${i.email}`,
    `Company: ${i.company || "Not given"}`,
    `Service: ${service}`,
    `Budget: ${budget}`,
    `Timeline: ${timeline}`,
    ...(i.availability ? [`Availability: ${i.availability}`] : []),
    "",
    "Project description:",
    i.message,
    "",
    "Reply to this email to answer the sender directly.",
  ].join("\n");

  return { subject, html, text };
}

/** The confirmation to the visitor. It repeats what they sent and says what happens next, without promising a deadline. */
export function confirmationEmail(i: Inquiry, replyTo?: string) {
  const intent = intentByKey(i.intent);
  const first = oneLine(i.name).split(" ")[0] || "there";
  const subject = "We have received your message";
  const next =
    i.intent === "discovery"
      ? "We will read it and reply by email to arrange a discovery call."
      : i.intent === "consultation"
        ? "We will read it and reply by email to confirm the scope of the consultation and any terms before it begins."
        : "We will read it and reply by email, either with questions or with a suggestion to talk.";

  const html = frame({
    preheader: "Thank you for getting in touch with AvenstackTech.",
    body: `
      <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:${INK};">Thank you, ${escape(first)}.</h1>
      <p style="margin:0 0 16px;">We have received your ${escape(intent.label.toLowerCase())} request. ${escape(next)}</p>
      <p style="margin:0 0 8px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:${FAINT};">What you sent</p>
      <p style="margin:0 0 20px;padding:14px 16px;background:${PAPER};border-radius:8px;color:${INK};">${para(i.message)}</p>
      <p style="margin:0;">${replyTo ? `If you need to add anything, reply to this email or write to <a href="mailto:${escape(replyTo)}" style="color:${INK};">${escape(replyTo)}</a>.` : "If you need to add anything, reply to this email."}</p>`,
    footer: "You are receiving this because you submitted the contact form on our website.",
  });

  const text = [
    `Thank you, ${first}.`,
    "",
    `We have received your ${intent.label.toLowerCase()} request. ${next}`,
    "",
    "What you sent:",
    i.message,
    "",
    replyTo ? `If you need to add anything, reply to this email or write to ${replyTo}.` : "If you need to add anything, reply to this email.",
  ].join("\n");

  return { subject, html, text };
}
