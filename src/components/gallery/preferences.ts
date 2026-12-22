import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(notify: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

/** Follows the system setting. The server assumes less motion, so nothing starts moving early. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => true,
  );
}

type Connection = EventTarget & { saveData?: boolean };
const connection = () => (navigator as Navigator & { connection?: Connection }).connection;

function subscribeToConnection(notify: () => void) {
  const current = connection();
  current?.addEventListener("change", notify);
  return () => current?.removeEventListener("change", notify);
}

/** Whether the reader asked the browser to save data. Browsers that do not say count as no. */
function useSaveData(): boolean {
  return useSyncExternalStore(
    subscribeToConnection,
    () => connection()?.saveData === true,
    () => true,
  );
}

/** Videos start by themselves unless the reader asked for less motion or less data. */
export function useAutoplay(): boolean {
  const reduced = useReducedMotion();
  const saveData = useSaveData();
  return !reduced && !saveData;
}
