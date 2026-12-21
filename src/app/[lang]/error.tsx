"use client";

import { Button, Column, Grid } from "@carbon/react";
import { useParams } from "next/navigation";
import { useEffect } from "react";

const STRINGS = {
  pt: {
    heading: "Isto falhou.",
    body: "Tente de novo.",
    tryAgain: "Tentar de novo",
  },
  en: {
    heading: "Something broke.",
    body: "Please try again.",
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
    <Grid>
      <Column sm={4} md={8} lg={{ span: 12, offset: 2 }} className="hero hero--fill">
        <h1 className="type-display">{strings.heading}</h1>
        <p className="type-lede">{strings.body}</p>
        <Button onClick={() => reset()}>{strings.tryAgain}</Button>
      </Column>
    </Grid>
  );
}
