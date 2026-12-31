"use client";

import { useCaseText } from "./CaseText";

const NAME = { pt: "Nota", en: "Note" };

/** The number of a note, which links to it in the list at the end of the page. */
export default function NoteRef({ id }: { id: string }) {
  const { lang, notes } = useCaseText();
  const number = notes.indexOf(id) + 1;
  if (!number) throw new Error(`The case has no note "${id}"`);
  return (
    <sup className="note-ref">
      <a id={`ref-${id}`} href={`#note-${id}`} aria-label={`${NAME[lang]} ${number}`}>
        {number}
      </a>
    </sup>
  );
}
