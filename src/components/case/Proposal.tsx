import "./evidence-tag.css";
import "./proposal.css";

export type ProposalMetric = {
  name: string;
  question: string;
  formula: string;
  source: string;
  caveat: string;
};

export type ProposalContent = {
  /** Evidence tag text, e.g. "Proposal". */
  label: string;
  heading: string;
  /** Says plainly that this is a proposal and that no results exist. */
  lede: string;
  metricsTitle: string;
  columns: { metric: string; question: string; formula: string; source: string; caveat: string };
  metrics: readonly ProposalMetric[];
  planTitle: string;
  plan: readonly { label: string; value: string | readonly string[] }[];
  loop?: {
    title: string;
    intro: string;
    columns: { mechanism: string; verdict: string; why: string };
    rows: readonly { mechanism: string; verdict: string; why: string }[];
  };
  sources: readonly { label: string; href: string }[];
  sourcesTitle: string;
};

/**
 * What would show the design works: metrics, a test plan and, where it
 * applies, how customers would follow the feature once live. Everything here
 * is forward-looking and labelled as such. No values, no results.
 */
export default function Proposal({
  id,
  content: p,
  headingClass,
}: {
  id: string;
  content: ProposalContent;
  headingClass: string;
}) {
  return (
    <section id={id} className="proposal" aria-labelledby={`${id}-title`}>
      <div className="proposal__head">
        <p className="evidence-tag evidence-tag--exploration">{p.label}</p>
        <h2 id={`${id}-title`} className={headingClass}>
          {p.heading}
        </h2>
        <p className="proposal__lede">{p.lede}</p>
      </div>

      <h3 className="proposal__subhead">{p.metricsTitle}</h3>
      <div className="proposal__scroll" role="region" aria-label={p.metricsTitle} tabIndex={0}>
        <table className="proposal__table">
          <thead>
            <tr>
              <th scope="col">{p.columns.metric}</th>
              <th scope="col">{p.columns.question}</th>
              <th scope="col">{p.columns.formula}</th>
              <th scope="col">{p.columns.source}</th>
              <th scope="col">{p.columns.caveat}</th>
            </tr>
          </thead>
          <tbody>
            {p.metrics.map((m) => (
              <tr key={m.name}>
                <th scope="row">{m.name}</th>
                <td>{m.question}</td>
                <td>{m.formula}</td>
                <td>{m.source}</td>
                <td>{m.caveat}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="proposal__subhead">{p.planTitle}</h3>
      <dl className="proposal__plan">
        {p.plan.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>
              {typeof row.value === "string" ? (
                row.value
              ) : (
                <ol>
                  {row.value.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              )}
            </dd>
          </div>
        ))}
      </dl>

      {p.loop ? (
        <>
          <h3 className="proposal__subhead">{p.loop.title}</h3>
          <p className="proposal__intro">{p.loop.intro}</p>
          <div className="proposal__scroll" role="region" aria-label={p.loop.title} tabIndex={0}>
            <table className="proposal__table">
              <thead>
                <tr>
                  <th scope="col">{p.loop.columns.mechanism}</th>
                  <th scope="col">{p.loop.columns.verdict}</th>
                  <th scope="col">{p.loop.columns.why}</th>
                </tr>
              </thead>
              <tbody>
                {p.loop.rows.map((row) => (
                  <tr key={row.mechanism}>
                    <th scope="row">{row.mechanism}</th>
                    <td>{row.verdict}</td>
                    <td>{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}

      <p className="proposal__sources">
        {p.sourcesTitle}{" "}
        {p.sources.map((source, index) => (
          <span key={source.href}>
            {index > 0 ? "; " : null}
            <a href={source.href} className="text-link" rel="noreferrer">
              {source.label}
            </a>
          </span>
        ))}
        .
      </p>
    </section>
  );
}
