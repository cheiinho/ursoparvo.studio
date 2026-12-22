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

const clean = (text: string | null | undefined) => (text ?? "").replace(/\s+/g, " ").trim();

/** What a blind person needs to hear about something on the screen. */
export function describe(element: HTMLElement, states: { on: string; off: string }): string {
  const more = element
    .getAttribute("aria-describedby")
    ?.split(" ")
    .map((id) => clean(document.getElementById(id)?.innerText));
  const pressed = element.getAttribute("aria-pressed");
  return [
    clean(element.getAttribute("aria-label") ?? element.innerText),
    ...(more ?? []),
    pressed === null ? "" : pressed === "true" ? states.on : states.off,
  ]
    .filter(Boolean)
    .join(", ");
}

/** Everything the keys can stop at, in reading order. An open panel hides the rest. */
export function stopsIn(screen: HTMLElement): HTMLElement[] {
  const scope = screen.querySelector("[role=dialog]") ?? screen;
  return [...scope.querySelectorAll<HTMLElement>("button:not(:disabled), [data-read]")].filter(
    (element) => element.getClientRects().length > 0,
  );
}

/** Scrolls the part of the screen that holds it, and never the page around the machine. */
export function reveal(element: HTMLElement) {
  const box = element.closest<HTMLElement>(".by-lines, .by-view, .by-sheet");
  if (!box) return;
  const outer = box.getBoundingClientRect();
  const inner = element.getBoundingClientRect();
  const scale = outer.height / box.offsetHeight || 1;
  if (inner.top < outer.top) box.scrollTop -= (outer.top - inner.top) / scale + 40;
  else if (inner.bottom > outer.bottom) box.scrollTop += (inner.bottom - outer.bottom) / scale + 40;
}
