"use client";

import { Button, InlineNotification, Link, TextArea, TextInput } from "@carbon/react";
import { useState } from "react";
import type { ContactDict } from "@/content/dict/types";

type ContactFormProps = {
  dict: ContactDict;
  email: string;
};

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

type Message = { subject: string; body: string };

export default function ContactForm({ dict, email }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<Message | null>(null);
  const [copied, setCopied] = useState(false);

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

    setCopied(false);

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
          website: get("website"),
        }),
      });

      if (response.ok) {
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
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const emailLink = (
    <Link href={`mailto:${email}`}>{email}</Link>
  );

  const copyButton = (
    <Button kind="ghost" size="sm" onClick={copyMessage}>
      {copied ? dict.copied : dict.copy}
    </Button>
  );

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <TextArea
        id="orc-about"
        name="about"
        labelText={dict.fields.about}
        required
        maxCount={2000}
        enableCounter
        rows={5}
      />
      <TextArea
        id="orc-change"
        name="change"
        labelText={dict.fields.change}
        maxCount={2000}
        enableCounter
        rows={4}
      />
      <TextInput id="orc-timing" name="timing" labelText={dict.fields.timing} maxLength={200} />
      <TextInput id="orc-nome" name="nome" labelText={dict.fields.name} required autoComplete="name" />
      <TextInput
        id="orc-email"
        name="email"
        type="email"
        labelText={dict.fields.email}
        required
        autoComplete="email"
        inputMode="email"
      />

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="orc-website">Website</label>
        <input id="orc-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" disabled={status === "sending"} className="contact-form__submit">
        {status === "sending" ? dict.sending : dict.submit}
      </Button>

      <div className="form-result" aria-live="polite">
        {status === "sent" ? (
          <InlineNotification
            kind="success"
            lowContrast
            hideCloseButton
            title={dict.sentConfirmation}
          />
        ) : null}

        {status === "mailto" ? (
          <InlineNotification kind="info" lowContrast hideCloseButton title={dict.sentNote}>
            <span className="form-result__actions">
              {emailLink}
              {copyButton}
            </span>
          </InlineNotification>
        ) : null}

        {status === "error" && message ? (
          <InlineNotification kind="error" lowContrast hideCloseButton title={dict.sendError}>
            <span className="form-result__actions">
              <Link href={mailtoHref(email, message.subject, message.body)}>{dict.openEmail}</Link>
              {copyButton}
              {emailLink}
            </span>
          </InlineNotification>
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
