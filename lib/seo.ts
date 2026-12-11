import type { Metadata } from "next";
import { company, markets, phoneHref } from "./company";

export const siteName = company.name;

/**
 * The public address of the site. Set NEXT_PUBLIC_SITE_URL to the live domain; without it the host's own address is used
 * where one is known (Vercel, Netlify), then localhost for development.
 */
function resolveSiteUrl(): string {
  const e = process.env;
  const raw =
    e.NEXT_PUBLIC_SITE_URL ||
    (e.VERCEL_PROJECT_PRODUCTION_URL ? `https://${e.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
    (e.NETLIFY === "true" && e.URL ? e.URL : "") ||
    "http://localhost:3000";
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withScheme.replace(/\/+$/, "");
}

export const siteUrl = resolveSiteUrl();

export const defaultTitle = `${siteName} | Software Engineering, AI and Digital Product Development`;
export const defaultDescription =
  "AvenstackTech engineers custom software, AI systems, SaaS products and web and mobile apps for startups, growing businesses and established companies.";

/** Builds a page's metadata: title, description, canonical URL, Open Graph and Twitter cards. */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  sharedImage = true,
}: {
  title: string;
  description: string;
  /** The page's path, starting with "/" ("/" for the home page). Used for the canonical URL. */
  path: string;
  type?: "website" | "article";
  /** Use the site's shared social image (app/opengraph-image.tsx). Pass false where the page has an opengraph-image of its own. */
  sharedImage?: boolean;
}): Metadata {
  const fullTitle = title === defaultTitle ? title : `${title} | ${siteName}`;
  return {
    title: title === defaultTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    // a page that sets its own openGraph does not inherit the file-based image of the root, so it is named here
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName,
      type,
      locale: "en_GB",
      ...(sharedImage ? { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${siteName}: software engineering, AI and digital products` }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(sharedImage ? { images: ["/twitter-image"] } : {}),
    },
  };
}

/** Absolute URL for a path. */
export const absoluteUrl = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;

/* ---------------------------------------------------------------------------------------------------------------- */
/* Structured data (schema.org JSON-LD). Only facts that the site itself states, and contact fields only when set.     */
/* ---------------------------------------------------------------------------------------------------------------- */

export function organizationJsonLd() {
  const sameAs = Object.values(company.social).filter((v): v is string => !!v);
  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: company.name,
    legalName: company.legalName,
    url: siteUrl,
    logo: `${siteUrl}/brand/avenstack-mark.png`,
    description: company.description,
    slogan: company.positioning,
    areaServed: markets.map((name) => ({ "@type": "Country", name })),
    ...(company.email ? { email: company.email } : {}),
    ...(company.phone ? { telephone: company.phone } : {}),
    ...(company.location ? { address: { "@type": "PostalAddress", addressLocality: company.location } } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(company.email || company.phone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            ...(company.email ? { email: company.email } : {}),
            ...(phoneHref && company.phone ? { telephone: company.phone } : {}),
            availableLanguage: "English",
          },
        }
      : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: company.name,
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd(s: { name: string; description: string; path: string }) {
  return {
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: absoluteUrl(s.path),
    serviceType: s.name,
    provider: { "@id": `${siteUrl}/#organization` },
  };
}

/** Wraps nodes in one @graph document. */
export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
