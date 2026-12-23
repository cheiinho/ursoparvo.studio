export const SITE = {
  name: "Urso-Parvo Studio",
  wordmark: ["Urso-Parvo", "Studio"],
  email: "olilei@proton.me",
  url: "https://ursoparvo.studio",
} as const;

/** Every invitation to talk opens the visitor's own email app, with the subject written. */
export const contactHref = (subject: string) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
