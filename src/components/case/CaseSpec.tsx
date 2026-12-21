import Tags from "@/components/case/Tags";

type CaseSpecProps = {
  /** A row with `tags` shows its detail as a list of tags (split on ", "). */
  rows: readonly { term: string; detail: string; tags?: boolean }[];
  className?: string;
};

/** The case's spec sheet: one row per field, the same fields in every case. */
export default function CaseSpec({ rows, className = "" }: CaseSpecProps) {
  return (
    <dl className={`case-spec ${className}`.trim()}>
      {rows.map((row) => (
        <div key={row.term} className="case-spec__row">
          <dt className="case-spec__term">{row.term}</dt>
          <dd className="case-spec__detail">
            {row.tags ? <Tags items={row.detail.split(", ")} /> : row.detail}
          </dd>
        </div>
      ))}
    </dl>
  );
}
