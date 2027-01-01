export const SITE = {
  name: "Urso-Parvo Studio",
  author: "João Leite",
  email: "olilei@proton.me",
  url: "https://ursoparvo.studio",
} as const;

/** The author elsewhere. */
export const ELSEWHERE = {
  photography: "https://www.joaoleite.com",
  instagram: "https://www.instagram.com/sorryimleite",
  threads: "https://www.threads.com/@sorryimleite",
  linkedin: "https://www.linkedin.com/in/sorryimleite",
} as const;

/** Every invitation to talk opens the visitor's own email app, with the subject written. */
export const contactHref = (subject: string) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
