"use client";

import Link from "next/link";
import { useLayoutEffect } from "react";

const PLACE = "up-place";

type LangLinkProps = {
  href: string;
  /** Language of the page it goes to. */
  hrefLang: string;
  /** Starts with the text on screen, in that language. */
  label: string;
  /** The page has no translation: it goes to the other home, from the top. */
  fromTop: boolean;
  children: string;
};

/** One click to the same page in the other language, at the point where the reader was. */
export default function LangLink({ href, hrefLang, label, fromTop, children }: LangLinkProps) {
  useLayoutEffect(() => {
    try {
      const place = window.sessionStorage.getItem(PLACE);
      if (place === null) return;
      window.sessionStorage.removeItem(PLACE);
      window.scrollTo({ top: Number(place) * document.documentElement.scrollHeight, behavior: "instant" });
    } catch {
      // Storage unavailable: the page opens at the top.
    }
  }, []);

  const keepPlace = (event: React.MouseEvent) => {
    if (fromTop || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    try {
      window.sessionStorage.setItem(PLACE, String(window.scrollY / document.documentElement.scrollHeight));
    } catch {
      // Storage unavailable: the page opens at the top.
    }
  };

  return (
    <Link
      href={href}
      scroll={fromTop}
      onClick={keepPlace}
      className="site-header__link"
      aria-label={label}
      lang={hrefLang}
      hrefLang={hrefLang}
    >
      {children}
    </Link>
  );
}
