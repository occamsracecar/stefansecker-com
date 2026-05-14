"use client";

import { Loader2 } from "lucide-react";
import { useCallback, useState } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

type ContactFormProps = {
  /** Optional public address for fallback copy (e.g. `NEXT_PUBLIC_CONTACT_EMAIL`). */
  fallbackEmail?: string;
};

const fieldClass =
  "mt-2 w-full rounded-md border border-white/10 bg-white/[0.04] px-4 py-3 text-fg placeholder:text-faint outline-none transition focus:border-accent/80 focus:ring-1 focus:ring-accent/30";

/**
 * Contact form (name, email, message) posting to `/api/contact`.
 */
export function ContactForm({ fallbackEmail }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Partial<
    Record<"name" | "email" | "message", string>
  >>({});
  const [devPreview, setDevPreview] = useState(false);
  const [errorDetails, setErrorDetails] = useState<string | null>(null);

  const onSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setStatus("submitting");
      setErrorMessage(null);
      setErrorDetails(null);
      setFieldErrors({});
      setDevPreview(false);

      const form = e.currentTarget;
      const fd = new FormData(form);
      const name = String(fd.get("name") ?? "").trim();
      const email = String(fd.get("email") ?? "").trim();
      const message = String(fd.get("message") ?? "").trim();
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          field?: string;
          message?: string;
          devPreview?: boolean;
          code?: string;
          details?: string;
        };

        if (!res.ok || !data.ok) {
          if (data.field === "name" || data.field === "email" || data.field === "message") {
            setFieldErrors({ [data.field]: data.error ?? "Invalid value." });
          }
          setErrorMessage(
            data.error ??
              (data.code === "NOT_CONFIGURED"
                ? "This form is not set up to send email yet."
                : "Something went wrong."),
          );
          setErrorDetails(typeof data.details === "string" ? data.details : null);
          setStatus("error");
          return;
        }

        if (data.devPreview) setDevPreview(true);
        setStatus("success");
        form.reset();
      } catch {
        setErrorMessage("Network error. Check your connection and try again.");
        setStatus("error");
      }
    },
    [],
  );

  if (status === "success") {
    return (
      <div
        className="rounded-xl border border-white/10 bg-white/[0.06] px-6 py-8 text-fg backdrop-blur-sm"
        role="status"
      >
        <p className="text-lg font-semibold">Thank you!</p>
        {devPreview ? (
          <p className="mt-3 text-sm text-muted">
            Local development: email was not sent. Put real values in{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">.env.local</code>{" "}
            (save the file to disk), then stop and restart{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">npm run dev</code>.{" "}
            <span className="text-faint">
              In dev you can open{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">/api/contact</code> in the
              browser to see which variables are still empty.
            </span>
          </p>
        ) : (
          <p className="mt-3 text-sm text-muted">
            Your message was sent. I will get back to you as soon as I can.
          </p>
        )}
        <button
          className="mt-6 text-sm font-semibold text-fg underline-offset-2 transition hover:opacity-80"
          onClick={() => {
            setStatus("idle");
            setDevPreview(false);
          }}
          type="button"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="relative space-y-6" noValidate onSubmit={onSubmit}>
      <div>
        <label className="block text-sm font-medium text-muted" htmlFor="contact-name">
          Name <span className="text-red-400">*</span>
        </label>
        <input
          autoComplete="name"
          className={fieldClass}
          id="contact-name"
          name="name"
          required
          type="text"
        />
        {fieldErrors.name ? (
          <p className="mt-1.5 text-sm text-red-400" role="alert">
            {fieldErrors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label className="block text-sm font-medium text-muted" htmlFor="contact-email">
          Email <span className="text-red-400">*</span>
        </label>
        <input
          autoComplete="email"
          className={fieldClass}
          id="contact-email"
          name="email"
          required
          type="email"
        />
        {fieldErrors.email ? (
          <p className="mt-1.5 text-sm text-red-400" role="alert">
            {fieldErrors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label className="block text-sm font-medium text-muted" htmlFor="contact-message">
          Message <span className="text-red-400">*</span>
        </label>
        <textarea className={`${fieldClass} min-h-[160px] resize-y`} id="contact-message" name="message" required rows={6} />
        {fieldErrors.message ? (
          <p className="mt-1.5 text-sm text-red-400" role="alert">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {errorMessage ? (
        <div
          className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
          role="alert"
        >
          <p>{errorMessage}</p>
          {errorDetails ? (
            <p className="mt-2 border-t border-red-500/20 pt-2 font-mono text-xs text-red-100/90">{errorDetails}</p>
          ) : null}
          {fallbackEmail ? (
            <p className="mt-2 text-muted">
              You can also email{" "}
              <a className="font-semibold text-fg underline" href={`mailto:${fallbackEmail}`}>
                {fallbackEmail}
              </a>
              .
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <button
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-8 py-2.5 text-sm font-semibold text-zinc-950 shadow-md shadow-accent/25 transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
          disabled={status === "submitting"}
          type="submit"
        >
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden className="mr-2 size-4 animate-spin" />
              Sending…
            </>
          ) : (
            "SEND"
          )}
        </button>
      </div>
    </form>
  );
}
