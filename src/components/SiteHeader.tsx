"use client";

import {
  Header,
  HeaderContainer,
  HeaderGlobalAction,
  HeaderGlobalBar,
  HeaderMenuButton,
  HeaderMenuItem,
  HeaderName,
  HeaderNavigation,
  HeaderSideNavItems,
  SideNav,
  SideNavItems,
  SkipToContent,
} from "@carbon/react";
import { Moon, Sun } from "@carbon/icons-react";
import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { BEAR_LOGO } from "@/constants/bear";
import type { HeaderDict, ThemeDict } from "@/content/dict/types";
import { applyTheme, isDarkNow, storeTheme, subscribeTheme } from "@/lib/theme";

export type NavKey = "work" | "studio" | "contact";

type SiteHeaderProps = {
  header: HeaderDict;
  theme: ThemeDict;
  skipLink: string;
  homeHref: string;
  links: Record<NavKey, string>;
  current?: NavKey;
  langHref: string;
  langAria: string;
};

/** Carbon UI shell header: name, main navigation, theme and language. */
export default function SiteHeader({
  header,
  theme,
  skipLink,
  homeHref,
  links,
  current,
  langHref,
  langAria,
}: SiteHeaderProps) {
  const dark = useSyncExternalStore(subscribeTheme, isDarkNow, () => false);
  const items: { key: NavKey; label: string }[] = [
    { key: "work", label: header.workLabel },
    { key: "studio", label: header.studioLabel },
    { key: "contact", label: header.contactLabel },
  ];

  const toggleTheme = () => {
    const next = isDarkNow() ? "light" : "dark";
    storeTheme(next);
    applyTheme(next);
  };

  const navItems = items.map((item) => (
    <HeaderMenuItem
      key={item.key}
      as={Link}
      href={links[item.key]}
      isActive={current === item.key}
      aria-current={current === item.key ? "page" : undefined}
    >
      {item.label}
    </HeaderMenuItem>
  ));

  return (
    <HeaderContainer
      render={({ isSideNavExpanded, onClickSideNavExpand }) => (
        <Header aria-label={header.logoAlt}>
          <SkipToContent href="#conteudo-principal">{skipLink}</SkipToContent>
          <HeaderMenuButton
            aria-label={isSideNavExpanded ? header.menuClose : header.menuOpen}
            onClick={onClickSideNavExpand}
            isActive={isSideNavExpanded}
            aria-expanded={isSideNavExpanded}
          />
          <HeaderName as={Link} href={homeHref} prefix="" className="site-brand" aria-label={header.homeAria}>
            <Image
              src={BEAR_LOGO.src}
              alt=""
              width={BEAR_LOGO.width}
              height={BEAR_LOGO.height}
              className="site-brand__logo"
              priority
            />
            <span className="site-brand__name">{header.logoAlt}</span>
          </HeaderName>
          <HeaderNavigation aria-label={header.navLabel}>{navItems}</HeaderNavigation>
          <HeaderGlobalBar>
            <Link
              href={langHref}
              className="site-lang"
              aria-label={langAria}
              hrefLang={header.langHrefLang}
              lang={header.langHrefLang}
            >
              {header.langLabel}
            </Link>
            <HeaderGlobalAction
              aria-label={dark ? theme.toLight : theme.toDark}
              tooltipAlignment="end"
              onClick={toggleTheme}
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </HeaderGlobalAction>
          </HeaderGlobalBar>
          <SideNav
            aria-label="Menu"
            expanded={isSideNavExpanded}
            isPersistent={false}
            onSideNavBlur={onClickSideNavExpand}
          >
            <SideNavItems>
              <HeaderSideNavItems>{navItems}</HeaderSideNavItems>
            </SideNavItems>
          </SideNav>
        </Header>
      )}
    />
  );
}
