import { studioEn } from "./studio";
import type { Dict } from "./types";

export const en: Dict = {
  site: {
    title: "Urso-Parvo Studio",
    description:
      "Portfolio of João Pedro Leite, a product designer in Coimbra, Portugal. Product design, UX research and visual identity.",
  },

  header: {
    sectionsLabel: "Main navigation",
    workNav: "Work",
    servicesNav: "Services",
    aboutNav: "About",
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
    statement: { subject: "João Pedro Leite.", detail: "Product designer in Coimbra, Portugal." },
    availability: "Available for new projects and to join product teams.",
    sceneAlt:
      "A pen-drawn bear reels the river onto a stick, catches a fish, eats it and casts the river back.",
    motion: { pause: "Pause the animation", play: "Resume the animation" },
    work: { subject: "Work.", detail: "Six projects, from 2020 to 2026." },
    others: { caption: "Other case studies", case: "Case", role: "Role", year: "Year" },
    services: {
      subject: "Services.",
      detail: "What I do and what you get.",
      receiveLabel: "What you get",
      proofLabel: "Where to see it",
      items: [
        {
          title: "Product design",
          what: "Interfaces and design systems, from the first flow to the error states.",
          receive: "Flows, desktop and mobile screens, a prototype and documented components.",
          proof: ["global-gallery", "intraday-reforecasting"],
        },
        {
          title: "User research and service design",
          what: "Finding out what stops people, before deciding what to build.",
          receive: "Findings with their evidence, recommendations, personas and a model of the service.",
          proof: ["carpool", "desk-booking"],
        },
        {
          title: "Visual identity",
          what: "A brand people recognise on screen, on paper and in the street.",
          receive: "Logo, colour, type, imagery and voice, in a brand book with the rules for using them.",
          proof: ["elo"],
        },
      ],
      start: {
        title: "How it starts",
        steps: [
          { title: "An email", detail: "Say what you need to solve, and by when." },
          { title: "A conversation", detail: "About the people who will use it, what already exists and the limits." },
          { title: "A proposal", detail: "With scope, timing and price, in writing." },
        ],
      },
    },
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
    metaTitle: "Urso-Parvo Studio · João Pedro Leite, product designer",
    metaDescription:
      "Portfolio of João Pedro Leite, a product designer in Coimbra, Portugal. Case studies in product design, UX research and design systems.",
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
