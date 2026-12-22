"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useId,
  useReducer,
  type ReactNode,
} from "react";
import type { PlaceId, SceneView, ShellState, StepId } from "@/content/intraday/types";

type Destination = "forecast" | "schedule";

type State = {
  place: PlaceId;
  showPrevious: boolean;
  /** Set when the visitor opens the affected period from an issue, so the destination can take focus. */
  destination: Destination | null;
  reforecastOn: boolean;
  panelOpen: boolean;
  panelSeen: boolean;
  filterOn: boolean;
};

type Action =
  | { type: "place"; place: PlaceId }
  | { type: "previous"; on: boolean }
  | { type: "destination"; destination: Destination }
  | { type: "reforecast"; on: boolean }
  | { type: "panel"; open: boolean }
  | { type: "filter"; on: boolean };

function initialOf(view: SceneView): State {
  return {
    place: view.place,
    showPrevious: view.showPrevious ?? false,
    destination: null,
    reforecastOn: view.reforecastOn ?? false,
    panelOpen: view.panelOpen ?? false,
    panelSeen: view.panelOpen ?? false,
    filterOn: false,
  };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "place":
      return { ...state, place: action.place, destination: null, panelOpen: false };
    case "previous":
      return { ...state, showPrevious: action.on };
    case "destination":
      return {
        ...state,
        destination: action.destination,
        place: action.destination === "forecast" ? "forecast" : "teamSchedule",
        panelOpen: false,
      };
    case "reforecast":
      return { ...state, reforecastOn: action.on };
    case "panel":
      return { ...state, panelOpen: action.open, panelSeen: action.open ? true : state.panelSeen };
    case "filter":
      return { ...state, filterOn: action.on };
    default:
      return state;
  }
}

type Value = State & {
  phase: StepId;
  /** Id of the heading that takes focus at a destination, unique per scene. */
  periodId: (destination: Destination) => string;
  /** The heading of the issues page, where focus lands when a button leads there. */
  titleId: string;
  shell: ShellState;
  unread: boolean;
  nav: boolean;
  setPlace: (place: PlaceId) => void;
  setShowPrevious: (on: boolean) => void;
  openPeriod: (destination: Destination) => void;
  setReforecast: (on: boolean) => void;
  setPanel: (open: boolean) => void;
  setFilter: (on: boolean) => void;
};

const ExperienceContext = createContext<Value | null>(null);

function shellOf(phase: StepId): ShellState {
  if (phase >= 5) return "updated";
  if (phase === 4) return "inProgress";
  return "watching";
}

export function ExperienceProvider({ view, children }: { view: SceneView; children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, view, initialOf);

  const uid = useId();
  const periodId = useCallback(
    (destination: Destination) => `${uid}-${destination}-period`,
    [uid],
  );
  const setPlace = useCallback((place: PlaceId) => dispatch({ type: "place", place }), []);

  const value = useMemo<Value>(
    () => ({
      ...state,
      phase: view.phase,
      periodId,
      titleId: `${uid}-issues`,
      shell: shellOf(view.phase),
      unread: view.phase >= 4 && !state.panelSeen,
      nav: view.nav ?? false,
      setPlace,
      setShowPrevious: (on) => dispatch({ type: "previous", on }),
      openPeriod: (destination) => dispatch({ type: "destination", destination }),
      setReforecast: (on) => dispatch({ type: "reforecast", on }),
      setPanel: (open) => dispatch({ type: "panel", open }),
      setFilter: (on) => dispatch({ type: "filter", on }),
    }),
    [state, view.phase, view.nav, uid, periodId, setPlace],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

/** Moves focus once the page it belongs to has been drawn. */
export function focusSoon(id: string) {
  requestAnimationFrame(() => document.getElementById(id)?.focus());
}

export function useExperience(): Value {
  const value = useContext(ExperienceContext);
  if (!value) throw new Error("Intraday experience is missing its provider");
  return value;
}
