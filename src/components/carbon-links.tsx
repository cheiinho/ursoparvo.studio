"use client";

import { Button, ClickableTile, Link as CarbonLink } from "@carbon/react";
import NextLink from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  kind?: "primary" | "secondary" | "tertiary" | "ghost";
  children: ReactNode;
};

/** Carbon button that navigates with the Next.js router. */
export function ButtonLink({ href, kind = "primary", children }: ButtonLinkProps) {
  return (
    <Button as={NextLink} href={href} kind={kind}>
      {children}
    </Button>
  );
}

type TextLinkProps = {
  href: string;
  children: ReactNode;
  lang?: string;
  hrefLang?: string;
  "aria-label"?: string;
  inline?: boolean;
};

/** Carbon link: Next.js routing for site paths, a plain anchor for mailto. */
export function TextLink({ href, children, inline, ...rest }: TextLinkProps) {
  if (href.startsWith("/")) {
    return (
      <CarbonLink as={NextLink} href={href} inline={inline} {...rest}>
        {children}
      </CarbonLink>
    );
  }
  return (
    <CarbonLink href={href} inline={inline} {...rest}>
      {children}
    </CarbonLink>
  );
}

type TileLinkProps = {
  href: string;
  hrefLang?: string;
  className?: string;
  children: ReactNode;
};

/** Carbon clickable tile. Its extra attributes reach the anchor, so hrefLang marks a page in another language. */
export function TileLink({ href, hrefLang, className, children }: TileLinkProps) {
  const anchor: AnchorHTMLAttributes<HTMLAnchorElement> = hrefLang ? { hrefLang } : {};
  return (
    <ClickableTile href={href} className={className} {...anchor}>
      {children}
    </ClickableTile>
  );
}
