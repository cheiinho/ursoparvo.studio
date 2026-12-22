import Icon from "@/components/case/Icon";
import { Badge } from "@/components/mock/ui/badge";
import { Button } from "@/components/mock/ui/button";
import type { DesksContent, Email } from "@/content/desks/types";

/* The screens that are only read: the originals that need no operating, and
   the improved versions of what the product tells people. */

export function PresenceFound({ t }: { t: DesksContent["presence"]["found"] }) {
  return (
    <div className="dk-ui dk-pair">
      <div className="dk-amber">
        <p className="dk-amber__value">
          <strong>{t.whole}</strong>
          {t.cents}
        </p>
        <p>{t.unit}</p>
        <p>{t.text}</p>
        <p className="dk-ui__hint">{t.date}</p>
      </div>
      <ul className="dk-plain">
        {t.checks.map((check) => <li key={check}>{check}</li>)}
      </ul>
    </div>
  );
}

export function PresenceImproved({ t }: { t: DesksContent["presence"]["improved"] }) {
  return (
    <div className="dk-ui dk-pair">
      <div className="dk-presence">
        <p className="dk-presence__value">
          <strong>{t.value}</strong> {t.unit}
        </p>
        <div className="dk-scale" role="img" aria-label={t.scale}>
          <span className="dk-scale__fill" style={{ width: "48%" }} />
          <span className="dk-scale__mark" style={{ left: "60%" }}>{t.goal}</span>
        </div>
        <p className="dk-presence__verdict">{t.verdict}</p>
        <p className="dk-ui__hint">{t.window}</p>
      </div>
      <div>
        <p className="dk-ui__title">{t.checksTitle}</p>
        <ul className="dk-checks">
          {t.checks.map((check) => (
            <li key={check.label}>
              <Icon name={check.icon} />
              <p>
                <strong>
                  {check.value} {check.label}
                </strong>
                <span>{check.detail}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** A field of an original form, drawn and not operable. */
function Drawn({ label, value, optional }: { label: string; value: string; optional?: boolean }) {
  return (
    <div className="dk-drawn">
      <p>{label}</p>
      <p data-optional={optional || undefined}>{value}</p>
    </div>
  );
}

export function FixedFound({ t }: { t: DesksContent["fixed"]["found"] }) {
  return (
    <div className="dk-ui dk-ui--narrow">
      <p className="dk-alert dk-alert--bad">
        <Icon name="alert" inline />
        {t.error}
      </p>
      <p className="dk-ui__title">{t.title}</p>
      <p>{t.text}</p>
      <div className="dk-form">
        {t.fields.map((field) => <Drawn key={field.label} {...field} />)}
      </div>
      <p className="dk-ui__hint">{t.hint}</p>
      <Button disabled className="dk-end">{t.action}</Button>
    </div>
  );
}

export function GuestsFound({ t }: { t: DesksContent["guests"]["found"] }) {
  return (
    <div className="dk-ui dk-ui--narrow">
      <div className="dk-ui__row">
        <p className="dk-ui__title">{t.title}</p>
        <p className="dk-chips">
          {t.chips.map((chip) => <Badge key={chip} variant="secondary">{chip}</Badge>)}
        </p>
      </div>
      <div className="dk-alert dk-alert--warn">
        <Icon name="alert" inline />
        <p>
          <strong>{t.warning.title}</strong>
          <span>{t.warning.text}</span>
        </p>
      </div>
      <div className="dk-form">
        {t.fields.map(({ label, placeholder }) => <Drawn key={label} label={label} value={placeholder} />)}
      </div>
      <p className="dk-ui__hint">{t.hint}</p>
      <Button disabled className="dk-end">{t.action}</Button>
    </div>
  );
}

export function EmailFound({ t }: { t: Email }) {
  return (
    <div className="dk-ui dk-ui--narrow dk-mail dk-mail--found">
      <p className="dk-mail__subject">{t.subject}</p>
      <div>
        {t.lines.map((line) => <p key={line}>{line}</p>)}
        <p>{t.sign}</p>
      </div>
    </div>
  );
}

export function EmailImproved({ t }: { t: Email }) {
  return (
    <div className="dk-ui dk-ui--narrow dk-mail">
      <p className="dk-mail__subject">{t.subject}</p>
      <div>
        {t.lines.map((line) => <p key={line}>{line}</p>)}
        <p className="dk-mail__action">{t.action}</p>
        <p className="dk-ui__hint">{t.sign}</p>
      </div>
    </div>
  );
}
