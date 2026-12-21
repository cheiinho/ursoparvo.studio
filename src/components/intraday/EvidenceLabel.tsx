import type { EvidenceKind } from "@/content/intraday/types";

type Props = { kind: EvidenceKind; text: string };

export default function EvidenceLabel({ kind, text }: Props) {
  return <p className={`evidence-tag evidence-tag--${kind}`}>{text}</p>;
}
