"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import Icon from "@/components/case/Icon";

type MenuLink = { href: string; label: string; current?: "page" | "true" };

type Props = {
  openLabel: string;
  closeLabel: string;
  label: string;
  links: MenuLink[];
  /** Opens an email. Set apart from the sections, as a button at the foot of the menu. */
  action: { href: string; label: string };
};

/**
 * Small screens only: one button opens a full-screen menu in inverted colours
 * (black in light mode, yellow in dark). Focus stays inside while it is open;
 * Escape or a link closes it.
 */
export default function MobileMenu({ openLabel, closeLabel, label, links, action }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = [buttonRef.current, ...(panelRef.current?.querySelectorAll<HTMLElement>("a") ?? [])].filter(
        (item): item is HTMLElement => Boolean(item),
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    // Turned sideways, the menu gives way to the links: close it, or the page stays locked.
    const wide = window.matchMedia("(min-width: 900px)");
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    wide.addEventListener("change", onWide);
    return () => {
      wide.removeEventListener("change", onWide);
      root.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={open ? "mobile-menu is-open" : "mobile-menu"}>
      <button
        ref={buttonRef}
        type="button"
        className="theme-link mobile-menu__button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="menu-glyph" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>
      <div
        ref={panelRef}
        id={panelId}
        className="mobile-menu__panel"
        inert={!open}
      >
        <nav className="mobile-menu__nav" aria-label={label}>
          <ul className="mobile-menu__list">
            {links.map((link, index) => (
              <li key={link.href} style={{ "--i": index } as React.CSSProperties}>
                <Link
                  href={link.href}
                  className="mobile-menu__link"
                  aria-current={link.current}
                  onClick={() => setOpen(false)}
                >
                  <span className="mobile-menu__label">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <a href={action.href} className="home-cta mobile-menu__cta" onClick={() => setOpen(false)}>
            <Icon name="mail" inline />
            {action.label}
          </a>
        </nav>
      </div>
    </div>
  );
}
