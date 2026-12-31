import { ESTIMATES } from "@/content/estimates";
import type { KioskContent } from "./types";

export const kioskEn: KioskContent = {
  meta: {
    title: "Kiosk · Product case study · Urso-Parvo Studio",
    description:
      "A buying screen for vending machines and restaurants, with several products in one basket and a single payment. This case explains how it works, how it was designed and which accessibility standards it follows.",
  },
  labels: { context: "Project context", exploration: "Design exploration" },
  opening: {
    subject: "Kiosk.",
    detail: "A buying screen for vending machines and restaurants.",
    summary: [
      {
        term: "What it is and who it is for",
        detail:
          "A screen where people choose several products and pay once. It is for those who buy at the machine or in the restaurant, and for the operators who run the equipment.",
      },
      {
        term: "My role",
        detail:
          "Brand, kiosk and parts of the platform, over five years and as part of a team. The kiosk dates from 2020 and was revised in 2026.",
      },
      {
        term: "How it was made",
        detail:
          "A screen in 4 languages, portrait and landscape, with 7 accessibility aids. It is connected to the operator’s management and advertising tools.",
      },
      {
        term: "Current status",
        detail:
          "The original kiosk is on the market, on machines run by some operators. The revision shown here is a design exploration.",
      },
    ],
    pictureAlt:
      "The same purchase as a wireframe, from the first touch to collection: on the portrait screen of a vending machine and on the landscape screen of a restaurant kiosk.",
    disclosure:
      "Anonymised case: the products, prices and places are not the company’s. The screens are [[wireframe|wireframes]], because each operator applies its own brand.",
  },

  notes: [
    { id: "step-times", text: "The seconds given to each step are assumptions, not measurements." },
    { id: "reach", text: "The reach limit in standard EN 301 549, clause 8.3." },
    { id: "standards", text: "The screen was designed to the standards, but it has not been certified or tested with disabled people." },
  ],
  play: { play: "Play", pause: "Pause" },
  hero: {
    caption: "The same purchase in five moments, on a vending machine and on a restaurant kiosk. Touch a product to carry on from there.",
    steps: [{ title: "Start" }, { title: "Choose" }, { title: "Look" }, { title: "Pay" }, { title: "Collect" }],
  },
  contents: {
    label: "Parts of the case",
    overview: "Overview",
    parts: [
      { id: "problem", label: "Problem" },
      { id: "prototype", label: "Buying" },
      { id: "process", label: "Design" },
      { id: "platform", label: "Management" },
      { id: "outcome", label: "Outcome" },
    ],
    items: [
      { id: "problem", label: "Problem" },
      { id: "prototype", label: "Buying" },
      { id: "process", label: "Reach" },
      { id: "accessibility", label: "Accessibility" },
      { id: "brand", label: "Brand" },
      { id: "platform", label: "Operator" },
      { id: "anywhere", label: "Phone" },
      { id: "outcome", label: "Outcome" },
    ],
  },
  problem: {
    head: { subject: "Problem.", detail: "Every product needed its own payment." },
    body: "On a traditional vending machine, anyone who wants water and crisps buys twice: coins, code, change, then all over again. With a basket, people choose everything and pay at the end.",
    drawing: {
      before: { title: "Without a basket", detail: "Payments: {n}" },
      after: { title: "With a basket", detail: "Payments: {n}" },
      key: { choose: "Choose", pay: "Pay", deliver: "Deliver" },
      saved: "{time} less",
      one: "1 product",
      many: "{n} products",
      note: "An estimate.[^step-times] The sum is below.",
    },
  },
  estimate: ESTIMATES.kiosk.en,
  demo: {
    head: { subject: "Buying.", detail: "Prototype of a purchase, with and without faults." },
    body: "The window with the products is on the left, the screen on the right and the hatch below. Touch a price, pay and see the product come out. Then choose a fault: there is nobody by the machine to help, so the screen explains what to do.",
    reader: "Reader",
    hatch: "Hatch",
    notes: { glass: "The products, behind glass", hatch: "It all comes out together", screen: "Choose, look and pay", reader: "A single payment" },
    scenes: [
      { title: "No faults", detail: "Choose, pay once, collect everything together." },
      { title: "No connection", detail: "The payment got no answer. The screen says not to pay again and keeps the basket. If the bank does not confirm, nothing is charged." },
      { title: "Stuck product", detail: "The price of the stuck product goes straight back to the credit. The rest of the purchase keeps coming out." },
      { title: "Power cut", detail: "Each product is recorded as it comes out. When the power is back, delivery carries on from the same point." },
    ],
  },
  process: {
    head: { subject: "Reach.", detail: "The screen lowers for people who are seated." },
    body: "A seated person reaches 1.22 m from the floor.[^reach] On a 32-inch portrait screen, the top buttons are above that limit. When the screen is lowered, the ad moves to the top and the buttons move to the bottom.",
    drawing: {
      alt: "Elevation to scale: a person in front of the machine, an arm reaching for a button and the height of that button from the floor. A line marks the reach limit at 1.22 m.",
      person: "Person",
      seated: "Seated",
      standing: "Standing",
      screen: "Screen",
      normal: "Normal",
      lowered: "Lowered",
      reached: "Reaches the button",
      missed: "{n} cm short",
      targets: [
        { title: "Product", detail: "Touching the picture shows the detail and the allergens." },
        { title: "Price", detail: "Touching the price adds the product to the basket." },
        { title: "Pay", detail: "The most important step of the purchase is always low, within reach of a seated person." },
        { title: "Adjust", detail: "This button lowers the screen, so it always has to be within reach." },
      ],
    },
  },
  access: {
    head: { subject: "Accessibility.", detail: "Seven aids, on the screen itself." },
    body: "On a phone, people already have their own settings. On a kiosk they cannot, so the aids are built in. The screen follows accessibility standards.[^standards] Turn an aid on and see what changes.",
    drawing: {
      aids: {
        low: { title: "Lower screen", detail: "The buttons come down to a seated person’s hand." },
        large: { title: "Larger text", detail: "The letters grow. The buttons stay where they are." },
        contrast: { title: "High contrast", detail: "Black, white and yellow, with no tones in between." },
        simple: { title: "Just the basics", detail: "No ads and no pictures. One product a line." },
        left: { title: "Left hand", detail: "The screen mirrors, so the arm no longer covers it." },
        calm: { title: "No rush", detail: "From one minute to five, before the screen asks." },
        voice: { title: "Voice", detail: "Says each button that is touched, and writes it down." },
      },
      note: "The aids can be combined. On the kiosk they are under Adjust, in the corner of the screen.",
    },
    normsTitle: "The standards and how the kiosk meets each one",
    columns: { norm: "Standard", asks: "What it requires", does: "How the kiosk answers" },
    norms: [
      {
        name: "WCAG 2.2, contrast (1.4.3 and 1.4.6)",
        href: "https://www.w3.org/TR/WCAG22/",
        asks: "4.5:1 at [[wcag|WCAG]] level AA, 7:1 at AAA.",
        does: "All text passes 7:1, with or without high contrast.",
      },
      {
        name: "WCAG 2.2, target size (2.5.8 and 2.5.5)",
        href: "https://www.w3.org/TR/WCAG22/",
        asks: "24 px at level AA, 44 px at AAA.",
        does: "The smallest button is 5.5 cm on the glass.",
      },
      {
        name: "WCAG 2.2, time (2.2.1)",
        href: "https://www.w3.org/TR/WCAG22/",
        asks: "Warn before the end and give at least 20 seconds.",
        does: "Asks before starting over and gives 20 seconds to answer. In No rush, 60.",
      },
      {
        name: "EN 301 549, reach (8.3)",
        href: "https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf",
        asks: "What people use sits between 38 cm and 1.22 m from the floor.",
        does: "Lower screen puts every button below 1.22 m.",
      },
      {
        name: "EN 301 549, text size (5.1.4)",
        href: "https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf",
        asks: "A capital letter fills at least 0.7 degrees of the field of view.",
        does: "The smallest text meets it up to half a metre away.",
      },
      {
        name: "European Accessibility Act (2019/882)",
        href: "https://eur-lex.europa.eu/eli/dir/2019/882/oj",
        asks: "Speech, headphones, more time and keys you can tell by touch.",
        does: "The voice says and writes each button. Headphones and raised keys depend on the equipment.",
      },
      {
        name: "WCAG2ICT",
        href: "https://www.w3.org/TR/wcag2ict-22/",
        asks: "Apply WCAG to screens where nothing can be installed.",
        does: "Every aid is built in, from the very first screen.",
      },
    ],
  },
  brand: {
    head: { subject: "Brand.", detail: "What stays the same and what each operator decides." },
    body: "Every machine arrives on site with the brand of whoever runs it. The project sets the place of each element and leaves colours, symbols and pictures to the operator.",
    drawing: {
      alt: "The wireframes of the machine and of the restaurant in four looks: structure only, a hospital, a gym and an office. The blocks stay in place, the colours and corners change.",
      looks: [
        { title: "Structure", detail: "What they all have in common." },
        { title: "Hospital", detail: "Calm green and round corners." },
        { title: "Gym", detail: "Dark, with one strong colour and square corners." },
        { title: "Office", detail: "Warm tones and soft corners." },
      ],
    },
    fixed: {
      title: "The same on every machine",
      items: ["The place of each button", "The path, from start to collect", "The size of the text and of the touch area", "A minimum contrast of 7:1", "The seven aids"],
    },
    open: {
      title: "Decided by each operator",
      items: ["Colours, corners and symbol", "Drawings or photos of the products", "Prices and offers", "The order of the products in the menu", "The ads"],
    },
  },
  platform: {
    head: { subject: "Operator.", detail: "The three tools used in the office." },
    body: "One tool controls what the screen shows, another the prices and another the advertising. Make a change in the office and see the result on the machine.",
    drawing: {
      desk: "Office",
      machine: "Machine",
      tone: "Ad background",
      passes: "Contrast {ratio}:1. Published.",
      fails: "Contrast {ratio}:1. Not published.",
      kept: " The minimum is 7:1. The machine keeps the previous one.",
      up: "Move {product} up",
      cheaper: "Lower the price: {product}",
      dearer: "Raise the price: {product}",
      tabs: [
        { title: "Screen", task: "Order in the menu", detail: "Whatever sells most goes first. The machine updates without anyone going there." },
        { title: "Management", task: "Prices", detail: "The price changes once, in the office, and reads the same on the button and in the total." },
        { title: "Advertising", task: "Ad", detail: "The ad only shows while nobody is buying. If the contrast is too low, it is not published." },
      ],
    },
  },
  anywhere: {
    head: { subject: "Phone.", detail: "Filling the basket before reaching the machine." },
    body: "The original app already finds machines nearby and already pays. This version adds a basket people fill on the way and hand to the machine when they arrive, along with their own aids.",
    alt: "A phone beside a machine. On the phone, the machine is found and two products are chosen. The basket moves to the machine’s screen and the products drop into the hatch.",
    steps: [
      { title: "Find", detail: "The nearest machine, and what it has right now." },
      { title: "Choose", detail: "The same menu, on each person’s own screen." },
      { title: "Hand over", detail: "Hold the phone close and the basket appears on the machine." },
      { title: "Collect", detail: "The products only come out with the person at the machine." },
    ],
    question: {
      title: "The last one is sold in the meantime",
      detail: "Payment only goes ahead once the machine has reserved the product. Whoever comes second is told before paying, and keeps the rest of the basket.",
    },
  },
  outcome: {
    head: { subject: "Outcome.", detail: "The original kiosk is on the market." },
    body: "Before it reached the market, it was tested at trade fairs. This revision keeps the basket, the single payment and the link to management and advertising. It adds restaurants, landscape screens and accessibility aids.",
    delivered: {
      title: "From the original project",
      items: [
        "The platform’s brand",
        "A basket with several products and a single payment",
        "Coins, voucher, card and phone",
        "Four languages, in light and dark mode",
        "A [[back-office|back office]] with prices, offers and items that can be dragged",
      ],
    },
    added: {
      title: "New in this revision",
      items: [
        "The restaurant menu and the landscape format",
        "Seven accessibility aids on the screen itself",
        "Automatic checks on every ad before it goes live",
        "A new interface, and a basket that moves from phone to machine",
      ],
    },
    limitsTitle: "What is not known",
    limits: [
      "The platform is the work of a team. My part was the brand, the kiosk and parts of the platform, not everything described here.",
      "The interface was designed to the standards, but it has not been certified or tested with disabled people. That is the next step.",
      "Measurements assume a 32-inch screen at the height shown. Other equipment needs new calculations.",
      "European law covers payment and self-service terminals. How it applies to each vending machine has to be assessed case by case.",
    ],
  },
};
