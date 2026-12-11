import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileCta } from "./MobileCta";
import { RevealObserver } from "./RevealObserver";

/** Everything that frames a public page: the skip link, header, footer, the phone call-to-action and the scroll reveals. */
export function SiteChrome({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <MobileCta />
      <RevealObserver />
    </>
  );
}
