import Link from "next/link";
import { LegalPage } from "@/components/Legal";
import { company } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms and Conditions",
  description: "The terms that apply to your use of the AvenstackTech website and to inquiries made through it.",
  path: "/terms",
});

/** Set NEXT_PUBLIC_GOVERNING_LAW (for example "the laws of England and Wales") to include a governing-law clause. */
const governingLaw = process.env.NEXT_PUBLIC_GOVERNING_LAW?.trim() || null;

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      path="/terms"
      intro="These terms apply to your use of this website and to inquiries you send through it. Project work is governed by a separate written agreement."
    >
      <h2>1. About these terms</h2>
      <p>
        This website is operated by {company.legalName} (&ldquo;AvenstackTech&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). By using it you agree to these terms. If you do not
        agree, please do not use the website.
      </p>

      <h2>2. What this website is</h2>
      <p>
        This website describes our services and approach. Nothing on it is an offer capable of acceptance, a quotation or a promise
        of a particular result. Any engagement begins only when we both sign a written agreement or proposal that sets out the scope,
        price, timetable, ownership of the work and the other terms.
      </p>

      <h2>3. Inquiries and consultations</h2>
      <p>
        Sending an inquiry, booking a discovery call or requesting a consultation does not create a contract or an obligation for
        either of us to proceed. A discovery call is an introductory conversation. For a consultation, we confirm the scope and any
        terms with you in writing before the work begins. Please do not include confidential or sensitive information in an inquiry
        until we have agreed how it will be handled.
      </p>

      <h2>4. Our work and third-party products</h2>
      <p>
        The <Link href="/work">Work</Link> pages describe projects we have worked on, with screenshots and links to live products. Product
        names, logos and screenshots belong to their respective owners and are shown only to illustrate our work. A description of a
        project is for information: it is not a promise that the same features, timelines or results can be delivered for another
        project.
      </p>

      <h2>5. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use the website unlawfully, or to transmit malicious code;</li>
        <li>attempt to gain unauthorised access to the website, its servers or any connected system;</li>
        <li>send inquiries that are false, misleading, abusive or automated spam;</li>
        <li>interfere with the website&rsquo;s operation, for example by overloading it.</li>
      </ul>

      <h2>6. Intellectual property</h2>
      <p>
        The content of this website, including the text, design, logo and graphics, belongs to {company.legalName} or its licensors and is
        protected by intellectual property laws. You may view it and share links to it, but you may not copy, adapt or reuse it for
        commercial purposes without our written permission.
      </p>

      <h2>7. Third-party links</h2>
      <p>We are not responsible for the content, accuracy or practices of websites we link to.</p>

      <h2>8. Disclaimer</h2>
      <p>
        We take care to keep this website accurate and available, but it is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without
        warranties of any kind to the extent the law allows. We do not guarantee that it will be uninterrupted or error-free.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        To the extent the law allows, we are not liable for any indirect or consequential loss arising from your use of this
        website. Nothing in these terms limits liability that cannot be limited by law, including liability for death or personal
        injury caused by negligence, or for fraud.
      </p>

      <h2>10. Privacy</h2>
      <p>
        How we handle personal information is explained in our <Link href="/privacy">Privacy Policy</Link>.
      </p>

      {governingLaw ? (
        <>
          <h2>11. Governing law</h2>
          <p>These terms are governed by {governingLaw}.</p>
        </>
      ) : null}

      <h2>{governingLaw ? "12" : "11"}. Changes</h2>
      <p>
        We may update these terms from time to time. The date at the top shows when they last changed. Continuing to use the website
        after a change means you accept the updated terms.
      </p>
    </LegalPage>
  );
}
