import type { Dict } from "./types";

export const en: Dict = {
  site: {
    title: "Urso-Parvo Studio",
    description:
      "João Pedro Leite’s studio, in Coimbra. Visual identity, product design and UX research.",
  },

  header: {
    studioLabel: "Studio",
    sectionsLabel: "Main navigation",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    menuTagline: "Visual identity · Graphic design · Art direction · Product · UX research",
    workNav: "Work",
    contactNav: "Discuss a project",
    langLabel: "PT",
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
    intro:
      "Urso-Parvo is João Pedro Leite’s studio, in Coimbra. It designs brands and digital products the same way: the reason to exist first, the form second.",
    scene: {
      alt: "A pen-drawn bear misses a fish, sits down, reels in the river with a stick and eats the fish.",
      play: "Play animation",
      pause: "Pause animation",
    },
    ctaLabel: "Discuss a project",
    nextCase: "Next case study",
    allWork: "See the work",
    metaTitle: "Urso-Parvo Studio · Brands and digital products",
    metaDescription:
      "João Pedro Leite’s studio, in Coimbra. Visual identity, product design and UX research. Case studies that state what is known and what is not.",
  },

  studio: {
    title: "The studio.",
    essay: [
      "An identity is not a trend. Trends pass. Fashions change. Time asks for different things.",
      "An identity can belong to its time without becoming defined by it. It can change shape, explore new languages and adapt to different moments without losing what makes it recognisable.",
      "Because a brand is not complete the day it is presented. It is more like a seed. It has roots, but it also has room to grow. It needs to be tended, used, tested and exposed to the world. It needs time to reveal what it can become.",
      "Putting a seed in the ground and waiting for the rain to do the rest is not cultivation. The same is true of identity. A symbol, a colour palette and a set of guidelines do not make a brand exist. They are the beginning of a system that gains meaning through the people, choices and experiences that give it life.",
      "So the question is not simply whether an identity is beautiful or ugly. Beauty is too relative to be a useful measure. The questions are different.",
    ],
    questions: [
      "What does it need to say?",
      "What does it need to make people feel?",
      "What kind of character should it have?",
      "How does it want to be recognised?",
      "And how can it continue to answer those questions as the world around it changes?",
    ],
    closing: [
      "A strong identity does not need to look current forever. It needs a reason to continue existing.",
      "That reason lives in the roots. Everything else can grow.",
    ],
    bridge:
      "The same holds for a digital product: before the screen there is a reason for it to exist, and that is where the cases on this site begin.",
    note: "João Pedro Leite, working from Coimbra.",
    invite: {
      cta: "Discuss a project",
    },
    metaTitle: "Studio · Urso-Parvo Studio",
    metaDescription: "João Pedro Leite’s studio, in Coimbra. Brands and digital products that start from the reason to exist.",
  },


  contact: {
    title: "Discuss a project",
    metaDescription: "Talk to João Pedro Leite about a brand or a digital product.",
    intro: "Share the essentials. The reply comes by email.",
    fields: {
      about: "What are you working on?",
      change: "What would you like to be different?",
      timing: "When are you thinking of starting?",
      name: "Name",
      email: "Email",
    },
    optional: "(optional)",
    limit: "Up to 2,000 characters.",
    errors: {
      about: "Say what you are working on, even in a few words.",
      name: "Enter your name.",
      emailEmpty: "Enter the email address where you want the reply.",
      emailInvalid: "This email address looks incomplete. Example: name@domain.com",
    },
    privacyLink: "Read the privacy notice",
    submit: "Send message",
    sending: "Sending…",
    subjectPrefix: "Project",
    sentConfirmation: "Message sent. The reply will go to {email}.",
    sendError:
      "Your message was not sent. Your text is still here. Try again or write to {email}.",
    openEmail: "Open in email",
    copy: "Copy message",
    copyFailed: "The message was not copied. Select the text in the form.",
    copied: "Message copied.",
    sentNote:
      "Your message has not been sent yet. It is open in your email app: send it from there. If nothing opened, write to:",
  },

  theme: {
    toLight: "Switch to the light theme",
    toDark: "Switch to the dark theme",
  },

  notFound: {
    heading: "This page does not exist.",
    action: "See the work",
  },
};
