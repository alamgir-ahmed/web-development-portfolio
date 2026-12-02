"use client";

import { useId, useRef, useState } from "react";
import { enquiryTopics, type EnquiryField, type EnquiryTopic, LIMITS, validateEnquiry } from "@/lib/validation";

type Props = {
  /** Listing reference and headline, when the enquiry is about one property. */
  listing?: { id: string; headline: string };
  defaultTopic?: EnquiryTopic;
  submitLabel?: string;
};

type Status = { state: "idle" | "submitting" } | { state: "success"; reference: string } | { state: "error"; message: string };

const inputClass =
  "w-full rounded-lg border bg-white px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-slate/70 aria-[invalid=true]:border-terracotta aria-[invalid=true]:bg-[#fdf3ef]";

/**
 * Enquiry form with the same validation in the browser and on the server.
 * Errors are shown next to each field and announced to screen readers; the
 * first invalid field receives focus.
 */
export function EnquiryForm({ listing, defaultTopic = "viewing", submitLabel = "Send enquiry" }: Props) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<EnquiryField, string>>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const id = (field: string) => `${uid}-${field}`;

  const focusFirstError = (fieldErrors: Partial<Record<EnquiryField, string>>) => {
    const order: EnquiryField[] = ["name", "email", "phone", "topic", "message"];
    const first = order.find((field) => fieldErrors[field]);
    // Wait one tick so the field's error message is rendered before focus lands on it.
    if (first) setTimeout(() => formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(first))}`)?.focus(), 0);
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const result = validateEnquiry(fields);
    if (!result.ok) {
      setErrors(result.errors);
      focusFirstError(result.errors);
      return;
    }
    setErrors({});
    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, company: fields.company ?? "" }),
      });
      const data = (await response.json()) as { ok: boolean; reference?: string; errors?: typeof errors; error?: string };
      if (response.ok && data.ok && data.reference) {
        setStatus({ state: "success", reference: data.reference });
        return;
      }
      if (data.errors) {
        setErrors(data.errors);
        focusFirstError(data.errors);
        setStatus({ state: "idle" });
        return;
      }
      setStatus({ state: "error", message: data.error ?? "Something went wrong. Please try again." });
    } catch {
      setStatus({ state: "error", message: "We couldn't reach the server. Please check your connection and try again." });
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" className="rounded-card border border-sea/30 bg-[#eef6f5] p-6">
        <p className="font-display text-xl font-semibold text-ink">Thank you — your enquiry was received.</p>
        <p className="mt-2 text-sm text-slate">
          Reference: <strong className="text-ink">{status.reference}</strong>
        </p>
        <p className="mt-3 text-sm text-slate">
          <strong>Demo only:</strong> this is a fictional portfolio website. Your details were checked by the server but were not
          stored or sent to anyone.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-4 text-sm font-semibold text-terracotta underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const describedBy = (field: EnquiryField, hint?: string) =>
    [errors[field] ? id(`${field}-error`) : null, hint ?? null].filter(Boolean).join(" ") || undefined;

  const fieldError = (field: EnquiryField) =>
    errors[field] ? (
      <p id={id(`${field}-error`)} className="mt-1.5 text-sm font-semibold text-terracotta">
        {errors[field]}
      </p>
    ) : null;

  const defaultMessage = listing ? `Hello, I'm interested in "${listing.headline}" (${listing.id}). ` : "";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-4" aria-describedby={id("required-note")}>
      {listing && <input type="hidden" name="listingId" value={listing.id} />}

      {/* Spam trap: hidden from people and screen readers; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("company")}>Company</label>
        <input id={id("company")} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p id={id("required-note")} className="text-xs text-slate">
        Fields marked * are required.
      </p>

      <div>
        <label htmlFor={id("name")} className="mb-1.5 block text-sm font-semibold">
          Your name *
        </label>
        <input
          id={id("name")}
          name="name"
          autoComplete="name"
          maxLength={LIMITS.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy("name")}
          className={`${inputClass} border-line`}
        />
        {fieldError("name")}
      </div>

      <div>
        <label htmlFor={id("email")} className="mb-1.5 block text-sm font-semibold">
          Email *
        </label>
        <input
          id={id("email")}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={LIMITS.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy("email")}
          className={`${inputClass} border-line`}
        />
        {fieldError("email")}
      </div>

      <div>
        <label htmlFor={id("phone")} className="mb-1.5 block text-sm font-semibold">
          Phone <span className="font-normal text-slate">(optional, with country code)</span>
        </label>
        <input
          id={id("phone")}
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={LIMITS.phone}
          placeholder="+60 12 345 6789"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={describedBy("phone")}
          className={`${inputClass} border-line`}
        />
        {fieldError("phone")}
      </div>

      <div>
        <label htmlFor={id("topic")} className="mb-1.5 block text-sm font-semibold">
          What is your enquiry about? *
        </label>
        <select
          id={id("topic")}
          name="topic"
          defaultValue={defaultTopic}
          aria-invalid={Boolean(errors.topic)}
          aria-describedby={describedBy("topic")}
          className={`${inputClass} border-line`}
        >
          {enquiryTopics.map((topic) => (
            <option key={topic.value} value={topic.value}>
              {topic.label}
            </option>
          ))}
        </select>
        {fieldError("topic")}
      </div>

      <div>
        <label htmlFor={id("message")} className="mb-1.5 block text-sm font-semibold">
          Message *
        </label>
        <textarea
          id={id("message")}
          name="message"
          rows={5}
          maxLength={LIMITS.message}
          defaultValue={defaultMessage}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
          className={`${inputClass} border-line`}
        />
        {fieldError("message")}
      </div>

      {status.state === "error" && (
        <p role="alert" className="rounded-lg bg-[#fdf3ef] px-4 py-3 text-sm font-semibold text-terracotta">
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={status.state === "submitting"}
        className="rounded-full bg-terracotta px-6 py-3 font-semibold text-white transition-colors hover:bg-terracotta-dark disabled:cursor-wait disabled:opacity-70"
      >
        {status.state === "submitting" ? "Sending…" : submitLabel}
      </button>
      <p className="text-xs text-slate">Demo form: details are checked but never stored or sent.</p>
    </form>
  );
}
