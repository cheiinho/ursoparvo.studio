"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

type MenuLink = { href: string; label: string; current?: "page" | "true" };

type Props = {
  openLabel: string;
  closeLabel: string;
  label: string;
  links: MenuLink[];
};

/** Small screens only: one menu button in place of the wordmark, sections and studio cross. */
export default function MobileMenu({ openLabel, closeLabel, label, links }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // A link changes the page: close the panel when it does.
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="mobile-menu">
      <button
        ref={buttonRef}
        type="button"
        className="theme-link mobile-menu__button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={open ? "menu-glyph is-open" : "menu-glyph"} aria-hidden="true" />
      </button>
      <nav id={panelId} className="mobile-menu__panel" aria-label={label} hidden={!open}>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="mobile-menu__link"
                aria-current={link.current}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
