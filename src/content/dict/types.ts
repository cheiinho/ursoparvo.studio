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
    /** The bear animation, for those who do not see it. */
    sceneAlt: string;
    /** Closing links at the end of a case study. */
    nextCase: string;
    allWork: string;
    metaTitle: string;
    metaDescription: string;
  };
  studio: {
    title: string;
    essay: readonly string[];
    questions: readonly string[];
    closing: readonly string[];
    /** From brands to the digital products in the case studies. */
    bridge: string;
    note: string;
    metaTitle: string;
    metaDescription: string;
  };
  theme: ThemeDict;
  notFound: { heading: string; action: string };
};
