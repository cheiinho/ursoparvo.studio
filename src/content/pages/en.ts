import type { InfoPages } from "./types";

export const pagesEn: InfoPages = {
  site: {
    title: "This site",
    metaDescription:
      "How the Urso-Parvo Studio site was written and made: writing rules, components, accessibility and credits.",
    intro:
      "How the site was written, built and tested, and who owns the materials it uses.",
    sections: [
      {
        title: "How it is written",
        items: [
          {
            term: "One destination, one name",
            detail: "The invitation to talk had four names. One is left: Contact me.",
          },
          {
            term: "What changed comes first",
            detail:
              "A notice used to say: “Anomaly detected. Reforecast in progress in the affected queues.” It now gives the queue, the time and the gap: “Updating the Support forecast. Between 10:00 and 11:00, contacts ran about 30% above forecast.”",
          },
          {
            term: "Never say more than is known",
            detail:
              "The Global Gallery case says the component was designed for 79 countries. It does not say how many use it, because that is not known.",
          },
        ],
      },
      {
        title: "Components",
        items: [
          {
            term: "Gallery",
            detail:
              "Shows 3 to 8 tiles. States: three columns, list, open at full size, video stopped, with warnings.",
          },
          {
            term: "Evidence label",
            detail:
              "Says where each part of the cases done for clients comes from: measured data, research evidence, requirement, project context, reconstructed interface, design exploration or estimate.",
          },
          {
            term: "As found and Exploration",
            detail:
              "Puts the screen as it was found beside the recommendation. The one as found is never corrected: it is evidence.",
          },
        ],
      },
      {
        title: "Accessibility",
        paragraphs: ["The aim is WCAG 2.2 level AA. The site does not claim conformance yet."],
        items: [
          {
            term: "What was tested",
            detail:
              "Every page, in both languages, in light and dark themes, at 320 and 1440 px, by keyboard and with the axe tool, in Chromium.",
          },
          {
            term: "Animation",
            detail:
              "The animation on the home page has a button to stop it. For anyone whose system asks for less motion, it starts stopped.",
          },
          {
            term: "Still to be tested",
            detail: "Screen readers, such as VoiceOver and NVDA, and other browsers.",
          },
          {
            term: "Known failures",
            detail:
              "In the Kiosk case, the screen of the machine is scaled down to fit the page. On a phone, its text is small to read. In the elo case, the home page of the product appears as a picture, so its text cannot be enlarged on its own.",
          },
        ],
      },
      {
        title: "Credits",
        items: [
          { term: "Typeface", detail: "Apfel Grotezk, by Collletttivo, and Inter in the interfaces of the cases. Both under the SIL Open Font License." },
          { term: "Photography", detail: "Unsplash, in the Carpool and elo cases." },
          {
            term: "AI-generated images",
            detail: "The images and videos in Global Gallery.",
          },
          { term: "Technology", detail: "Next.js and React, hosted on Vercel." },
        ],
      },
    ],
    contact: "Found a barrier? Write to",
    reviewed: "Page reviewed on 30 December 2026.",
  },
  privacy: {
    title: "Privacy",
    metaDescription:
      "What data Urso-Parvo Studio receives when you write, and what the site keeps in your browser.",
    intro: "The site has no forms. Contact is by email.",
    sections: [
      {
        title: "If you write an email",
        items: [
          { term: "Who receives it", detail: "João Pedro Leite, Urso-Parvo Studio, Coimbra, Portugal." },
          { term: "What data", detail: "Your address and what you write in the message." },
          { term: "What for", detail: "To reply. The message does not pass through the site." },
          { term: "Where the site is", detail: "Hosted on Vercel." },
        ],
      },
      {
        title: "In your browser",
        paragraphs: [
          "The site uses no cookies and no visitor analytics. It keeps in your browser the light or dark theme, if you choose one, and, for a moment, your place on the page when you change language.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "You can ask to see, correct or delete your data. You can also complain to the CNPD, the Portuguese data protection authority.",
        ],
      },
    ],
    contact: "For any request, write to",
    reviewed: "Page reviewed on 25 December 2026.",
  },
};
