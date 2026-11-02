import { NextResponse } from "next/server";
import { contactInfo } from "@/content/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Field = { key: string; label: string; required: boolean; max: number; missing?: string };

const FIELDS: Field[] = [
  { key: "name", label: "Full name", required: true, max: 120, missing: "Enter your name." },
  { key: "email", label: "Email address", required: true, max: 200, missing: "Enter your email address." },
  { key: "company", label: "Company / business", required: false, max: 160 },
  { key: "website", label: "Website", required: false, max: 200 },
  { key: "topic", label: "What do you need help with?", required: true, max: 80, missing: "Choose a focus area." },
  { key: "budget", label: "Engagement type", required: false, max: 80 },
  { key: "budget_range", label: "Budget range", required: false, max: 80 },
  { key: "message", label: "Message", required: true, max: 5000, missing: "Add a short message about what you want to fix." },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* ZeptoMail (Zoho's transactional email service). The host is region-bound to
   wherever the ZeptoMail account lives: .com (US), .eu, .in, .com.au, .jp, .ca,
   .sa. Set ZEPTOMAIL_API_URL if the account is not on the US data centre. */
const ZEPTOMAIL_DEFAULT_URL = "https://api.zeptomail.com/v1.1/email";
const ZEPTOMAIL_SEND_PATH = "/v1.1/email";

/**
 * Accept a bare host, an origin or a full endpoint, and fill in what is missing.
 * Zoho's console and docs both name this endpoint as a host, so "api.zeptomail.com"
 * is the natural thing to paste into the variable, and fetch then rejects it with
 * an Invalid URL that says nothing about which setting caused it.
 */
function resolveZeptoUrl(raw: string | undefined) {
  const value = raw?.trim();
  if (!value) return ZEPTOMAIL_DEFAULT_URL;
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    if (url.pathname === "" || url.pathname === "/") url.pathname = ZEPTOMAIL_SEND_PATH;
    return url.toString();
  } catch {
    console.error(
      `[contact] ZEPTOMAIL_API_URL is not a usable URL (${value}); falling back to ${ZEPTOMAIL_DEFAULT_URL}.`,
    );
    return ZEPTOMAIL_DEFAULT_URL;
  }
}

const ZEPTOMAIL_API_URL = resolveZeptoUrl(process.env.ZEPTOMAIL_API_URL);

/**
 * ZeptoMail authenticates with `Authorization: Zoho-enczapikey <token>`, but the
 * Send Mail Token its console hands you usually already carries that prefix. Both
 * forms are accepted here, because pasting the console value verbatim and ending
 * up with the prefix twice is the single most common way this integration fails.
 */
function normalizeZeptoToken(raw: string | undefined) {
  const token = raw?.trim();
  if (!token) return "";
  return /^Zoho-enczapikey\s/i.test(token) ? token.replace(/^Zoho-enczapikey\s+/i, "Zoho-enczapikey ") : `Zoho-enczapikey ${token}`;
}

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
      errors[field.key] = field.missing ?? `${field.label} is required.`;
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

  const token = normalizeZeptoToken(process.env.ZEPTOMAIL_TOKEN);
  const to = process.env.CONTACT_TO_EMAIL || contactInfo.email;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!token || !from) {
    console.error("[contact] ZEPTOMAIL_TOKEN or CONTACT_FROM_EMAIL is not configured; enquiry not delivered.");
    return NextResponse.json(
      {
        ok: false,
        message: `The form is not connected to email delivery yet. Please email ${to} directly. Your message has not been sent.`,
      },
      { status: 503 },
    );
  }

  const lines = FIELDS.map((field) => `${field.label}: ${values[field.key] || "(not provided)"}`).join("\n");
  // Header-style injection is not possible through a JSON body, but a newline in
  // the name would still produce a mangled subject line in the inbox.
  const subject = `Website enquiry from ${values.name}${values.company ? ` (${values.company})` : ""}`
    .replace(/[\r\n]+/g, " ")
    .slice(0, 200);

  try {
    const response = await fetch(ZEPTOMAIL_API_URL, {
      method: "POST",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        from: { address: from, name: "jeselcura.me" },
        to: [{ email_address: { address: to, name: contactInfo.name } }],
        // Replies go to the enquirer, so hitting reply in the inbox just works.
        reply_to: [{ address: values.email, name: values.name }],
        subject,
        textbody: `${lines}\n\n---\nSent from the jeselcura.me contact form.`,
      }),
    });

    if (!response.ok) {
      // ZeptoMail returns a JSON error body naming the offending field. Log it
      // whole: a misconfigured sender domain or token is otherwise invisible.
      const detail = await response.text();
      console.error(`[contact] ZeptoMail responded ${response.status}: ${detail}`);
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
