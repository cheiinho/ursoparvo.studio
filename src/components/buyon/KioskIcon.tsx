/** One line set for the screen, the hardware and the remote panel. Always next to a name. */
const PATHS = {
  home: "M4 11 12 4l8 7v9h-5.5v-6h-5v6H4z",
  offers: "M4 4h8l8.5 8.5-8 8L4 12zM8.2 8.2h.01",
  help: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 16.5h.01",
  language: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z",
  reach: "M4 4h16M12 8v11M7 14.5l5 5 5-5",
  basket: "M3.5 9.5h17l-1.7 10H5.2zM8 9.5l3-5.5M16 9.5l-3-5.5M9.5 13v3M14.5 13v3",
  back: "M14.5 5.5 8 12l6.5 6.5",
  next: "M9.5 5.5 16 12l-6.5 6.5",
  up: "M5.5 14.5 12 8l6.5 6.5",
  down: "M5.5 9.5 12 16l6.5-6.5",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  bin: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
  check: "M5 12.5 10 17.5 19.5 7",
  alert: "M12 4 21.5 20h-19zM12 10v4.5M12 17.2h.01",
  card: "M3 6h18v12.5H3zM3 10h18M6.5 15h4",
  phone: "M7 3h10v18H7zM11 18h2",
  money: "M15 9a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM17.2 9.6A6 6 0 1 1 9.6 17.2M9 6.5v5",
  voucher: "M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4zM14 6.5v2M14 11v2M14 15.5v2",
  snacks: "M6 3.5h12l-1 3 1.5 11-1 3h-11l-1-3L7 6.5zM7 6.5h10M6 17.5h12M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z",
  drinks: "M8 3h8l1.5 3v12L16 21H8l-1.5-3V6zM6.5 6h11M6.5 18h11",
  coffee: "M4 9h13v5.5A5.5 5.5 0 0 1 11.5 20h-2A5.5 5.5 0 0 1 4 14.5zM17 10.5h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12.5 3v3",
  contactless: "M7 9.5a5 5 0 0 1 0 5M10.5 7a9 9 0 0 1 0 10M14 4.5a13 13 0 0 1 0 15",
  touch: "M9 12V5.5a1.5 1.5 0 0 1 3 0V11l5.5 1.2c1 .2 1.7 1.1 1.5 2.2L18.2 20h-8L5.8 14.8a1.5 1.5 0 0 1 2.2-2zM5.5 6a5 5 0 0 1 10 0",
} as const;

export type KioskIconName = keyof typeof PATHS;

export default function KioskIcon({ name }: { name: KioskIconName }) {
  return (
    <svg className="by-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}
