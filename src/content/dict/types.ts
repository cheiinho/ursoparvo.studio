export type HeaderDict = {
  logoAlt: string;
  homeAria: string;
  studioLabel: string;
  /** Section navigation: product case studies and graphic work. */
  sectionsLabel: string;
  menuOpen: string;
  menuClose: string;
  menuTagline: string;
  productNav: string;
  graphicNav: string;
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
  intro: string;
  fields: {
    about: string;
    change: string;
    timing: string;
    name: string;
    email: string;
  };
  submit: string;
  sending: string;
  subjectPrefix: string;
  sentConfirmation: string;
  sendError: string;
  openEmail: string;
  copy: string;
  copied: string;
  sentNote: string;
};

export type Dict = {
  site: { title: string; description: string };
  header: HeaderDict;
  skipLink: string;
  home: {
    statement: string;
    lede: string;
    ctaLabel: string;
    studioLabel: string;
    productLabel: string;
    graphicLabel: string;
    productEmpty: string;
    /** One line under each section heading on the home page. */
    productIntro: string;
    graphicIntro: string;
    sectionLink: string;
    projectFacts: { context: string; problem: string; nature: string };
    graphicEmpty: string;
    openCaseStudy: string;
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
    note: string;
    invite: {
      title: string;
      cta: string;
    };
    metaTitle: string;
    metaDescription: string;
  };
  /** Section index pages. */
  product: { title: string; lede: string; metaTitle: string; metaDescription: string };
  graphic: {
    title: string;
    lede: string;
    status: string;
    disciplines: readonly string[];
    contact: string;
    metaTitle: string;
    metaDescription: string;
  };
  /** Shared labels for the case-study guides and proposal sections. */
  caseKit: { exploreTitle: string; proposal: string };
  contact: ContactDict;
  theme: ThemeDict;
  notFound: { heading: string; action: string };
};
