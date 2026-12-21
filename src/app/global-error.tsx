"use client";

import { Button, Column, Grid } from "@carbon/react";
import { useEffect } from "react";
import { nudica } from "@/lib/fonts";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@/styles/carbon.scss";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="pt-PT" className={nudica.variable}>
      <body className={nudica.className}>
        <Grid as="main">
          <Column sm={4} md={8} lg={{ span: 12, offset: 2 }} className="hero hero--fill">
          <h1 className="type-display">Isto falhou.</h1>
          <p className="type-lede">
            Tente de novo. <span lang="en">Something broke, please try again.</span>
          </p>
          <Button onClick={() => reset()}>Tentar de novo</Button>
          </Column>
        </Grid>
      </body>
    </html>
  );
}
