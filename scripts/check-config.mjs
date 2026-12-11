// Prints which settings are missing before a build. It never fails the build unless STRICT_CONFIG=1 (use that in CI for
// production deployments), because a preview build without them is legitimate.

const env = process.env;
const set = (name) => !!env[name]?.trim();
const problems = [];
const notes = [];

const hasSite = set("NEXT_PUBLIC_SITE_URL") || set("VERCEL_PROJECT_PRODUCTION_URL") || (env.NETLIFY === "true" && set("URL"));
if (!hasSite) problems.push("NEXT_PUBLIC_SITE_URL is not set: canonical URLs, the sitemap and social previews will point at http://localhost:3000.");

const email = set("SENDGRID_API_KEY") && set("CONTACT_TO_EMAIL") && set("CONTACT_FROM_EMAIL");
const partialEmail = (set("SENDGRID_API_KEY") || set("CONTACT_TO_EMAIL") || set("CONTACT_FROM_EMAIL")) && !email;
const webhook = set("LEAD_WEBHOOK_URL");
if (!email && !webhook) {
  problems.push("The inquiry form has no delivery channel: set SENDGRID_API_KEY + CONTACT_TO_EMAIL + CONTACT_FROM_EMAIL, or LEAD_WEBHOOK_URL. Until then the form reports that it is not connected.");
}
if (partialEmail) problems.push("SendGrid is only partly configured: all three of SENDGRID_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL are needed.");

if (!set("NEXT_PUBLIC_CONTACT_EMAIL")) notes.push("NEXT_PUBLIC_CONTACT_EMAIL is not set: no public email address is shown.");
if (!set("NEXT_PUBLIC_BOOKING_URL")) notes.push("NEXT_PUBLIC_BOOKING_URL is not set: \"Book a Discovery Call\" opens the contact form in discovery-call mode.");

if (problems.length || notes.length) {
  console.log("\nAvenstackTech configuration check");
  for (const p of problems) console.log(`  ! ${p}`);
  for (const n of notes) console.log(`  - ${n}`);
  console.log("  (see .env.example)\n");
}
if (problems.length && env.STRICT_CONFIG === "1") {
  console.error("STRICT_CONFIG=1: refusing to build with the problems above.");
  process.exit(1);
}
