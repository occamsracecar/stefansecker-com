"use client";

import type { FormEvent } from "react";

import { CONTACT_EMAIL } from "@/lib/site";

/**
 * Lightweight contact form that opens the user’s mail client with a prefilled message (no backend required).
 */
export function ContactForm() {
  /**
   * Serializes the form into a `mailto:` URL so visitors can send email using their default client.
   */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const subject = encodeURIComponent(
      `Website inquiry${name ? ` from ${name}` : ""}`,
    );
    const body = encodeURIComponent(
      [`Name: ${name || "(not provided)"}`, `Email: ${email || "(not provided)"}`, "", message].join(
        "\n",
      ),
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl space-y-5 rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_14%,transparent)] bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] p-6 sm:p-8"
    >
      <div>
        <label htmlFor="contact-name" className="text-sm font-semibold text-[var(--foreground)]">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          className="mt-2 w-full rounded-xl border border-[color-mix(in_oklab,var(--foreground)_18%,transparent)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] outline-none ring-[var(--accent)] transition-shadow focus:ring-2"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="text-sm font-semibold text-[var(--foreground)]">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="mt-2 w-full rounded-xl border border-[color-mix(in_oklab,var(--foreground)_18%,transparent)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] outline-none ring-[var(--accent)] transition-shadow focus:ring-2"
          placeholder="you@company.com"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="text-sm font-semibold text-[var(--foreground)]">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          className="mt-2 w-full resize-y rounded-xl border border-[color-mix(in_oklab,var(--foreground)_18%,transparent)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] outline-none ring-[var(--accent)] transition-shadow focus:ring-2"
          placeholder="What are you trying to figure out?"
        />
      </div>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-foreground)] shadow-sm transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-md sm:w-auto"
      >
        Email Stefan
      </button>
      <p className="text-xs leading-relaxed text-[color-mix(in_oklab,var(--foreground)_55%,transparent)]">
        This opens your email app with a draft to {CONTACT_EMAIL}. For spam protection and automation, you can
        later swap this form to a provider (Formspree, server action, etc.) without changing the page layout.
      </p>
    </form>
  );
}
