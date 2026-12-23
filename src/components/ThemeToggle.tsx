"use client";

import type { ThemeDict } from "@/content/dict/types";
import { applyTheme, storeTheme, type ThemeMode } from "@/lib/theme";
import { isDarkApplied, useDark } from "@/lib/useDark";

type ThemeToggleProps = {
  labels: ThemeDict;
  className?: string;
};

export default function ThemeToggle({ labels, className = "" }: ThemeToggleProps) {
  const dark = useDark() === true;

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
      <span className="theme-dot" aria-hidden="true" />
    </button>
  );
}
