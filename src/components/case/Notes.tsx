import type { CaseNote } from "@/content/case";
import type { Lang } from "@/lib/i18n";

const TEXT = {
  pt: { title: "Notas", back: "Voltar ao texto", from: "nota" },
  en: { title: "Notes", back: "Back to the text", from: "note" },
};

/** Where the numbers of the case come from and what limits them. Closes the last section. */
export default function Notes({ items, lang }: { items: readonly CaseNote[]; lang: Lang }) {
  const t = TEXT[lang];
  return (
    <div className="case-group">
      <h3 className="type-h4">{t.title}</h3>
      <ol className="case-footnotes type-nota">
        {items.map(({ id, text }, index) => (
          <li key={id} id={`note-${id}`}>
            {text}{" "}
            <a href={`#ref-${id}`} aria-label={`${t.back}, ${t.from} ${index + 1}`}>
              {t.back}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
