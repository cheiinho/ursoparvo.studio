"use client";

import { useParams } from "next/navigation";

/** Shows the version for the language in the address. not-found.tsx gets no props. */
export default function ByLanguage({ pt, en }: { pt: React.ReactNode; en: React.ReactNode }) {
  const { lang } = useParams<{ lang?: string }>();
  return lang === "en" ? en : pt;
}
