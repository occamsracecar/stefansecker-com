import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { SITE_BRAND } from "@/lib/site";

/**
 * SEO metadata for the contact route (mirrors the legacy “Any questions?” page intent).
 */
export const metadata: Metadata = {
  title: "Contact",
  description: `Reach out for strategic growth advice — ${SITE_BRAND}.`,
  alternates: { canonical: "/contact" },
};

/**
 * Contact page providing the legacy headline plus a mailto-backed inquiry form.
 */
export default function ContactPage() {
  return (
    <main id="main-content" className="flex-1">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="font-serif text-4xl font-medium tracking-tight text-[var(--foreground)] sm:text-5xl">
          Any questions?
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,transparent)]">
          Let me know in the form below.
        </p>

        <div className="mt-12">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
