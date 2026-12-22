/** One line set, drawn on a 24px field. Always next to its text, so always decorative. */
const PATHS = {
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c3 2.7 4 5.700 4 9s-1 6.300-4 9c-3-2.700-4-5.700-4-9s1-6.300 4-9Z",
  brand: "M12 3 21 8l-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  repeat: "M4 11a8 8 0 0 1 14-4.5L20 9M20 4v5h-5M20 13a8 8 0 0 1-14 4.5L4 15M4 20v-5h5",
  fix: "M14.5 6.5a4 4 0 0 1 5-2.3L17 6.8 17.6 9l2.2.6 2.4-2.6a4.2 4.2 0 0 1-5.7 5L8 20.5a2 2 0 0 1-3-3L13.5 9a4 4 0 0 1 1-2.5Z",
  component: "M12 3l3.5 3.5L12 10 8.5 6.5 12 3ZM12 14l3.5 3.5L12 21l-3.5-3.5L12 14ZM6.5 8.5 10 12l-3.5 3.5L3 12l3.5-3.5ZM17.5 8.5 21 12l-3.5 3.5L14 12l3.5-3.5Z",
  image: "M4 5h16v14H4zM4 16l4.5-4.5L13 16M12 15l3-3 5 5M15.5 8.5h.01",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14",
  mirror: "M12 3v18M9 7 3 17h6V7ZM15 7l6 10h-6V7Z",
  swipe: "M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4",
  wrap: "M4 6h16M4 12h13a3 3 0 0 1 0 6h-4M15.5 15.5 13 18l2.5 2.5M4 18h5",
  type: "M3 18 8 6l5 12M4.7 14h6.6M20 18v-7M20 14.5a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 0 1 5.4 0Z",
  speech: "M4 5h16v11h-8l-4 4v-4H4zM8 9h8M8 12h5",
  device: "M7 3h10v18H7zM11 18h2",
  grid: "M4 4h7v9H4zM4 16h7v4H4zM14 4h6v4h-6zM14 11h6v9h-6z",
  lines: "M4 6h16M4 10h16M4 14h16M4 18h9",
  columns: "M4 4h4v16H4zM10 4h4v16h-4zM16 4h4v16h-4z",
  focus: "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  pause: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM10 9v6M14 9v6",
  text: "M4 7V4h16v3M12 4v16M9 20h6",
  expand: "M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7",
  keyboard: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M8 14h8",
  check: "M5 12.5 10 17.5 19.5 7",
  plus: "M12 5v14M5 12h14",
  ltr: "M4 8h16M16 4l4 4-4 4M4 16h10",
  rtl: "M20 8H4M8 4 4 8l4 4M20 16H10",
  dot: "M13.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z",
  cross: "M6 6l12 12M18 6 6 18",
  arrow: "M4 12h16M14 6l6 6-6 6",
  unknown: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 16.5h.01",
  car: "M4 16v-4l2-5h12l2 5v4zM4 12h16M6 16v3M18 16v3M7.5 14h.01M16.5 14h.01",
  people: "M12 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM3 20c0-4 2.5-6 6-6s6 2 6 6M15.5 5.3a3 3 0 0 1 0 5.4M17.5 14.5c2.3.7 3.5 2.6 3.5 5.5",
  person: "M15.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM5 20c0-4 3-6 7-6s7 2 7 6",
  review: "M4 4h16v10M4 4v16h7M8 8h8M8 12h4M19 16.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM18.3 18.3 21 21",
  eye: "M2.5 12C5 7.5 8.2 5.5 12 5.5s7 2 9.5 6.5c-2.5 4.5-5.7 6.5-9.5 6.5S5 16.5 2.5 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  shield: "M12 3l8 3v6c0 4.5-3 7.5-8 9-5-1.5-8-4.5-8-9V6l8-3ZM8.5 12l2.5 2.5 4.5-5",
  path: "M8 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM20 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM8 6h7a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h7",
  day: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M12 13v4M10 15h4",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3.5 2",
  gap: "M3 17l5-3 4 1 9-3M12 11l4-6 5 1M16 8v3",
  replace: "M4 8h13M13 4l4 4-4 4M20 16H7M11 12l-4 4 4 4",
  away: "M13 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM4 20c0-4 2.5-6 6-6 1.6 0 3 .4 4 1.2M16 18h5",
  peak: "M3 19h18M4 16c4 0 4-11 8-11s4 11 8 11",
  more: "M13 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM4 20c0-4 2.5-6 6-6 1.6 0 3 .4 4 1.2M16 18h5M18.5 15.5v5",
  target: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 12h.01",
  stop: "M4 12h9M9 8l4 4-4 4M18 4v16",
  alert: "M12 4 21.5 20h-19zM12 10v4.5M12 17.2h.01",
  play: "M7 4.5v15l12-7.5z",
  hold: "M8 5v14M16 5v14",
  back: "M20 12H4M10 6l-6 6 6 6",
  undo: "M9 6 4 11l5 5M4 11h10a5.5 5.5 0 0 1 0 8H11",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  send: "M21 3 10.5 13.5M21 3l-6.5 18-4-7.500L3 9.500z",
  mail: "M3 5.500h18v13H3zM3.500 6.500 12 13l8.500-6.500",
  external: "M18 13v6H5V6h6M14 4h6v6M20 4l-9 9",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400",
  moon: "M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z",
  flag: "M5 21V4M5 4h13l-3 4.500 3 4.500H5",
  unfold: "M8 9.5 12 5.5l4 4M8 14.5l4 4 4-4",
  touch: "M9 12V5.500a1.500 1.500 0 0 1 3 0V11l5.500 1.200c1 .2 1.700 1.100 1.500 2.200L18.200 20h-8L5.800 14.800a1.500 1.500 0 0 1 2.200-2zM5.500 6a5 5 0 0 1 10 0",
} as const;

export type IconName = keyof typeof PATHS;

/** `inline` is for buttons and links: the icon takes the size of the text beside it. */
export default function Icon({ name, inline = false }: { name: IconName; inline?: boolean }) {
  return (
    <svg className={inline ? "ui-icon" : "case-icon"} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}
