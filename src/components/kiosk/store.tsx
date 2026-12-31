"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";
import { complete } from "@/content/kiosk/catalogue";
import { passes } from "@/content/kiosk/campaigns";
import type { KioskLang } from "@/content/kiosk/kiosk";
import {
  initialMachine,
  isPending,
  reduce,
  type Action,
  type Config,
  type Machine,
  type Venue,
} from "@/content/kiosk/machine";
import type { SimulatorText } from "@/content/kiosk/types";

const CHECK_MS = 1200;
const RECONNECT_MS = 5000;
const DROP_MS = 1100;

/** A machine that also takes its time: payments are confirmed and products come out one by one. */
export function useMachine(venue: Venue, held = false, config?: Config): [Machine, Dispatch<Action>] {
  const [machine, dispatch] = useReducer(reduce, venue, (at) => initialMachine(at, config));
  const pending = isPending(machine.payment);
  const lost = machine.payment?.status === "unknown";
  const delivering = machine.screen.name === "dispense" && !held;

  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => dispatch({ type: "settle" }), lost ? RECONNECT_MS : CHECK_MS);
    return () => clearTimeout(timer);
  }, [pending, lost]);

  useEffect(() => {
    if (!delivering) return;
    const timer = setTimeout(() => dispatch({ type: "drop" }), DROP_MS);
    return () => clearTimeout(timer);
  }, [delivering, machine.units]);

  return [machine, dispatch];
}

type Store = {
  machine: Machine;
  dispatch: Dispatch<Action>;
  t: SimulatorText;
  /** Language of the page, not of the screen. */
  lang: KioskLang;
  /** What the operator is editing. The machine only changes when it is published. */
  draft: Config;
  edit: (part: Partial<Config> | ((draft: Config) => Partial<Config>)) => void;
  publish: () => void;
  state: "published" | "changes" | "waiting" | "blocked" | "unfinished";
};

const StoreContext = createContext<Store | null>(null);

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("Used outside <KioskProvider>");
  return store;
}

/** One machine for the whole page: the screen, the operator and the phone all talk to it. */
export default function KioskProvider({
  t,
  lang,
  children,
}: {
  t: SimulatorText;
  lang: KioskLang;
  children: ReactNode;
}) {
  const [machine, dispatch] = useMachine("vending");
  const live = machine.pending ?? machine.config;
  const [draft, setDraft] = useState<Config>(live);

  const store = useMemo<Store>(
    () => ({
      machine,
      dispatch,
      t,
      lang,
      draft,
      edit: (part) => setDraft((d) => ({ ...d, ...(typeof part === "function" ? part(d) : part) })),
      publish: () => dispatch({ type: "publish", config: draft }),
      state:
        draft === live
          ? machine.pending
            ? "waiting"
            : "published"
          : !draft.campaigns.every(passes)
            ? "blocked"
            : complete(draft)
              ? "changes"
              : "unfinished",
    }),
    [machine, dispatch, t, lang, draft, live],
  );
  return <StoreContext value={store}>{children}</StoreContext>;
}
