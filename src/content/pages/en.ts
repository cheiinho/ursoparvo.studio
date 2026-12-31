import type { InfoPages } from "./types";

export const pagesEn: InfoPages = {
  site: {
    title: "This site",
    detail: "How it was written, made and tested.",
    metaDescription:
      "How the Urso-Parvo Studio site was written and made: what changed, writing rules, components, tests and credits.",
    sections: [
      {
        title: "What changed",
        detail: "All six cases now share one page.",
        items: [
          {
            term: "Summary first",
            detail:
              "Each case opens with its title, a picture and four lines: problem, role, what was done and outcome. Method, sums and exceptions sit in blocks that open.",
          },
          {
            term: "Shorter pages",
            detail: "On a phone, five of the cases are now 17% to 36% shorter.",
          },
          {
            term: "One typeface, six sizes",
            detail: "The text of the site uses a single family in two weights. An automated test refuses a seventh size.",
          },
        ],
      },
      {
        title: "Writing",
        detail: "Short sentences, and only what can be shown.",
        items: [
          {
            term: "One destination, one name",
            detail: "The invitation to talk had four names. One is left: Contact me.",
          },
          {
            term: "Say what happened",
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
        detail: "Three pieces designed for the cases.",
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
        title: "Tests",
        detail: "What was checked, what fails and what is left.",
        items: [
          {
            term: "Accessibility",
            detail:
              "The aim is WCAG 2.2 level AA, and the site does not claim conformance yet. Every page was checked by keyboard and with the axe tool, in both languages, in light and dark themes, at 320, 390 and 1440 px, in Chromium.",
          },
          {
            term: "Animation",
            detail:
              "The animation on the home page has a button to stop it. For anyone whose system asks for less motion, it starts stopped.",
          },
          {
            term: "Speed",
            detail:
              "In Lighthouse, simulating a phone, the main picture or text of the home page and the cases appears in 2.5 seconds or less.",
          },
          {
            term: "What fails",
            detail:
              "In the Kiosk case, the screen of the machine is larger than a phone, so it is scaled down. Its smallest labels end up at about 10 pixels.",
          },
          {
            term: "Still to be tested",
            detail: "Screen readers, such as VoiceOver and NVDA, other browsers, and speed on a real phone.",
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
