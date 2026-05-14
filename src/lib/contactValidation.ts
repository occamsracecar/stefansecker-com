/**
 * Server-side validation for `/api/contact` JSON bodies.
 */

export type ValidatedContactPayload = {
  name: string;
  email: string;
  message: string;
};

const MAX_NAME = 200;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 8000;

const EMAIL_RE =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactValidationResult =
  | { ok: true; data: ValidatedContactPayload }
  | { ok: false; error: string; field?: string };

/**
 * Validates and normalizes contact form fields from a parsed JSON body.
 */
export function validateContactPayload(body: unknown): ContactValidationResult {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request body." };
  }
  const o = body as Record<string, unknown>;

  const honeypot =
    typeof o.website === "string" ? o.website.trim() : "";
  if (honeypot.length > 0) {
    return { ok: false, error: "Invalid request." };
  }

  const name = typeof o.name === "string" ? o.name.trim() : "";
  const email = typeof o.email === "string" ? o.email.trim() : "";
  const message = typeof o.message === "string" ? o.message.trim() : "";

  if (!name) {
    return { ok: false, error: "Name is required.", field: "name" };
  }
  if (name.length > MAX_NAME) {
    return { ok: false, error: "Name is too long.", field: "name" };
  }
  if (!email) {
    return { ok: false, error: "Email is required.", field: "email" };
  }
  if (email.length > MAX_EMAIL || !EMAIL_RE.test(email)) {
    return { ok: false, error: "Enter a valid email address.", field: "email" };
  }
  if (!message) {
    return { ok: false, error: "Message is required.", field: "message" };
  }
  if (message.length > MAX_MESSAGE) {
    return { ok: false, error: "Message is too long.", field: "message" };
  }

  return { ok: true, data: { name, email, message } };
}

/**
 * Escapes text for safe inclusion in HTML email bodies.
 */
export function escapeHtmlForEmail(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
