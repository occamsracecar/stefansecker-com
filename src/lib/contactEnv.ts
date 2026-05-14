/** Returns a trimmed non-empty env value, or `undefined` if missing or blank. */
function pickEnv(name: string): string | undefined {
  const raw = process.env[name];
  if (raw == null) return undefined;
  const t = raw.trim();
  return t.length > 0 ? t : undefined;
}

/**
 * Reads Resend-related environment variables at request time.
 * Uses bracket access on `process.env` so values are not inlined as `undefined` at build time.
 * Trims values so accidental spaces in `.env.local` do not break sending.
 */
export function getResendEnv(): {
  apiKey: string | undefined;
  to: string | undefined;
  from: string | undefined;
} {
  return {
    apiKey: pickEnv("RESEND_API_KEY"),
    to: pickEnv("CONTACT_TO_EMAIL"),
    from: pickEnv("CONTACT_FROM_EMAIL"),
  };
}

/**
 * Returns true when all variables required to send mail via Resend are non-empty.
 */
export function isResendFullyConfigured(): boolean {
  const { apiKey, to, from } = getResendEnv();
  return Boolean(apiKey && to && from);
}
