import { getResendEnv, isResendFullyConfigured } from "@/lib/contactEnv";
import {
  escapeHtmlForEmail,
  validateContactPayload,
} from "@/lib/contactValidation";
import { NextResponse } from "next/server";

type ContactJsonResponse =
  | { ok: true; message: string; devPreview?: boolean }
  | { ok: false; error: string; field?: string; code?: string; details?: string };

/**
 * Extracts a short, human-readable line from a Resend error response (JSON or plain text).
 */
function summarizeResendErrorBody(errText: string): string {
  const trimmed = errText.replace(/\s+/g, " ").trim();
  try {
    const j = JSON.parse(errText) as { message?: string; name?: string };
    const line = [j.message, j.name].filter(Boolean).join(" — ");
    if (line) return line.slice(0, 600);
  } catch {
    /* plain text body */
  }
  return trimmed.slice(0, 600);
}

/**
 * Sends a contact notification via the Resend HTTP API when `RESEND_API_KEY`
 * and related env vars are set; otherwise logs in development or returns an error.
 */
async function sendViaResend(params: {
  name: string;
  email: string;
  message: string;
}): Promise<{ ok: true } | { ok: false; status: number; body: ContactJsonResponse }> {
  const { apiKey, to, from } = getResendEnv();

  const html = `
    <p><strong>Name:</strong> ${escapeHtmlForEmail(params.name)}</p>
    <p><strong>Email:</strong> ${escapeHtmlForEmail(params.email)}</p>
    <p><strong>Message:</strong></p>
    <pre style="white-space:pre-wrap;font-family:system-ui,sans-serif">${escapeHtmlForEmail(params.message)}</pre>
  `;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV === "development") {
      console.info("[contact] dev preview (Resend not configured)", {
        ...params,
        message: `${params.message.slice(0, 200)}${params.message.length > 200 ? "…" : ""}`,
      });
      return { ok: true };
    }
    return {
      ok: false,
      status: 503,
      body: {
        ok: false,
        code: "NOT_CONFIGURED",
        error:
          "Contact email is not configured. Set RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL.",
      },
    };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: [params.email],
      subject: `Contact form: ${params.name}`.slice(0, 998),
      html,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error("[contact] Resend error", res.status, errText);
    const isDev = process.env.NODE_ENV === "development";
    const details = isDev ? summarizeResendErrorBody(errText) : undefined;
    return {
      ok: false,
      status: 502,
      body: {
        ok: false,
        code: "RESEND_ERROR",
        error: "Could not send your message. Please try again later.",
        ...(details ? { details } : {}),
      },
    };
  }

  return { ok: true };
}

/**
 * Development-only diagnostic: lists which Resend-related env vars are unset on disk.
 * Never exposes secret values.
 */
export async function GET() {
  if (process.env.NODE_ENV !== "development") {
    return new NextResponse(null, { status: 404 });
  }
  const e = getResendEnv();
  const missing: string[] = [];
  if (!e.apiKey) missing.push("RESEND_API_KEY");
  if (!e.to) missing.push("CONTACT_TO_EMAIL");
  if (!e.from) missing.push("CONTACT_FROM_EMAIL");
  return NextResponse.json({
    ok: true,
    resendConfigured: missing.length === 0,
    missingEnvVars: missing,
    cwd: process.cwd(),
  });
}

/**
 * Accepts JSON `{ name, email, message }` and emails the site owner via Resend.
 */
export async function POST(request: Request) {
  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return NextResponse.json<ContactJsonResponse>(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const validated = validateContactPayload(parsed);
  if (!validated.ok) {
    return NextResponse.json<ContactJsonResponse>(
      { ok: false, error: validated.error, field: validated.field },
      { status: 400 },
    );
  }

  const sent = await sendViaResend(validated.data);
  if (!sent.ok) {
    return NextResponse.json<ContactJsonResponse>(sent.body, { status: sent.status });
  }

  const devPreview =
    process.env.NODE_ENV === "development" && !isResendFullyConfigured();

  return NextResponse.json<ContactJsonResponse>({
    ok: true,
    message: "Thank you!",
    ...(devPreview ? { devPreview: true } : {}),
  });
}
