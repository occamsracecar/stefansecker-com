import { ContactForm } from "@/components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Any questions? Let me know in the form below.",
};

/**
 * Contact page: headings match `cloned_site/content/contact.html`; form posts to
 * `/api/contact` (Resend when env vars are set; dev logs otherwise).
 */
export default function ContactPage() {
  const fallbackEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || undefined;

  return (
    <div className="mx-auto max-w-3xl px-6 py-24 lg:px-8">
      <h1 className="text-[clamp(2rem,4vw+1rem,2.75rem)] font-bold tracking-[-0.035em] text-fg">
        Any questions?
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">Let me know in the form below</p>

      <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm">
        <ContactForm fallbackEmail={fallbackEmail} />
      </div>
    </div>
  );
}
