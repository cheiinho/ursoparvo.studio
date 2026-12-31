import Link from "next/link";

type HeadlineProps = {
  /** Never h3 or below: used everywhere, it would stop organising the page. */
  as?: "h1" | "h2";
  id?: string;
  /** The subject, in one to three words, with its full stop. */
  subject: React.ReactNode;
  /** What the section contains, up to about twelve words. It must read well without the colour. */
  detail: string;
  /** For the headline of a project, which is also the link to it. */
  link?: { href: string; hrefLang?: string };
};

/** Subject and context in one line, in the same size and weight. Only the colour changes. */
export default function Headline({ as: Tag = "h2", id, subject, detail, link }: HeadlineProps) {
  const text = (
    <>
      {subject} <span className="headline__detail">{detail}</span>
    </>
  );
  return (
    <Tag id={id} className="headline">
      {link ? <Link {...link}>{text}</Link> : text}
    </Tag>
  );
}
