"use client";

import { useSyncExternalStore } from "react";
import type { ThemeDict } from "@/content/dict/types";
import {
  applyTheme,
  readStoredTheme,
  storeTheme,
  type ThemeMode,
} from "@/lib/theme";
import Icon from "@/components/case/Icon";

type ThemeToggleProps = {
  labels: ThemeDict;
  className?: string;
};

function isDarkApplied(): boolean {
  return document.documentElement.classList.contains("dark");
}

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onMediaChange = () => {
    if (readStoredTheme() === "system") {
      applyTheme("system");
    }
    onChange();
  };
  // Older Safari only has addListener on MediaQueryList.
  if (media.addEventListener) media.addEventListener("change", onMediaChange);
  else media.addListener(onMediaChange);

  return () => {
    observer.disconnect();
    if (media.removeEventListener) media.removeEventListener("change", onMediaChange);
    else media.removeListener(onMediaChange);
  };
}

export default function ThemeToggle({ labels, className = "" }: ThemeToggleProps) {
  const dark = useSyncExternalStore(subscribe, isDarkApplied, () => false);

  const toggle = () => {
    const next: ThemeMode = isDarkApplied() ? "light" : "dark";
    applyTheme(next);
    storeTheme(next);
  };

  return (
    <button
      type="button"
      className={`theme-link ${className}`.trim()}
      onClick={toggle}
      aria-label={dark ? labels.toLight : labels.toDark}
    >
      <span className="theme-icon theme-icon--moon">
        <Icon name="moon" />
      </span>
      <span className="theme-icon theme-icon--sun">
        <Icon name="sun" />
      </span>
    </button>
  );
}
