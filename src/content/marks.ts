import { GLOSSARY, type TermId } from "./glossary";

/** The two marks a running text can hold: `[[id|visible text]]` for a word, `[^id]` for a note. */
export type Piece =
  | { kind: "text"; text: string }
  | { kind: "term"; id: TermId; text: string }
  | { kind: "note"; id: string };

const MARK = /\[\[([a-z-]+)\|([^\]]+)\]\]|\[\^([a-z-]+)\]/g;

const isTerm = (id: string): id is TermId => Object.hasOwn(GLOSSARY, id);

export function piecesOfText(text: string): Piece[] {
  const pieces: Piece[] = [];
  let from = 0;
  for (const { 0: mark, 1: id, 2: words, 3: note, index } of text.matchAll(MARK)) {
    if (index > from) pieces.push({ kind: "text", text: text.slice(from, index) });
    if (note) pieces.push({ kind: "note", id: note });
    else if (isTerm(id)) pieces.push({ kind: "term", id, text: words });
    else throw new Error(`The glossary has no "${id}"`);
    from = index + mark.length;
  }
  if (from < text.length) pieces.push({ kind: "text", text: text.slice(from) });
  return pieces;
}

/** Marks a whole label, such as the kind of evidence of a section. */
export const term = (id: TermId, text: string) => `[[${id}|${text}]]`;
