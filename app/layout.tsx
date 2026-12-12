import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { defaultDescription, defaultTitle, graph, organizationJsonLd, siteName, siteUrl, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

/**
 * Geist (Sans for text, Mono for small labels), both variable fonts under the SIL Open Font License. They live in the
 * repository (app/fonts), so the build needs no network and there is no third-party request at runtime. next/font adds a
 * size-matched fallback so the swap does not move the text.
 */
const sans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});
const mono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: `%s | ${siteName}` },
  description: defaultDescription,
  applicationName: siteName,
  alternates: { canonical: "/" },
  openGraph: { siteName, type: "website", locale: "en_GB", url: "/", title: defaultTitle, description: defaultDescription },
  twitter: { card: "summary_large_image", title: defaultTitle, description: defaultDescription },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1f3d",
  colorScheme: "light",
};

/**
 * Runs before the first paint: marks the page as script-enabled (so scroll reveals may hide things) and sets a fail-safe,
 * so that if the reveal script never starts, nothing is left invisible.
 */
const headScript = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.dataset.revealReady)d.classList.add('reveal-failsafe')},4500)})();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // suppressHydrationWarning: the head script adds classes to <html> before React hydrates
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        <JsonLd data={graph(organizationJsonLd(), websiteJsonLd())} />
      </head>
      <body>{children}</body>
    </html>
  );
}
