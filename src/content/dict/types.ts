export type HeaderDict = {
  studioLabel: string;
  /** Main navigation. */
  sectionsLabel: string;
  menuOpen: string;
  menuClose: string;
  menuTagline: string;
  workNav: string;
  contactNav: string;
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

export type ContactDict = {
  title: string;
  metaDescription: string;
  intro: string;
  fields: {
    about: string;
    change: string;
    timing: string;
    name: string;
    email: string;
  };
  /** Follows the label of a field that can be left empty. */
  optional: string;
  /** Said beside the long fields. */
  limit: string;
  errors: { about: string; name: string; emailEmpty: string; emailInvalid: string };
  privacyLink: string;
  submit: string;
  sending: string;
  subjectPrefix: string;
  /** Uses {email}, the address the person gave. */
  sentConfirmation: string;
  /** Uses {email}, the studio's. */
  sendError: string;
  openEmail: string;
  copy: string;
  copyFailed: string;
  copied: string;
  sentNote: string;
};

/** The bear animation on the home page. */
export type SceneDict = {
  alt: string;
  /** The button says what it does next. */
  play: string;
  pause: string;
};

export type Dict = {
  site: { title: string; description: string };
  header: HeaderDict;
  footer: { label: string; site: string; privacy: string };
  skipLink: string;
  home: {
    intro: string;
    scene: SceneDict;
    ctaLabel: string;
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
    invite: {
      cta: string;
    };
    metaTitle: string;
    metaDescription: string;
  };
  contact: ContactDict;
  theme: ThemeDict;
  notFound: { heading: string; action: string };
};
