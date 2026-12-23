"use client";

import { useEffect } from "react";
import { useDark } from "@/lib/useDark";

/** The browser bar follows the theme on screen, which may not be the system's. */
export default function ThemeColor({ light }: { light: string }) {
  const dark = useDark();
  useEffect(() => {
    if (dark === null) return;
    const meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.content = dark ? "#000000" : light;
    document.head.append(meta);
    return () => meta.remove();
  }, [dark, light]);
  return null;
}
