/** A page of plain sections: "This site" and the privacy notice. */
export type InfoSection = {
  title: string;
  /** The second tone of the title: one fact, up to about ten words. */
  detail: string;
  paragraphs?: readonly string[];
  /** A name and what is said about it. */
  items?: readonly { term: string; detail: string }[];
};

export type InfoPage = {
  title: string;
  /** The second tone of the title. */
  detail: string;
  metaDescription: string;
  sections: readonly InfoSection[];
  /** The sentence before the studio's address. */
  contact: string;
  /** When the page was last checked against the site. */
  reviewed: string;
};

export type InfoPages = { site: InfoPage; privacy: InfoPage };
