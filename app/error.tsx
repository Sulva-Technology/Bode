"use client";

import { useEffect } from "react";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Page error", error.digest ?? error.name);
  }, [error]);

  return (
    <section aria-labelledby="error-title" className="flex min-h-svh items-center pb-16 pt-[calc(var(--header-h)+3rem)]">
      <Container>
        <Label className="mb-8">TECHNICAL DIFFICULTIES</Label>
        <h1 id="error-title" className="max-w-[16ch] font-display text-display-l">
          Something went wrong on our side.
        </h1>
        <p className="mt-8 max-w-[44ch] text-lead text-muted">
          Try again in a moment. If it keeps happening, message me on WhatsApp and I&apos;ll help directly.
        </p>
        <div className="mt-10 flex flex-col gap-3 md:flex-row">
          <Button onClick={reset} icon="arrow-right">
            Try again
          </Button>
          <Button href="/" variant="secondary">
            Go home
          </Button>
          <Button href={whatsappUrl()} external variant="text" icon="whatsapp" iconPosition="start">
            WhatsApp
          </Button>
        </div>
      </Container>
    </section>
  );
}
