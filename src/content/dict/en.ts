import { studioEn } from "./studio";
import type { Dict } from "./types";

export const en: Dict = {
  site: {
    title: "Urso-Parvo Studio",
    description:
      "Portfolio of João Leite, a product designer in Coimbra, Portugal. Product design, UX research and visual identity.",
  },

  header: {
    sectionsLabel: "Main navigation",
    workNav: "Work",
    contactNav: "Contact me",
    contactSubject: "Project",
    langAria: "PT, ver esta página em português",
    langAriaHome: "PT, página inicial em português",
    langHrefLang: "pt-PT",
  },

  footer: {
    label: "About the site",
    site: "This site",
    privacy: "Privacy",
  },

  skipLink: "Skip to content",

  home: {
    statement: "João Leite, product designer in Coimbra, Portugal.",
    sceneAlt:
      "A pen-drawn bear reels the river onto a stick, catches a fish, eats it and casts the river back.",
    motion: { pause: "Pause the animation", play: "Resume the animation" },
    contact: {
      subject: "Available.",
      detail: "For projects and product teams.",
      sleepingAlt: "The same bear, asleep beside its stick.",
      copy: "Copy email",
      copied: "Email copied",
      selected: "The browser did not allow copying. The address is selected.",
    },
    nextCase: "Next case study",
    allWork: "See the work",
    metaTitle: "Urso-Parvo Studio · João Leite, product designer",
    metaDescription:
      "Portfolio of João Leite, a product designer in Coimbra, Portugal. Case studies in product design, UX research and design systems.",
  },

  studio: studioEn,

  theme: {
    toLight: "Switch to the light theme",
    toDark: "Switch to the dark theme",
  },

  notFound: {
    heading: "This page does not exist.",
    action: "See the work",
  },
};
