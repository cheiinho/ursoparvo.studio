"use client";

import { useState } from "react";
import type { DesksContent, Tone } from "@/content/desks/types";

const TONES: readonly Tone[] = ["positive", "alerting", "negative", "informative"];

export default function Emails({ t }: { t: DesksContent["messages"] }) {
  const [chosen, setChosen] = useState(1);
  const email = t.items[chosen];
  return (
    <div className="dk-emails">
      <div className="dk-emails__list" role="group" aria-label={t.list}>
        {TONES.map((tone) => (
          <div key={tone}>
            <p className="dk-tone" data-tone={tone}>{t.tones[tone]}</p>
            {t.items.map((item, index) =>
              item.tone === tone ? (
                <button key={item.name} type="button" aria-pressed={index === chosen} onClick={() => setChosen(index)}>
                  <strong>{item.name}</strong>
                  <span>{t.kinds[item.kind]}</span>
                </button>
              ) : null,
            )}
          </div>
        ))}
      </div>
      <div className="dk-ui dk-mail" aria-live="polite">
        <p className="dk-mail__title">{email.title}</p>
        <div>
          {email.tone === "informative" ? null : <p><strong>{t.greeting}</strong></p>}
          <p>{email.intro}</p>
          <dl>
            {email.details.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {email.after.map((text) => <p key={text}>{text}</p>)}
        </div>
      </div>
    </div>
  );
}
