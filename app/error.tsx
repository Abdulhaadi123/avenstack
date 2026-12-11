"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Shown if a page fails while it is running. It offers a retry and a way home; the error is reported to the console only. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="fatal bg-white" id="main">
      <div className="wrap">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="h1">
          We hit a problem <em>loading this page.</em>
        </h1>
        <p className="lead">It is on our side, not yours. You can try again, or go back to the home page.</p>
        <div className="btn-row">
          <button type="button" className="btn btn-primary btn-lg" onClick={() => reset()}>
            Try again
          </button>
          <Link href="/" className="btn btn-secondary btn-lg">
            Go to the home page
          </Link>
        </div>
      </div>
    </main>
  );
}
