import Icon from "@/components/case/Icon";
import { Button } from "@/components/mock/ui/button";
import type { DesksContent, PresenceCard } from "@/content/desks/types";

/** A field that is shown and not operated in the reconstruction. */
export function Drawn({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="dk-drawn">
      <p>{label}</p>
      <p>{value}</p>
      {note ? <p className="dk-hint">{note}</p> : null}
    </div>
  );
}

export function Alert({
  tone,
  children,
  onClose,
  closeLabel,
}: {
  tone: "info" | "neutral" | "warning" | "danger";
  children: React.ReactNode;
  onClose?: () => void;
  closeLabel?: string;
}) {
  return (
    <div className="dk-alert" data-tone={tone}>
      <Icon name={tone === "neutral" || tone === "info" ? "speech" : "alert"} inline />
      <div>{children}</div>
      {onClose ? (
        <button type="button" aria-label={closeLabel} onClick={onClose}>
          <Icon name="cross" inline />
        </button>
      ) : null}
    </div>
  );
}

/** The person's average, beside the booking filters. */
export function PresenceBadge({ t }: { t: PresenceCard }) {
  return (
    <div className="dk-presence" data-tone="warning">
      <p>
        <Icon name="alert" inline />
        <strong>{t.value}</strong> {t.unit}
      </p>
      <p>{t.processed}</p>
    </div>
  );
}

export function PresenceScreen({ t }: { t: DesksContent["presence"]["ui"] }) {
  return (
    <div className="dk-average">
      <p className="dk-average__period">
        <Icon name="clock" inline />
        {t.period}
      </p>
      <div>
        <div className="dk-presence dk-presence--big" data-tone="warning">
          <p>
            <strong>{t.card.value}</strong>
          </p>
          <p>{t.card.unit}</p>
          <hr />
          <p className="dk-title">{t.title}</p>
          <p>
            <Icon name="alert" inline /> {t.text}
          </p>
          <p>{t.card.processed}</p>
        </div>
        <div className="dk-matters">
          <p className="dk-title">{t.mattersTitle}</p>
          {t.matters.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
      <div className="dk-accuracy">
        <p className="dk-title">{t.accuracy}</p>
        <ul>
          {t.checks.map((check) => (
            <li key={check.label} data-icon={check.icon}>
              <Icon name={check.icon} inline />
              <span>
                <strong>{check.value}</strong> {check.label}
              </span>
            </li>
          ))}
        </ul>
        <p className="dk-hint">{t.card.processed}</p>
        <hr />
        <p>
          <strong>{t.fixedDays}</strong>
        </p>
        <p className="dk-hint">{t.fixedNote}</p>
      </div>
    </div>
  );
}

/** The three answers to the same need: to show when the average was calculated. */
export function CardVersions({ t }: { t: DesksContent["process"]["presenceCard"] }) {
  const { info } = t;
  const [whole, cents] = info.value.split(/(?=[.,])/);
  return (
    <ol className="dk-versions">
      {t.versions.map((name, index) => (
        <li key={name}>
          <p className="dk-title">{name}</p>
          <div className="dk-version" data-version={index + 1}>
            <p className="dk-version__value">
              <strong>{index === 2 ? info.value : whole}</strong>
              {index === 2 ? null : cents}
            </p>
            <div>
              <p>
                <strong>{info.unit}</strong>
              </p>
              <p>{info.processed}</p>
              {index === 1 ? null : <p className="dk-version__link">{t.report}</p>}
            </div>
            {index === 1 ? <Button variant="outline" className="dk-link">{t.report}</Button> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
