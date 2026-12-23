"use client";

import { useSyncExternalStore } from "react";
import { applyTheme, readStoredTheme } from "@/lib/theme";

export function isDarkApplied(): boolean {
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

/** The theme on screen; null on the server, which cannot know it. */
export function useDark(): boolean | null {
  return useSyncExternalStore<boolean | null>(subscribe, isDarkApplied, () => null);
}
