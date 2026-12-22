"use client";

import { useEffect, useReducer, useState } from "react";
import type { KioskLang } from "@/content/buyon/kiosk";
import { initialMachine, reduce } from "@/content/buyon/machine";
import type { SimulatorText } from "@/content/buyon/types";
import Hardware, { Hatch } from "./Hardware";
import Kiosk from "./Kiosk";
import Remote from "./Remote";

const CHECK_MS = 1200;
const DROP_MS = 1100;

/** The machine, what surrounds it, and the panel that manages it. One state for the three. */
export default function Simulator({ t, lang }: { t: SimulatorText; lang: KioskLang }) {
  const [machine, dispatch] = useReducer(reduce, undefined, initialMachine);
  const [screenLang, setScreenLang] = useState(lang);
  const checking = machine.payment?.status === "checking";
  const delivering = machine.screen.name === "dispense";

  useEffect(() => {
    if (!checking) return;
    const timer = setTimeout(() => dispatch({ type: "settle" }), CHECK_MS);
    return () => clearTimeout(timer);
  }, [checking]);

  useEffect(() => {
    if (!delivering) return;
    const timer = setTimeout(() => dispatch({ type: "drop" }), DROP_MS);
    return () => clearTimeout(timer);
  }, [delivering, machine.units]);

  const shared = { machine, dispatch, t, lang };
  return (
    <div className="by-sim case-wide">
      <div className="by-machine">
        <Kiosk machine={machine} dispatch={dispatch} lang={screenLang} onLang={setScreenLang} />
        <Hatch {...shared} />
      </div>
      <div className="by-side">
        <Hardware {...shared} />
        <Remote {...shared} />
      </div>
    </div>
  );
}
