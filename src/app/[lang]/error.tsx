"use client";

import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { SITE } from "@/content/site";

const STRINGS = {
  pt: {
    heading: "A página não carregou.",
    body: "Tente de novo. Se continuar, escreva para",
    tryAgain: "Tentar de novo",
  },
  en: {
    heading: "This page did not load.",
    body: "Try again. If it continues, write to",
    tryAgain: "Try again",
  },
} as const;

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams<{ lang: string }>();
  const strings = params.lang === "en" ? STRINGS.en : STRINGS.pt;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      className="flex min-h-dvh flex-col items-center justify-center gap-6"
      style={{ padding: "var(--space-6)" }}
    >
      <p className="type-display">{strings.heading}</p>
      <p className="type-corpo text-secondary">{strings.body}{" "}
        <a href={`mailto:${SITE.email}`} className="text-link">
          {SITE.email}
        </a>
        .
      </p>
      <motion.button
        type="button"
        className="form-submit"
        onClick={() => reset()}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        {strings.tryAgain}
      </motion.button>
    </div>
  );
}
