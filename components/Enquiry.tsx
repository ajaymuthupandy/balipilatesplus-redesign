"use client";

import { useId, useState } from "react";
import { mailtoLink, whatsappLink } from "@/lib/site";

const topics = [
  "My first studio class",
  "A private session",
  "A group of more than 5",
  "An injury or pregnancy",
  "Live online classes",
  "Online programs",
  "A gift voucher",
  "Something else",
];

type Errors = Partial<Record<"name" | "topic" | "message", string>>;

/**
 * There is no form backend, so the enquiry is written here and handed to
 * WhatsApp or the visitor's email app, ready to send. Nothing is stored.
 */
export function Enquiry() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const date = String(data.get("date") ?? "");
    const message = String(data.get("message") ?? "").trim();
    const via = String(data.get("via") ?? "whatsapp");

    const next: Errors = {};
    if (name.length < 2) next.name = "Please tell us your name.";
    if (!topic) next.topic = "Please choose what your message is about.";
    if (message.length < 10) next.message = "Please write a little more, at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) {
      setSent(null);
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }

    const when = date
      ? `\nPreferred date: ${new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`))}`
      : "";
    const text = `Hello Desa Yogi,\n\n${message}\n\nAbout: ${topic}${when}\n\n${name}`;

    if (via === "email") {
      window.location.href = mailtoLink(`Enquiry: ${topic}`, text);
      setSent("Your email app should open with the message ready to send.");
    } else {
      window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
      setSent("WhatsApp opened in a new tab with your message ready to send.");
    }
  }

  const field =
    "mt-2 block w-full rounded-2xl bg-paper-2 px-4 py-3 text-[1rem] text-ink outline-none ring-2 ring-transparent transition-shadow placeholder:text-muted/70 focus:ring-sage-deep aria-[invalid=true]:ring-[#9b3b2e]";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby={`${id}-how`}>
      <div>
        <label htmlFor={`${id}-name`} className="label">
          Your name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="name"
          className={field}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${id}-name-err` : undefined}
        />
        {errors.name && (
          <p id={`${id}-name-err`} className="mt-1.5 text-small text-[#9b3b2e]">
            {errors.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor={`${id}-topic`} className="label">
          About
        </label>
        <select
          id={`${id}-topic`}
          name="topic"
          defaultValue=""
          className={`${field} appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat`}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%231e2b28' stroke-width='1.6'/%3E%3C/svg%3E\")",
          }}
          aria-invalid={!!errors.topic}
          aria-describedby={errors.topic ? `${id}-topic-err` : undefined}
        >
          <option value="" disabled>
            Choose one
          </option>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {errors.topic && (
          <p id={`${id}-topic-err`} className="mt-1.5 text-small text-[#9b3b2e]">
            {errors.topic}
          </p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-message`} className="label">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          className={`${field} resize-y`}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${id}-message-err` : undefined}
        />
        {errors.message && (
          <p id={`${id}-message-err`} className="mt-1.5 text-small text-[#9b3b2e]">
            {errors.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor={`${id}-date`} className="label">
          Preferred date <span className="text-muted">(optional)</span>
        </label>
        <input id={`${id}-date`} name="date" type="date" className={field} />
      </div>
      <fieldset>
        <legend className="label">Send with</legend>
        <div className="mt-2 flex gap-2">
          {[
            ["whatsapp", "WhatsApp"],
            ["email", "Email"],
          ].map(([value, label]) => (
            <label key={value} className="relative flex-1 cursor-pointer">
              <input type="radio" name="via" value={value} defaultChecked={value === "whatsapp"} className="peer sr-only" />
              <span className="flex min-h-[50px] items-center justify-center rounded-full bg-paper-2 px-4 font-semibold transition-colors peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sage-deep">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button type="submit" className="btn btn-ink">
          Write the message
        </button>
        <p id={`${id}-how`} className="max-w-[44ch] text-small text-muted">
          Opens WhatsApp or your email app with everything filled in. Nothing is sent until you press send there.
        </p>
      </div>
      <p className="text-small font-semibold text-sage-deep sm:col-span-2" role="status" aria-live="polite">
        {sent}
      </p>
    </form>
  );
}
