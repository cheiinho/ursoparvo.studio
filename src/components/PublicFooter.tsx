import { Column, Grid } from "@/components/carbon";
import { TextLink } from "@/components/carbon-links";
import { SITE } from "@/content/site";

type PublicFooterProps = {
  langHref: string;
  langLabel: string;
  langAria: string;
  langHrefLang: string;
};

export default function PublicFooter({
  langHref,
  langLabel,
  langAria,
  langHrefLang,
}: PublicFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Grid className="site-footer__grid">
        <Column sm={4} md={4} lg={8} className="site-footer__brand">
          © {year} {SITE.name}
        </Column>
        <Column sm={4} md={4} lg={8} className="site-footer__links">
          <TextLink href={langHref} aria-label={langAria} lang={langHrefLang} hrefLang={langHrefLang}>
            {langLabel}
          </TextLink>
          <TextLink href={`mailto:${SITE.email}`}>{SITE.email}</TextLink>
        </Column>
      </Grid>
    </footer>
  );
}
