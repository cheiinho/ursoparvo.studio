import { Column, Grid } from "@/components/carbon";
import { ButtonLink } from "@/components/carbon-links";
import type { Dict } from "@/content/dict/types";
import { PROJECT_PATH, type Lang } from "@/lib/i18n";

type StudioSectionsProps = {
  dict: Dict;
  lang: Lang;
};

export default function StudioSections({ dict, lang }: StudioSectionsProps) {
  return (
    <Grid as="section" aria-labelledby="estudio-h">
      <Column sm={4} md={{ span: 6, offset: 1 }} lg={{ span: 8, offset: 4 }} className="prose-page">
      <h1 id="estudio-h" className="type-display">
        {dict.studio.title}
      </h1>
      <div className="studio-essay">
        {dict.studio.essay.map((paragraph) => (
          <p key={paragraph} className="type-corpo">
            {paragraph}
          </p>
        ))}
        <ul className="studio-questions">
          {dict.studio.questions.map((question) => (
            <li key={question} className="type-corpo">
              {question}
            </li>
          ))}
        </ul>
        {dict.studio.closing.map((paragraph) => (
          <p key={paragraph} className="type-corpo">
            {paragraph}
          </p>
        ))}
        <p className="studio-note type-nota type-italic text-secondary">
          {dict.studio.note}
        </p>
      </div>
      <ButtonLink href={PROJECT_PATH[lang]}>{dict.studio.invite.cta}</ButtonLink>
      </Column>
    </Grid>
  );
}
