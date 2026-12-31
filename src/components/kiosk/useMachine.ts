import { useEffect, useMemo, useReducer, useState } from "react";
import type { KioskLang } from "@/content/kiosk/kiosk";
import { NO_PREFS, type PrefId } from "@/content/kiosk/prefs";
import { finished, NEW_SALE, step, type PerProduct, type Sale, type SaleAction } from "@/content/kiosk/sale";
import type { Panel } from "./Screen";
import { useVoice } from "./voice";

/** Seconds to choose, and then to answer the question that comes before starting over (WCAG 2.2.1). */
const TIME = { usual: { choose: 60, answer: 20 }, calm: { choose: 300, answer: 60 } };

/** What the machine does by itself: the bank answers, the shelves let go, the light comes back. */
function reactionTo(sale: Sale): readonly [ms: number, type: "light" | "answer" | "eject"] | null {
  if (sale.dark) return [2400, "light"];
  if (sale.payment === "checking") return [1200, "answer"];
  if (sale.payment === "unknown") return [3200, "answer"];
  return sale.view === "collect" && !finished(sale) ? [1300, "eject"] : null;
}

/** One machine and whoever is in front of it: the purchase, the aids, the language and the time left. */
export function useMachine({
  prices,
  lang: firstLang,
  from,
  watched,
}: {
  prices: PerProduct;
  lang: KioskLang;
  from?: Partial<Sale>;
  /** In view, and not playing by itself. Time only counts for someone who is there. */
  watched: boolean;
}) {
  const reduce = useMemo(() => step(prices), [prices]);
  const [sale, dispatch] = useReducer(reduce, { ...NEW_SALE, ...from });
  const [prefs, setPrefs] = useState(NO_PREFS);
  const [lang, setLang] = useState(firstLang);
  const [panel, setPanel] = useState<Panel>(null);
  const [used, setUsed] = useState(false);
  const [left, setLeft] = useState(TIME.usual.choose);
  const { say, caption } = useVoice(prefs.voice, lang);
  const time = prefs.calm ? TIME.calm : TIME.usual;

  useEffect(() => {
    const next = reactionTo(sale);
    if (!next) return;
    const timer = setTimeout(() => dispatch({ type: next[1] }), next[0]);
    return () => clearTimeout(timer);
  }, [sale]);

  const deciding = sale.view !== "start" && sale.view !== "collect" && !reactionTo(sale);
  const counting = watched && used && (panel === "time" || (panel === null && deciding));
  useEffect(() => {
    if (!counting) return;
    const timer = setTimeout(() => {
      if (left > 1) setLeft(left - 1);
      else if (panel === null) {
        setPanel("time");
        setLeft(time.answer);
      } else {
        // Nobody answered: the next person finds the machine as new
        dispatch({ type: "home" });
        setPrefs(NO_PREFS);
        setLang(firstLang);
        setPanel(null);
        setUsed(false);
        setLeft(TIME.usual.choose);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [counting, left, panel, time, firstLang]);

  /** Someone did something, so the time starts again. */
  const touch = (calm = prefs.calm) => {
    setUsed(true);
    setLeft((calm ? TIME.calm : TIME.usual).choose);
  };
  const seconds = counting ? left : time.choose;

  return {
    sale,
    /** For the demonstration, which is nobody. */
    dispatch,
    prefs,
    setPrefs,
    toggle: (id: PrefId) => {
      const next = { ...prefs, [id]: !prefs[id] };
      setPrefs(next);
      touch(next.calm);
    },
    panel,
    setPanel,
    caption,
    /** Everything the screen needs. */
    screen: {
      sale,
      prices,
      prefs,
      lang,
      panel,
      say,
      clock: `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`,
      send: (action: SaleAction) => {
        dispatch(action);
        // What one person asked for is not kept for the next
        if (action.type === "home" || action.type === "collect") {
          setPrefs(NO_PREFS);
          setLang(firstLang);
          touch(false);
        } else touch();
      },
      onLang: (next: KioskLang) => {
        setLang(next);
        touch();
      },
      onPanel: (next: Panel) => {
        setPanel(next);
        touch();
      },
    },
  };
}
