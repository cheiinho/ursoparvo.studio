type HeadlineProps = {
  /** Never h3 or below: used everywhere, it would stop organising the page. */
  as?: "h1" | "h2";
  id?: string;
  /** The subject, in one to three words, with its full stop. */
  subject: string;
  /** One concrete fact, up to about ten words. It must read well without the colour. */
  detail: string;
};

/** Subject and context in one line, in the same size and weight. Only the colour changes. */
export default function Headline({ as: Tag = "h2", id, subject, detail }: HeadlineProps) {
  return (
    <Tag id={id} className="headline">
      {subject} <span>{detail}</span>
    </Tag>
  );
}
