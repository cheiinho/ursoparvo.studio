import type { InfoPages } from "./types";

export const pagesEn: InfoPages = {
  site: {
    title: "This site",
    metaDescription:
      "How the Urso-Parvo Studio site was written and made: writing rules, components, accessibility and credits.",
    intro:
      "The cases show work made for others. This page shows how the site you are looking at was made.",
    sections: [
      {
        title: "How it is written",
        items: [
          {
            term: "One destination, one name",
            detail: "The contact page had four names. One is left: Discuss a project.",
          },
          {
            term: "What changed comes first",
            detail:
              "A notice used to say: “Anomaly detected. Reforecast in progress in the affected queues.” It now gives the queue, the time and the gap: “Updating the Support forecast. Between 10:00 and 11:00, contacts ran about 30% above forecast.”",
          },
          {
            term: "Never say more than is known",
            detail:
              "“A single component for every market” became “One gallery, designed for 79 countries”. It was designed for all of them. How many use it is not known.",
          },
        ],
      },
      {
        title: "Components",
        items: [
          {
            term: "Form",
            detail:
              "Takes the first message. States: empty, with an error, sending, sent, not sent, open in the email app.",
          },
          {
            term: "Gallery",
            detail:
              "Shows 3 to 8 tiles. States: three columns, list, open at full size, video stopped, with warnings.",
          },
          {
            term: "Evidence label",
            detail:
              "Says where each part of a case comes from: measured data, research evidence, requirement, project context, reconstructed interface, design exploration or illustrative.",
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
            term: "Still to be tested",
            detail: "Screen readers, such as VoiceOver and NVDA, and other browsers.",
          },
          {
            term: "Known failures",
            detail:
              "In the interfaces rebuilt for the cases, some controls are small for a finger, and one button loses contrast when the pointer is over it.",
          },
        ],
      },
      {
        title: "Credits",
        items: [
          { term: "Typeface", detail: "Inter, under the SIL Open Font License." },
          { term: "Photography", detail: "Unsplash, in the Carpool case." },
          {
            term: "AI-generated images",
            detail: "The images and videos in Global Gallery. The car is fictional.",
          },
          { term: "Technology", detail: "Next.js and React, hosted on Vercel." },
        ],
      },
    ],
    contact: "Found a barrier? Write to",
    reviewed: "Page reviewed on 22 December 2026.",
  },
  privacy: {
    title: "Privacy",
    metaDescription:
      "What data the Urso-Parvo Studio form receives, where it goes and what the site keeps in your browser.",
    intro: "The site receives data in one place only: the contact form.",
    sections: [
      {
        title: "The form",
        items: [
          { term: "Who receives the data", detail: "João Pedro Leite, Urso-Parvo Studio, Coimbra, Portugal." },
          { term: "What data", detail: "Your name, your email address and what you write in the message." },
          {
            term: "What the site does with it",
            detail: "It sends the message to the studio’s email. The site keeps no copy.",
          },
          {
            term: "Where it goes",
            detail:
              "The message is sent through Resend, which stores data in the United States. The site is hosted on Vercel.",
          },
        ],
      },
      {
        title: "In your browser",
        paragraphs: [
          "The site uses no cookies and no visitor analytics. It keeps one thing in your browser: the light or dark theme, if you choose one.",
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
    reviewed: "Page reviewed on 22 December 2026.",
  },
};
