export type HeaderDict = {
  studioLabel: string;
  /** Main navigation. */
  sectionsLabel: string;
  menuOpen: string;
  menuClose: string;
  workNav: string;
  contactNav: string;
  /** Subject of the email the invitation opens. */
  contactSubject: string;
  langLabel: string;
  langAria: string;
  /** Used when the page has no translation and the toggle goes to the other home. */
  langAriaHome: string;
  langHrefLang: string;
};

export type ThemeDict = {
  toLight: string;
  toDark: string;
};

export type Dict = {
  site: { title: string; description: string };
  header: HeaderDict;
  footer: { label: string; site: string; privacy: string };
  skipLink: string;
  home: {
    /** What the studio does, between the bear and the cases. */
    statement: string;
    /** The bear animation, for those who do not see it. */
    sceneAlt: string;
    sceneNightAlt: string;
    /** Closing links at the end of a case study. */
    nextCase: string;
    allWork: string;
    metaTitle: string;
    metaDescription: string;
  };
  /** Who is behind the work, after the cases. */
  studio: { title: string; about: readonly string[] };
  theme: ThemeDict;
  notFound: { heading: string; action: string };
};
