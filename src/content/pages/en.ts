import type { InfoPages } from "./types";

export const pagesEn: InfoPages = {
  site: {
    title: "This site",
    detail: "Accessibility and credits.",
    metaDescription:
      "Accessibility of the Urso-Parvo Studio site: what was tested, what fails and what is left. Credits for typefaces and pictures.",
    sections: [
      {
        title: "Accessibility",
        detail: "The aim is WCAG 2.2 level AA.",
        items: [
          {
            term: "What was tested",
            detail:
              "Every page, by keyboard and with the axe tool, in both languages, in light and dark themes, at 320, 390 and 1440 px, in Chromium. The site does not claim conformance yet.",
          },
          {
            term: "What fails",
            detail:
              "In the Kiosk case, the screen of the machine is larger than a phone, so it is scaled down. Its smallest labels end up at about 10 pixels.",
          },
          {
            term: "Still to be tested",
            detail:
              "Screen readers, such as VoiceOver and NVDA, and other browsers.",
          },
        ],
      },
      {
        title: "Credits",
        detail: "Where the typefaces and pictures come from.",
        items: [
          { term: "Typeface", detail: "Apfel Grotezk, by Collletttivo, and Inter in the interfaces of the cases. Both under the SIL Open Font License." },
          { term: "Photography", detail: "Unsplash, in the elo case." },
          {
            term: "AI-generated images",
            detail: "The images and videos in Global Gallery.",
          },
          { term: "Technology", detail: "Next.js and React, hosted on Vercel." },
        ],
      },
    ],
    contact: "Found a barrier? Write to",
    reviewed: "Page reviewed on 31 December 2026.",
  },
  privacy: {
    title: "Privacy",
    detail: "No forms. Contact is by email.",
    metaDescription:
      "What data Urso-Parvo Studio receives when you write, and what the site keeps in your browser.",
    sections: [
      {
        title: "Your email",
        detail: "The message does not pass through the site.",
        items: [
          { term: "Who receives it", detail: "João Leite, Urso-Parvo Studio, Coimbra, Portugal." },
          { term: "What data", detail: "Your address and what you write in the message." },
          { term: "What for", detail: "To reply." },
          { term: "Where the site is", detail: "Hosted on Vercel." },
        ],
      },
      {
        title: "Your browser",
        detail: "No cookies and no visitor analytics.",
        paragraphs: [
          "The site keeps in your browser the light or dark theme, if you choose one, and, for a moment, your place on the page when you change language.",
        ],
      },
      {
        title: "Your rights",
        detail: "The data is still yours.",
        paragraphs: [
          "You can ask to see, correct or delete your data. You can also complain to the CNPD, the Portuguese data protection authority.",
        ],
      },
    ],
    contact: "For any request, write to",
    reviewed: "Page reviewed on 31 December 2026.",
  },
};
