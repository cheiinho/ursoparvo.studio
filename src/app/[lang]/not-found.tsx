import { Column, Grid } from "@/components/carbon";
import { ButtonLink, TextLink } from "@/components/carbon-links";
import PublicShell from "@/components/PublicShell";
import { getDict } from "@/content/dict";
import { HOME_PATH } from "@/lib/i18n";

// not-found.js receives no props, so this page stacks both languages.
export default function NotFound() {
  const pt = getDict("pt");
  const en = getDict("en");

  return (
    <PublicShell
      lang="pt"
      header={pt.header}
      skipLink={pt.skipLink}
      theme={pt.theme}
      langHref={HOME_PATH.en}
    >
      <Grid>
        <Column sm={4} md={8} lg={{ span: 12, offset: 2 }} className="hero hero--fill">
        <h1 className="type-display">{pt.notFound.heading}</h1>
        <ButtonLink href={HOME_PATH.pt}>{pt.notFound.action}</ButtonLink>
        <p className="type-lede" lang="en">
          {en.notFound.heading}{" "}
          <TextLink href={HOME_PATH.en} inline>
            {en.notFound.action}
          </TextLink>
        </p>
        </Column>
      </Grid>
    </PublicShell>
  );
}
