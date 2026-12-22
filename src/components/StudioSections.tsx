import RevealTitle from "@/components/RevealTitle";
import type { Dict } from "@/content/dict/types";
import { PROJECT_PATH, type Lang } from "@/lib/i18n";
import Link from "next/link";
import Icon from "@/components/case/Icon";

type StudioSectionsProps = {
  dict: Dict;
  lang: Lang;
};

export default function StudioSections({ dict, lang }: StudioSectionsProps) {
  return (
    <section
      className="site-container site-container--wide studio-open rise"
      style={{ "--stagger": 0 } as React.CSSProperties}
      aria-labelledby="estudio-h"
    >
      <RevealTitle
        id="estudio-h"
        text={dict.studio.title}
        className="type-display"
      />
      <div className="studio-essay">
        {dict.studio.essay.map((paragraph) => (
          <p key={paragraph} className="type-corpo measure">
            {paragraph}
          </p>
        ))}
        <ul className="studio-questions measure">
          {dict.studio.questions.map((question) => (
            <li key={question} className="type-corpo">
              {question}
            </li>
          ))}
        </ul>
        {dict.studio.closing.map((paragraph) => (
          <p key={paragraph} className="type-corpo measure">
            {paragraph}
          </p>
        ))}
        <p className="type-corpo measure">{dict.studio.bridge}</p>
        <p className="studio-note type-nota type-italic text-secondary measure">
          {dict.studio.note}
        </p>
      </div>
      <Link
        href={PROJECT_PATH[lang]}
        className="form-submit"
      >
        <Icon name="speech" inline />
        {dict.studio.invite.cta}
      </Link>
    </section>
  );
}
