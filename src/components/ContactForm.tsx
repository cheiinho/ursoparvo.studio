"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { fill } from "@/components/case/fill";
import type { ContactDict } from "@/content/dict/types";
import Icon from "@/components/case/Icon";

type ContactFormProps = {
  dict: ContactDict;
  /** The studio's address. */
  email: string;
  privacyHref: string;
};

const LONG = 2000;
const SHORT = 200;

type Field = "about" | "nome" | "email";
/** In the order they appear, so focus goes to the first one that needs attention. */
const REQUIRED: readonly Field[] = ["about", "nome", "email"];
/** The same test the server makes. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

type Message = { subject: string; body: string };

export default function ContactForm({ dict, email, privacyHref }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<Message | null>(null);
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sentTo, setSentTo] = useState("");
  const form = useRef<HTMLFormElement>(null);

  function problemWith(field: Field, value: string): string | undefined {
    if (field === "about") return value ? undefined : dict.errors.about;
    if (field === "nome") return value ? undefined : dict.errors.name;
    if (!value) return dict.errors.emailEmpty;
    return EMAIL.test(value) ? undefined : dict.errors.emailInvalid;
  }

  /** A message goes away as soon as what it asked for is there. */
  function recheck(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as Field;
    if (errors[field] && !problemWith(field, event.target.value.trim())) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const nome = get("nome");
    const contacto = get("email");
    const about = get("about");
    const change = get("change");
    const timing = get("timing");

    const found: Partial<Record<Field, string>> = {};
    for (const field of REQUIRED) {
      const problem = problemWith(field, get(field));
      if (problem) found[field] = problem;
    }
    setErrors(found);
    const first = REQUIRED.find((field) => found[field]);
    if (first) {
      setStatus("idle");
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setCopy("idle");

    const subject = `${dict.subjectPrefix}: ${nome}`;
    const body = [
      `${dict.fields.name}: ${nome}`,
      `${dict.fields.email}: ${contacto}`,
      "",
      `${dict.fields.about}:`,
      about,
      ...(change ? ["", `${dict.fields.change}:`, change] : []),
      ...(timing ? ["", `${dict.fields.timing}:`, timing] : []),
    ].join("\r\n");

    setMessage({ subject, body });
    setStatus("sending");

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          email: contacto,
          about,
          change,
          timing,
          leaveEmpty: get("leaveEmpty"),
        }),
      });

      if (response.ok) {
        setSentTo(contacto);
        setStatus("sent");
        return;
      }

      if (response.status === 503) {
        window.location.href = mailtoHref(email, subject, body);
        setStatus("mailto");
        return;
      }

      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  async function copyMessage() {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(
        `${message.subject}\n\n${message.body.replaceAll("\r\n", "\n")}`,
      );
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  const emailLink = (
    <a href={`mailto:${email}`} className="text-link">
      {email}
    </a>
  );

  const copyAction = (
    <>
      <button type="button" className="form-inline-action" onClick={copyMessage}>
        <Icon name={copy === "copied" ? "check" : "copy"} inline />{" "}
        {copy === "copied" ? dict.copied : dict.copy}
      </button>
      {copy === "failed" ? ` ${dict.copyFailed}` : null}
    </>
  );

  const [errorBefore, errorAfter] = dict.sendError.split("{email}");

  const optional = <span className="text-secondary">{dict.optional}</span>;
  const errorOf = (field: Field) =>
    errors[field] ? (
      <p id={`orc-${field}-error`} className="field__error type-nota">
        <Icon name="alert" inline />
        {errors[field]}
      </p>
    ) : null;
  const describe = (field: Field, hint?: string) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": [errors[field] ? `orc-${field}-error` : "", hint ?? ""].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form ref={form} className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="orc-about">{dict.fields.about}</label>
        <textarea
          id="orc-about"
          name="about"
          required
          maxLength={LONG}
          rows={5}
          onChange={recheck}
          {...describe("about", "orc-about-limit")}
        />
        {errorOf("about")}
        <p id="orc-about-limit" className="type-nota text-secondary">{dict.limit}</p>
      </div>

      <div className="field">
        <label htmlFor="orc-change">
          {dict.fields.change} {optional}
        </label>
        <textarea
          id="orc-change"
          name="change"
          maxLength={LONG}
          rows={4}
          aria-describedby="orc-change-limit"
        />
        <p id="orc-change-limit" className="type-nota text-secondary">{dict.limit}</p>
      </div>

      <div className="field">
        <label htmlFor="orc-timing">
          {dict.fields.timing} {optional}
        </label>
        <input id="orc-timing" name="timing" type="text" maxLength={SHORT} />
      </div>

      <div className="field">
        <label htmlFor="orc-nome">{dict.fields.name}</label>
        <input
          id="orc-nome"
          name="nome"
          type="text"
          required
          maxLength={SHORT}
          autoComplete="name"
          onChange={recheck}
          {...describe("nome")}
        />
        {errorOf("nome")}
      </div>

      <div className="field">
        <label htmlFor="orc-email">{dict.fields.email}</label>
        <input
          id="orc-email"
          name="email"
          type="email"
          required
          maxLength={SHORT}
          autoComplete="email"
          inputMode="email"
          onChange={recheck}
          {...describe("email")}
        />
        {errorOf("email")}
      </div>

      <div className="hp-field" aria-hidden="true">
        <input name="leaveEmpty" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="type-nota">
        <Link href={privacyHref} className="text-link">
          {dict.privacyLink}
        </Link>
      </p>

      {/* aria-disabled, not disabled: a disabled button would drop the keyboard focus */}
      <button
        type="submit"
        className="form-submit"
        aria-disabled={status === "sending" || undefined}
      >
        <Icon name={status === "sending" ? "clock" : "send"} inline />
        {status === "sending" ? dict.sending : dict.submit}
      </button>

      <div className="form-result" aria-live="polite">
        {status === "sent" ? (
          <p className="form-note type-nota type-italic text-secondary">
            <Icon name="check" inline /> {fill(dict.sentConfirmation, { email: sentTo })}
          </p>
        ) : null}

        {status === "mailto" ? (
          <p className="form-note type-nota text-secondary">
            {dict.sentNote} {emailLink}
            {" · "}
            {copyAction}
          </p>
        ) : null}

        {status === "error" && message ? (
          <p className="form-note type-nota text-secondary">
            <Icon name="alert" inline /> {errorBefore}
            {emailLink}
            {errorAfter}{" "}
            <a
              href={mailtoHref(email, message.subject, message.body)}
              className="text-link"
            >
              <Icon name="mail" inline /> {dict.openEmail}
            </a>
            {" · "}
            {copyAction}
          </p>
        ) : null}
      </div>
    </form>
  );
}

function mailtoHref(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}
