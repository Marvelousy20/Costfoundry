"use client";

import { enquiryCategories } from "@/content/contact";
import { ErrorState } from "@/components/ui/error-state";
import { validateContact, type ContactErrors } from "@/lib/domain/contact";
import { useId, useState, type FormEvent } from "react";

type Result =
  | { ok: true; reference: string }
  | { ok: false; formError: string; fieldErrors?: ContactErrors };

export function ContactForm({ canSave, destination }: { canSave: boolean; destination: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formError, setFormError] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState("");
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const formErrorId = useId();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave || submitting) return;
    const draft = { name, email, phone, category, message };
    const nextErrors = validateContact(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError("Check the highlighted fields before sending.");
      setStatus("Check the highlighted fields before sending.");
      return;
    }
    setSubmitting(true);
    setFormError("");
    setStatus("Sending the enquiry.");
    const form = event.currentTarget;
    const company = String(new FormData(form).get("company") ?? "");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft, company, idempotencyKey }),
      });
      const result = (await response.json()) as Result;
      if (result.ok) {
        setReference(result.reference);
        setStatus(`Enquiry ${result.reference} saved.`);
        return;
      }
      setErrors(result.fieldErrors ?? {});
      setFormError(result.formError);
      setStatus(result.formError);
    } catch {
      const failure = "The enquiry was not saved. Your message is still in the form.";
      setFormError(failure);
      setStatus(failure);
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) {
    return (
      <div className="sheet p-6 md:p-8" role="status">
        <p className="eyebrow">Enquiry {reference}</p>
        <h2 className="mt-3 text-3xl">Your enquiry has been received.</h2>
        <p className="mt-4">
          It is held for {destination}. Keep this reference. A reply will be sent to the email address you entered. This page does not promise how soon that reply will arrive, and it does not start a review or a charge.
        </p>
        <p className="meta mt-4">If you want a quotation or an active build reviewed, send the documents from the review form.</p>
      </div>
    );
  }

  return (
    <form className="sheet relative p-6 md:p-8" onSubmit={onSubmit} noValidate>
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
      <h2 className="text-3xl">Send an enquiry</h2>
      <p className="mt-2 mb-0">
        To{" "}
        <a className="underline underline-offset-4" href={`mailto:${destination}`}>
          {destination}
        </a>
      </p>
      <p className="meta mt-2">
        {canSave
          ? "The enquiry is saved when this form confirms a reference. Nothing is sent before that."
          : "This form cannot save an enquiry on this server."}
      </p>
      {formError ? (
        <div className="mt-4">
          <ErrorState title="Nothing was saved">
            <p id={formErrorId} className="m-0">
              {formError}
            </p>
          </ErrorState>
        </div>
      ) : null}
      <div className="mt-6 grid gap-5">
        <label className="field">
          <span>Full name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
          />
          <FieldError message={errors.name} />
        </label>
        <label className="field">
          <span>Email address</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            inputMode="email"
            required
            aria-invalid={errors.email ? true : undefined}
          />
          <FieldError message={errors.email} />
        </label>
        <label className="field">
          <span>Phone number, optional</span>
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            autoComplete="tel"
            inputMode="tel"
            aria-invalid={errors.phone ? true : undefined}
          />
          <FieldError message={errors.phone} />
        </label>
        <label className="field">
          <span>Enquiry category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
            aria-invalid={errors.category ? true : undefined}
          >
            <option value="">Select a category</option>
            {enquiryCategories.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.category} />
        </label>
        <label className="field">
          <span>Message</span>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
            aria-invalid={errors.message ? true : undefined}
          />
          <FieldError message={errors.message} />
        </label>
        <p className="sr-only" aria-hidden="true">
          <label>
            Company
            <input name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </p>
        <button type="submit" className="button button-primary" disabled={!canSave || submitting}>
          {submitting ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <span className="field-error">{message}</span>;
}
