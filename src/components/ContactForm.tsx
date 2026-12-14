"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type Labels = {
  nameLabel: string;
  emailLabel: string;
  roleLabel: string;
  roleParent: string;
  roleSchool: string;
  roleOther: string;
  messageLabel: string;
  requiredNote: string;
  send: string;
  sending: string;
  success: string;
  error: string;
  notConnected: string;
  emailSubject: string;
};

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "mt-2 block w-full rounded-xl border-2 border-navy/55 bg-white px-4 py-3 text-base text-navy disabled:cursor-not-allowed disabled:bg-paper";

/**
 * Contact form that sends messages through Formspree (formspree.io).
 * No server needed. If no Formspree ID is set in config/site.ts, the form is
 * shown but turned off, with a note asking people to email instead.
 */
export function ContactForm({
  formspreeId,
  labels,
  locale,
}: {
  formspreeId: string;
  labels: Labels;
  locale: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const roleRef = useRef<HTMLSelectElement>(null);
  const connected = formspreeId.trim().length > 0;

  // Links like /contact/?topic=school pre-select "Teacher, school, or community group".
  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic");
    if (roleRef.current && (topic === "school" || topic === "parent" || topic === "other")) {
      roleRef.current.value = topic;
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!connected) return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      action={connected ? `https://formspree.io/f/${formspreeId}` : undefined}
      method="POST"
      className="space-y-5"
    >
      {!connected && (
        <p className="rounded-xl bg-sky-tint p-4 font-semibold [overflow-wrap:anywhere]">
          {labels.notConnected}
        </p>
      )}

      <fieldset disabled={!connected || status === "sending"} className="space-y-6">
        <p className="text-navy/80">{labels.requiredNote}</p>

        <div>
          <label htmlFor="contact-name" className="font-semibold">
            {labels.nameLabel}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="font-semibold">
            {labels.emailLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="contact-role" className="font-semibold">
            {labels.roleLabel}
          </label>
          <select
            id="contact-role"
            name="role"
            required
            defaultValue="parent"
            ref={roleRef}
            className={fieldClass}
          >
            <option value="parent">{labels.roleParent}</option>
            <option value="school">{labels.roleSchool}</option>
            <option value="other">{labels.roleOther}</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="font-semibold">
            {labels.messageLabel}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            className={fieldClass}
          />
        </div>

        {/* Hidden fields: email subject, site language, and a trap for spam bots. */}
        <input type="hidden" name="_subject" value={labels.emailSubject} />
        <input type="hidden" name="language" value={locale} />
        <div className="hidden" aria-hidden="true">
          <label>
            Leave this empty
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-13 w-full items-center justify-center rounded-full bg-orange px-8 py-3 font-semibold text-navy transition duration-200 enabled:shadow-card enabled:hover:shadow-lift enabled:hover:brightness-105 disabled:cursor-not-allowed disabled:border-2 disabled:border-dashed disabled:border-navy/55 disabled:bg-transparent sm:w-auto"
        >
          {status === "sending" ? labels.sending : labels.send}
        </button>
      </fieldset>

      <div aria-live="polite" role="status">
        {status === "sent" && (
          <p className="rounded-xl bg-sky-tint p-4 font-semibold">{labels.success}</p>
        )}
        {status === "error" && (
          <p className="rounded-xl border-2 border-orange bg-orange-tint p-4 font-semibold [overflow-wrap:anywhere]">
            {labels.error}
          </p>
        )}
      </div>
    </form>
  );
}
