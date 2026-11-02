"use client";

import { useRef, useState } from "react";
import { trackConversion } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

const TOPICS = [
  "Operations Management",
  "Customer Success & Client Experience",
  "Process Improvement & SOPs",
  "CRM, Reporting & Workflows",
  "E-commerce Operations",
  "Fractional / Ongoing Partnership",
];

const ENGAGEMENTS = ["Not sure yet", "Project-based", "Monthly retainer", "Fractional partnership"];

/* Ranges, not a price list: it lets the reply be specific about scope. */
const BUDGETS = ["Not sure yet", "Under US$2,000", "US$2,000 to 5,000", "US$5,000 to 10,000", "US$10,000+", "Monthly retainer budget"];

const inputClass =
  "w-full min-w-0 rounded-lg border border-[var(--border)] bg-white px-4 py-3 [&:not(textarea)]:h-12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum";

export function ContactForm({ email }: { email: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: Record<string, string>;
      };

      if (data.ok) {
        setStatus("success");
        setMessage(data.message ?? "Thanks, your message is on its way.");
        trackConversion("contact_form_submit", { topic: String(new FormData(form).get("topic") ?? "") });
        form.reset();
        return;
      }

      setStatus("error");
      setErrors(data.errors ?? {});
      setMessage(data.message ?? `Something went wrong. Please email ${email} directly.`);
    } catch {
      setStatus("error");
      setMessage(`Your message could not be sent. Please email ${email} directly.`);
    }
  }

  function fieldError(key: string) {
    const error = errors[key];
    if (!error) return null;
    return (
      <span id={`${key}-error`} className="type-fine font-medium text-coral-deep">
        {error}
      </span>
    );
  }

  function a11y(key: string) {
    return errors[key]
      ? ({ "aria-invalid": true, "aria-describedby": `${key}-error` } as const)
      : ({} as const);
  }

  if (status === "success") {
    return (
      <div className="surface grid content-start gap-4 p-6" role="status" aria-live="polite">
        <p className="eyebrow text-teal-deep">Message sent</p>
        <h2 className="type-subsection-title">Thanks, that came through.</h2>
        <p className="type-card-body text-muted">{message}</p>
        <p className="type-card-body text-muted">
          If it is urgent, you can also reach me at{" "}
          <a href={`mailto:${email}`} className="prose-link">
            {email}
          </a>
          .
        </p>
        <button
          type="button"
          className="button button-secondary justify-self-start"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="surface grid min-w-0 grid-cols-1 gap-5 p-6" noValidate>
      <input
        type="text"
        id="company_hp"
        name="company_hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label htmlFor="name" className="type-card-body grid min-w-0 gap-2 font-semibold">
          Full name
          <input id="name" name="name" required autoComplete="name" className={inputClass} {...a11y("name")} />
          {fieldError("name")}
        </label>
        <label htmlFor="email" className="type-card-body grid min-w-0 gap-2 font-semibold">
          Email address
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} {...a11y("email")} />
          {fieldError("email")}
        </label>
        <label htmlFor="company" className="type-card-body grid min-w-0 gap-2 font-semibold">
          Company / business
          <input id="company" name="company" autoComplete="organization" className={inputClass} {...a11y("company")} />
          {fieldError("company")}
        </label>
        <label htmlFor="website" className="type-card-body grid min-w-0 gap-2 font-semibold">
          Website
          <input id="website" name="website" autoComplete="url" className={inputClass} {...a11y("website")} />
          {fieldError("website")}
        </label>
        <label htmlFor="topic" className="type-card-body grid min-w-0 content-start gap-2 font-semibold">
          What do you need help with?
          <select id="topic" name="topic" required className={inputClass} defaultValue="" {...a11y("topic")}>
            <option value="">Select a focus area</option>
            {TOPICS.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
          {fieldError("topic")}
        </label>
        <label htmlFor="budget" className="type-card-body grid min-w-0 content-start gap-2 font-semibold">
          Engagement type
          <select id="budget" name="budget" className={inputClass} defaultValue="">
            <option value="">Select engagement type</option>
            {ENGAGEMENTS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label htmlFor="budget_range" className="type-card-body grid min-w-0 content-start gap-2 font-semibold sm:col-span-2">
          Budget range <span className="type-fine font-medium text-muted">(optional)</span>
          <select id="budget_range" name="budget_range" className={inputClass} defaultValue="">
            <option value="">Select a range</option>
            {BUDGETS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      <label htmlFor="message" className="type-card-body grid min-w-0 gap-2 font-semibold">
        Message
        <span className="type-fine font-medium text-muted">
          Share the workflow, customer experience, or support issue you want to clean up.
        </span>
        <textarea id="message" name="message" required rows={6} className={inputClass} {...a11y("message")} />
        {fieldError("message")}
      </label>

      <button type="submit" className="button button-primary w-full" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send inquiry"}
      </button>

      <p role="status" aria-live="polite" className="type-fine text-center">
        {status === "error" ? (
          <span className="font-semibold text-coral-deep">{message}</span>
        ) : (
          <span className="text-muted">Your details are only used to respond to your inquiry.</span>
        )}
      </p>
    </form>
  );
}
