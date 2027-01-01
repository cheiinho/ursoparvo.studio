export type HeaderDict = {
  /** Main navigation. */
  sectionsLabel: string;
  workNav: string;
  contactNav: string;
  /** Subject of the email the invitation opens. */
  contactSubject: string;
  langAria: string;
  /** Used when the page has no translation and the toggle goes to the other home. */
  langAriaHome: string;
  langHrefLang: string;
};

export type ThemeDict = {
  toLight: string;
  toDark: string;
};

/** A headline in two tones: the subject, then one fact. */
export type TwoTone = { subject: string; detail: string };

export type Dict = {
  site: { title: string; description: string };
  header: HeaderDict;
  footer: { label: string; site: string; privacy: string };
  skipLink: string;
  home: {
    /** Page heading for screen readers and search engines; not on screen. */
    statement: string;
    /** The bear animation, for those who do not see it. */
    sceneAlt: string;
    /** The button that stops whatever moves in the drawing. */
    motion: { pause: string; play: string };
    /** The yellow end of a case. */
    contact: TwoTone & {
      sleepingAlt: string;
      copy: string;
      copied: string;
      /** When the browser does not let the page copy: the address is left selected. */
      selected: string;
    };
    /** Closing links at the end of a case study. */
    nextCase: string;
    allWork: string;
    metaTitle: string;
    metaDescription: string;
  };
  /** Who is behind the work, after the cases. */
  studio: { title: string; bioLink: string; about: readonly string[] };
  theme: ThemeDict;
  notFound: { heading: string; action: string };
};
