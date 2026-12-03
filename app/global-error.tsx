"use client";

import { whatsappUrl } from "@/lib/whatsapp";

/** Last-resort screen when the root layout itself fails. Self-contained: its own html, body and inline styles. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const ink = "#10241C";
  const paper = "#F4F1EA";
  const button = {
    display: "inline-block",
    padding: "14px 24px",
    border: `1px solid ${ink}`,
    color: ink,
    background: "transparent",
    font: "500 15px/1.2 system-ui, sans-serif",
    textDecoration: "none",
    cursor: "pointer",
    marginRight: 8,
    marginBottom: 8,
  } as const;
  return (
    <html lang="en-NG">
      <body style={{ margin: 0, minHeight: "100vh", display: "flex", alignItems: "center", background: paper, color: ink, fontFamily: "Georgia, serif" }}>
        <main style={{ padding: "48px 24px", maxWidth: 720 }}>
          <p style={{ font: "500 12px/1.2 ui-monospace, monospace", letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.7 }}>
            TECHNICAL DIFFICULTIES
          </p>
          <h1 style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", lineHeight: 0.95, fontWeight: 400, margin: "24px 0" }}>
            Something went wrong on our side.
          </h1>
          <p style={{ font: "400 18px/1.5 system-ui, sans-serif", opacity: 0.75, marginBottom: 32 }}>
            Please try again. You can also reach us on WhatsApp.
          </p>
          <button type="button" onClick={reset} style={{ ...button, background: ink, color: paper }}>
            Try again
          </button>
          <button type="button" onClick={() => window.location.assign(window.location.origin)} style={button}>
            Go home
          </button>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" style={button}>
            WhatsApp
          </a>
        </main>
      </body>
    </html>
  );
}
