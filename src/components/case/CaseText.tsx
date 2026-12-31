"use client";

import { createContext, useContext } from "react";
import type { Lang } from "@/lib/i18n";

/** What the marks of a text need to know about the page: its language and the order of its notes. */
type CaseText = { lang: Lang; notes: readonly string[] };

const Context = createContext<CaseText | null>(null);

export function CaseTextProvider({ lang, notes, children }: CaseText & { children: React.ReactNode }) {
  return <Context value={{ lang, notes }}>{children}</Context>;
}

export function useCaseText(): CaseText {
  const value = useContext(Context);
  if (!value) throw new Error("Marked text outside a case study");
  return value;
}
