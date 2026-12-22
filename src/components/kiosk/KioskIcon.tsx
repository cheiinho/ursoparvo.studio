/** One line set for the screen, the hardware and the remote panel. Always next to a name. */
const PATHS = {
  home: "M4 11 12 4l8 7v9h-5.5v-6h-5v6H4z",
  offers: "M4 4h8l8.5 8.5-8 8L4 12zM8.2 8.2h.01",
  help: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 16.5h.01",
  language: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z",
  picture: "M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 9h.01",
  access: "M13.5 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM4.5 8.5 12 10l7.5-1.5M12 10v4.5M12 14.5 8.5 21M12 14.5l3.5 6.5",
  meals: "M3.5 10.5C4 6.5 7.5 4.5 12 4.5s8 2 8.5 6zM3.5 14h17M4 17h16c-.3 1.7-1.5 2.5-3 2.5H7c-1.5 0-2.7-.8-3-2.5Z",
  sides: "M6 10h12l-1.5 10.5h-9zM8 10V5M11 10V3.5M14 10V5.5M16.5 10V4.5",
  desserts: "M4 19.5h16M5 19.5V13l14-5v11.5M5 13l9-7a5 5 0 0 1 5 2M5 16h14",
  headphones: "M4 16v-3a8 8 0 0 1 16 0v3M4 14.5h3V20H5.5A1.5 1.5 0 0 1 4 18.5zM20 14.5h-3V20h1.5a1.5 1.5 0 0 0 1.5-1.5z",
  person: "M15.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM5 20c0-4 3-6 7-6s7 2 7 6",
  text: "M3 18 8 6l5 12M4.7 14h6.6M20 18v-7M20 14.5a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 0 1 5.4 0Z",
  contrast: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 3v18M12 7h6.5M12 11h9M12 15h8.5M12 19h4",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3.5 2",
  reach: "M4 4h16M12 8v11M7 14.5l5 5 5-5",
  hand: "M8 12.5V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8.5a6 6 0 0 1-6 6c-2.6 0-4-1.3-5.2-3.5L3.7 13.5a1.5 1.5 0 0 1 2.6-1.5L8 14.5",
  undo: "M9 6 4 11l5 5M4 11h10a5.5 5.5 0 0 1 0 8H11",
  pin: "M12 21c-4.5-4.5-6.5-7.7-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 13.3 16.5 16.5 12 21ZM14.5 10.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  search: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM15.2 15.2 20.5 20.5",
  basket: "M3.5 9.5h17l-1.7 10H5.2zM8 9.5l3-5.5M16 9.5l-3-5.5M9.5 13v3M14.5 13v3",
  back: "M14.5 5.5 8 12l6.5 6.5",
  next: "M9.5 5.5 16 12l-6.5 6.5",
  up: "M5.5 14.5 12 8l6.5 6.5",
  down: "M5.5 9.5 12 16l6.5-6.5",
  below: "M12 3.5v16.5M4.5 12.5 12 20l7.5-7.5",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  bin: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
  check: "M5 12.5 10 17.5 19.5 7",
  alert: "M12 4 21.5 20h-19zM12 10v4.5M12 17.2h.01",
  card: "M3 6h18v12.5H3zM3 10h18M6.5 15h4",
  phone: "M7 3h10v18H7zM11 18h2",
  money: "M15 9a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM17.2 9.6A6 6 0 1 1 9.6 17.2M9 6.5v5",
  counter: "M3 11h18v9H3zM8 11V7.5h8V11M12 7.5V5M10 5h4",
  voucher: "M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4zM14 6.5v2M14 11v2M14 15.5v2",
  snacks: "M6 3.5h12l-1 3 1.5 11-1 3h-11l-1-3L7 6.5zM7 6.5h10M6 17.5h12M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z",
  drinks: "M8 3h8l1.5 3v12L16 21H8l-1.5-3V6zM6.5 6h11M6.5 18h11",
  coffee: "M4 9h13v5.5A5.5 5.5 0 0 1 11.5 20h-2A5.5 5.5 0 0 1 4 14.5zM17 10.5h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12.5 3v3",
  contactless: "M7 9.5a5 5 0 0 1 0 5M10.5 7a9 9 0 0 1 0 10M14 4.5a13 13 0 0 1 0 15",
  touch: "M9 12V5.5a1.5 1.5 0 0 1 3 0V11l5.5 1.2c1 .2 1.7 1.1 1.5 2.2L18.2 20h-8L5.8 14.8a1.5 1.5 0 0 1 2.2-2zM5.5 6a5 5 0 0 1 10 0",
  cross: "M6 6l12 12M18 6 6 18",
  upload: "M12 16V4M7 9l5-5 5 5M4 15v5h16v-5",
  repeat: "M4 11a8 8 0 0 1 14-4.500L20 9M20 4v5h-5M20 13a8 8 0 0 1-14 4.500L4 15M4 20v-5h5",
  speech: "M4 5h16v11h-8l-4 4v-4H4zM8 9h8M8 12h5",
  screen: "M3 4.500h18v12H3zM9 20.500h6M12 16.500v4",
} as const;

export type KioskIconName = keyof typeof PATHS;

export default function KioskIcon({ name }: { name: KioskIconName }) {
  return (
    <svg className="by-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}
