"use client";

/** The last resort: if the root layout itself fails there is no stylesheet, so this page carries its own minimal styles. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#ffffff", color: "#0d1a33", fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
        <main style={{ maxWidth: "34rem" }}>
          <h1 style={{ fontSize: "2rem", margin: "0 0 1rem" }}>Something went wrong.</h1>
          <p style={{ lineHeight: 1.6, color: "#3f4e69" }}>The page could not be loaded. Please try again in a moment.</p>
          <button type="button" onClick={() => reset()} style={{ marginTop: "1rem", padding: ".8rem 1.4rem", border: 0, borderRadius: 10, background: "#0d1a33", color: "#ffffff", fontWeight: 600, fontSize: "1rem", cursor: "pointer" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
