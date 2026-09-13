import { NextResponse } from "next/server";
import { contactInfo } from "@/content/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Field = { key: string; label: string; required: boolean; max: number };

const FIELDS: Field[] = [
  { key: "name", label: "Full name", required: true, max: 120 },
  { key: "email", label: "Email address", required: true, max: 200 },
  { key: "company", label: "Company / business", required: false, max: 160 },
  { key: "website", label: "Website", required: false, max: 200 },
  { key: "topic", label: "What do you need help with?", required: true, max: 80 },
  { key: "budget", label: "Engagement type", required: false, max: 80 },
  { key: "message", label: "Message", required: true, max: 5000 },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Best-effort throttle. Serverless instances are reused often enough for this
   to blunt naive floods; it is not a substitute for an edge rate limiter. */
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > RATE_LIMIT_MAX;
}

function readBody(form: FormData) {
  const values: Record<string, string> = {};
  const errors: Record<string, string> = {};

  for (const field of FIELDS) {
    const raw = form.get(field.key);
    const value = typeof raw === "string" ? raw.trim() : "";
    if (field.required && !value) {
      errors[field.key] = `${field.label} is required.`;
    } else if (value.length > field.max) {
      errors[field.key] = `${field.label} must be ${field.max} characters or fewer.`;
    }
    values[field.key] = value;
  }

  if (!errors.email && values.email && !EMAIL_RE.test(values.email)) {
    errors.email = "Enter an email address we can reply to.";
  }
  if (!errors.message && values.message && values.message.length < 10) {
    errors.message = "Add a sentence or two about the workflow you want to clean up.";
  }

  return { values, errors };
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "That is a few messages in quick succession. Try again in a minute." },
      { status: 429 },
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, message: "That submission could not be read." }, { status: 400 });
  }

  // Honeypot: real people never fill this, so accept and discard silently.
  if (typeof form.get("company_hp") === "string" && (form.get("company_hp") as string).trim() !== "") {
    return NextResponse.json({ ok: true, message: "Thanks, your message is on its way." });
  }

  const { values, errors } = readBody(form);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors, message: "Check the highlighted fields." }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || contactInfo.email;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error("[contact] RESEND_API_KEY or CONTACT_FROM_EMAIL is not configured; enquiry not delivered.");
    return NextResponse.json(
      {
        ok: false,
        message: `The form is not connected to email delivery yet. Please email ${to} directly. Your message has not been sent.`,
      },
      { status: 503 },
    );
  }

  const lines = FIELDS.map((field) => `${field.label}: ${values[field.key] || "(not provided)"}`).join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `Website enquiry from ${values.name}${values.company ? ` (${values.company})` : ""}`,
        text: `${lines}\n\n---\nSent from the jeselcura.me contact form.`,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error(`[contact] Resend responded ${response.status}: ${detail}`);
      return NextResponse.json(
        { ok: false, message: `Sending failed. Please email ${to} directly. Your message has not been sent.` },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("[contact] Network error sending enquiry:", error);
    return NextResponse.json(
      { ok: false, message: `Sending failed. Please email ${to} directly. Your message has not been sent.` },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, message: "Thanks, your message is on its way. I usually reply within 1 to 2 business days." });
}
