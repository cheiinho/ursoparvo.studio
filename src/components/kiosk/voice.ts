import { useCallback, useEffect, useRef } from "react";
import type { KioskLang } from "@/content/kiosk/kiosk";

const LOCALES: Record<KioskLang, string> = { pt: "pt-PT", en: "en-GB", es: "es-ES", de: "de-DE" };

/**
 * The voice of the screen. What is said is also written in the caption, so it
 * can be followed without sound and where the browser has no voice.
 */
export function useVoice(on: boolean, lang: KioskLang) {
  const caption = useRef<HTMLParagraphElement>(null);

  const say = useCallback(
    (text: string) => {
      if (!on || !text) return;
      if (caption.current) caption.current.textContent = text;
      if (!("speechSynthesis" in window)) return;
      speechSynthesis.cancel();
      const words = new SpeechSynthesisUtterance(text);
      words.lang = LOCALES[lang];
      speechSynthesis.speak(words);
    },
    [on, lang],
  );

  useEffect(() => {
    if (!on || !("speechSynthesis" in window)) return;
    return () => speechSynthesis.cancel();
  }, [on]);

  return { say, caption };
}
