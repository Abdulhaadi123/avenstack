import Link from "next/link";
import { LegalPage } from "@/components/Legal";
import { company } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How AvenstackTech collects, uses and protects the personal information you share through this website.",
  path: "/privacy",
});

const contact = company.email ? (
  <a href={`mailto:${company.email}`}>{company.email}</a>
) : (
  <Link href="/contact">the contact form</Link>
);

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      intro="This policy explains what personal information we collect through this website, why, who we share it with and what rights you have."
    >
      <h2>1. Who we are</h2>
      <p>
        This website is operated by {company.legalName} (&ldquo;AvenstackTech&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). We are the controller of the
        personal information described here. You can reach us through {contact}.
      </p>

      <h2>2. What we collect</h2>
      <p>
        <b>Information you give us.</b> When you send an inquiry we receive what you type into the form: your name, email address,
        company, the service you are interested in, your estimated budget, your preferred timeline, your project description and,
        if you give it, your availability. We receive the same details if you email us directly.
      </p>
      <p>
        <b>Technical information.</b> Like any website, our hosting provider processes technical data to deliver pages and keep the
        site secure, such as your IP address, browser type and the time of each request. We use it to operate the site and protect
        it from abuse, for example by limiting repeated form submissions.
      </p>
      <p>
        <b>Cookies and analytics.</b> This website does not set cookies of its own and does not use advertising or tracking
        technologies. If that changes, we will update this policy and, where the law requires, ask for your consent first.
      </p>

      <h2>3. How we use it, and why</h2>
      <ul>
        <li>To read and reply to your inquiry, and to prepare a proposal if you ask for one. (This is necessary to take steps at your request before a contract, and in our legitimate interest in running our business.)</li>
        <li>To send you a confirmation that your message arrived.</li>
        <li>To keep the website secure and prevent spam and abuse. (Our legitimate interest.)</li>
        <li>To meet legal obligations, and to establish or defend legal claims.</li>
      </ul>
      <p>We do not sell your personal information, and we do not use it for automated decisions that affect you.</p>

      <h2>4. Who we share it with</h2>
      <p>
        We share information only with providers that help us run the website and handle your inquiry, under appropriate
        agreements: our hosting provider, our email delivery provider (which delivers your message to us and sends your
        confirmation), and any tools we use to manage our business correspondence. We may also disclose information where the law
        requires it.
      </p>

      <h2>5. International transfers</h2>
      <p>
        Our providers may process information in countries other than your own, including outside the United Kingdom and the
        European Economic Area. Where the law requires safeguards for such transfers, we rely on appropriate mechanisms, such as
        standard contractual clauses.
      </p>

      <h2>6. How long we keep it</h2>
      <p>
        We keep inquiry correspondence for as long as it is needed to respond to you and, if we work together, for the duration of the
        relationship and any period the law requires afterwards. If we do not proceed, we delete or anonymise inquiries once they are
        no longer needed. Server logs are kept by our hosting provider for a short period.
      </p>

      <h2>7. Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access the personal information we hold about you, to have it
        corrected or deleted, to object to or restrict how we use it, to receive it in a portable format, and to withdraw consent
        where we rely on it. To exercise a right, contact us at {contact}. You also have the right to complain to your local data
        protection authority.
      </p>

      <h2>8. Security</h2>
      <p>
        We use reasonable technical and organisational measures to protect information, including encrypted connections to this
        website. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>9. Links to other websites</h2>
      <p>This website may link to other websites. We are not responsible for their content or privacy practices.</p>

      <h2>10. Children</h2>
      <p>This website is for businesses and is not directed at children. We do not knowingly collect information from children.</p>

      <h2>11. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top shows when it last changed. Significant changes will be
        made clear on this page.
      </p>
    </LegalPage>
  );
}
