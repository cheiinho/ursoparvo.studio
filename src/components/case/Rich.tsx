import { Fragment } from "react";
import { piecesOfText } from "@/content/marks";
import NoteRef from "./NoteRef";
import Term from "./Term";

/** What must not start a line on its own after a word that opens. */
const CLOSING = /^[.,;:)»”]+/;

/** Running text whose marks become words that open and links to notes. */
export default function Rich({ text }: { text: string }) {
  const pieces = piecesOfText(text);
  return pieces.map((piece, index) => {
    if (piece.kind === "note") return <NoteRef key={index} id={piece.id} />;
    if (piece.kind === "term") {
      const next = pieces[index + 1];
      const closing = next?.kind === "text" ? next.text.match(CLOSING)?.[0] : undefined;
      const word = <Term id={piece.id}>{piece.text}</Term>;
      return closing ? (
        <span key={index} className="term-hold">
          {word}
          {closing}
        </span>
      ) : (
        <Fragment key={index}>{word}</Fragment>
      );
    }
    const held = pieces[index - 1]?.kind === "term";
    return <Fragment key={index}>{held ? piece.text.replace(CLOSING, "") : piece.text}</Fragment>;
  });
}
