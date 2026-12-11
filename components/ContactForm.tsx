"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { budgetOptions, intents, limits, serviceOptions, timelineOptions, validateInquiry, type FieldErrors, type IntentKey } from "@/lib/inquiry";
import { Icon } from "./Icon";

type Status = "idle" | "sending" | "sent" | "error";

const fieldOrder = ["name", "email", "company", "service", "budget", "timeline", "message", "availability"] as const;

/**
 * The inquiry form. It validates in the browser to guide the visitor, posts to /api/inquiry (which validates again and
 * delivers), and only reports success once the server says the message was accepted. Errors are announced and tied to their
 * fields; the first invalid field takes focus. "website" is a honeypot that real visitors never see.
 */
export function ContactForm({
  initialIntent,
  initialService,
  initialBudget,
  contactEmail,
}: {
  initialIntent: IntentKey;
  initialService: string;
  initialBudget: string;
  contactEmail: string | null;
}) {
  const [intent, setIntent] = useState<IntentKey>(initialIntent);
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [length, setLength] = useState(0);
  const [sentTo, setSentTo] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const shownAt = useRef(0);
  const meta = intents.find((i) => i.key === intent) ?? intents[0];

  // when the form appeared: a script that posts it within a second or two is not a person
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  function focusFirst(e: FieldErrors) {
    const first = fieldOrder.find((k) => e[k]);
    if (!first || !form.current) return;
    const el = form.current.elements.namedItem(first);
    const target = el instanceof RadioNodeList ? (el[0] as HTMLElement) : (el as HTMLElement | null);
    target?.focus();
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "sending") return;
    const data = new FormData(ev.currentTarget);
    const text = (k: string) => String(data.get(k) ?? "").trim();
    const payload = {
      name: text("name"),
      email: text("email"),
      company: text("company"),
      service: text("service"),
      budget: text("budget"),
      timeline: text("timeline"),
      message: text("message"),
      availability: text("availability"),
      intent,
      website: text("website"),
      elapsed: Date.now() - shownAt.current,
    };

    const found = validateInquiry(payload);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      setServerMessage("Please check the highlighted fields.");
      focusFirst(found);
      return;
    }

    setStatus("sending");
    setServerMessage("");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; fieldErrors?: FieldErrors };
      if (!res.ok || !json.ok) {
        setStatus("error");
        setServerMessage(json.message || "Something went wrong. Please try again.");
        if (json.fieldErrors) {
          setErrors(json.fieldErrors);
          focusFirst(json.fieldErrors);
        }
        return;
      }
      setSentTo(payload.email);
      setStatus("sent");
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage(`We could not send your message. Please check your connection and try again${contactEmail ? `, or email us at ${contactEmail}` : ""}.`);
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" role="status">
        <span className="form-done-icon">
          <Icon name="check" size={28} />
        </span>
        <h2 className="h3">Thank you. Your message has been sent.</h2>
        <p>
          We will read it and reply to <b>{sentTo}</b>. If you do not see a reply, please check your spam folder
          {contactEmail ? (
            <>
              {" "}
              or write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </>
          ) : null}
          .
        </p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setStatus("idle");
            setLength(0);
            shownAt.current = Date.now();
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const err = (k: keyof FieldErrors) => errors[k];
  const invalid = (k: keyof FieldErrors) => (err(k) ? true : undefined);
  const describe = (k: keyof FieldErrors, extra?: string) => [err(k) ? `${k}-error` : "", extra ?? ""].filter(Boolean).join(" ") || undefined;
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form ref={form} className="form" onSubmit={onSubmit} noValidate aria-describedby={serverMessage ? "form-status" : undefined}>
      <fieldset className="form-intents">
        <legend className="mini-label">How would you like to start?</legend>
        <div className="seg" role="radiogroup" aria-label="How would you like to start?">
          {intents.map((i) => (
            <label key={i.key} className={intent === i.key ? "is-on" : undefined}>
              <input type="radio" name="intent" value={i.key} checked={intent === i.key} onChange={() => setIntent(i.key)} />
              <span>{i.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Your name <span className="req" aria-hidden="true">*</span></label>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={limits.name.max} aria-invalid={invalid("name")} aria-describedby={describe("name")} />
          {err("name") ? <p className="field-error" id="name-error">{err("name")}</p> : null}
        </div>

        <div className="field">
          <label htmlFor="email">Business email <span className="req" aria-hidden="true">*</span></label>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required maxLength={limits.email.max} aria-invalid={invalid("email")} aria-describedby={describe("email")} />
          {err("email") ? <p className="field-error" id="email-error">{err("email")}</p> : null}
        </div>

        <div className="field">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" autoComplete="organization" maxLength={limits.company.max} aria-invalid={invalid("company")} aria-describedby={describe("company")} />
          {err("company") ? <p className="field-error" id="company-error">{err("company")}</p> : null}
        </div>

        <div className="field">
          <label htmlFor="service">Service required <span className="req" aria-hidden="true">*</span></label>
          <div className="select">
            <select id="service" name="service" required defaultValue={initialService} aria-invalid={invalid("service")} aria-describedby={describe("service")}>
              <option value="" disabled>
                Choose a service
              </option>
              {serviceOptions.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" size={18} />
          </div>
          {err("service") ? <p className="field-error" id="service-error">{err("service")}</p> : null}
        </div>
      </div>

      <fieldset className={`field field-budget${err("budget") ? " has-error" : ""}`} aria-describedby={describe("budget", "budget-help")}>
        <legend>
          Estimated budget <span className="req" aria-hidden="true">*</span>
        </legend>
        <div className="choice-grid">
          {budgetOptions.map((b, i) => (
            <label key={b.value} className="choice">
              <input type="radio" name="budget" value={b.value} defaultChecked={initialBudget === b.value} required={i === 0} />
              <span>{b.label}</span>
            </label>
          ))}
        </div>
        <p className="field-help" id="budget-help">A rough range is fine. It helps us suggest the right scope, not hold you to a number.</p>
        {err("budget") ? <p className="field-error" id="budget-error">{err("budget")}</p> : null}
      </fieldset>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="timeline">When would you like to start?</label>
          <div className="select">
            <select id="timeline" name="timeline" defaultValue="" aria-invalid={invalid("timeline")} aria-describedby={describe("timeline")}>
              <option value="">No preference</option>
              {timelineOptions.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" size={18} />
          </div>
          {err("timeline") ? <p className="field-error" id="timeline-error">{err("timeline")}</p> : null}
        </div>

        {intent !== "project" ? (
          <div className="field">
            <label htmlFor="availability">Preferred times and time zone</label>
            <input id="availability" name="availability" type="text" maxLength={limits.availability.max} placeholder="e.g. weekday mornings, GMT+4" aria-invalid={invalid("availability")} aria-describedby={describe("availability")} />
            {err("availability") ? <p className="field-error" id="availability-error">{err("availability")}</p> : null}
          </div>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="message">Project description <span className="req" aria-hidden="true">*</span></label>
        <textarea
          id="message"
          name="message"
          rows={7}
          required
          maxLength={limits.message.max}
          placeholder={meta.messageHint}
          onChange={(e) => setLength(e.target.value.length)}
          aria-invalid={invalid("message")}
          aria-describedby={describe("message", "message-count")}
        />
        <p className="field-help field-count" id="message-count">
          {length} / {limits.message.max}
        </p>
        {err("message") ? <p className="field-error" id="message-error">{err("message")}</p> : null}
      </div>

      {/* honeypot: hidden from people and from assistive technology; bots fill it in */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-foot">
        <button type="submit" className="btn btn-primary btn-lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : intent === "discovery" ? "Request a discovery call" : intent === "consultation" ? "Request a consultation" : "Send message"}
          {status === "sending" ? null : <Icon name="arrow-right" size={18} />}
        </button>
        <p className="form-privacy">
          We use your details only to reply to you. See our <a href="/privacy">Privacy Policy</a>.
        </p>
      </div>

      <div id="form-status" className={`form-status${status === "error" || hasErrors ? " is-error" : ""}`} role="status" aria-live="polite">
        {serverMessage}
      </div>
    </form>
  );
}
