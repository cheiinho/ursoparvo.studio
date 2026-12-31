import type { Method } from "./sale";
import type { PrefId } from "./prefs";

export const KIOSK_LANGS = ["pt", "en", "es", "de"] as const;
export type KioskLang = (typeof KIOSK_LANGS)[number];

type Say = { title: string; detail: string };

/** Everything the screen of the machine says. {names} are filled in at runtime. */
export type KioskText = {
  /** The language, in its own words. */
  name: string;
  ad: string;
  hello: Say;
  start: string;
  choose: string;
  /** In the order of `PRODUCT_IDS`. */
  products: readonly Say[];
  see: string;
  add: string;
  one: string;
  more: string;
  less: string;
  empty: string;
  pay: string;
  back: string;
  basket: string;
  keepShopping: string;
  methods: Record<Method, string>;
  tap: Record<Method, Say>;
  credit: Say;
  checking: Say;
  unknown: Say;
  cancelled: Say;
  coming: Say;
  /** The same, after the light went out. */
  dark: string;
  ready: Say;
  refunded: Say;
  status: Record<"waiting" | "out" | "stuck", string>;
  taken: string;
  tools: Record<"adjust" | "help" | "home", string>;
  language: string;
  prefs: Record<PrefId, string>;
  help: Say;
  time: Say;
  yes: string;
  close: string;
};

export const KIOSK_TEXT: Record<KioskLang, KioskText> = {
  pt: {
    name: "Português",
    ad: "Novo sumo de maçã",
    hello: { title: "Compre aqui", detail: "Vários produtos, um só pagamento." },
    start: "Começar",
    choose: "O que lhe apetece?",
    products: [
      { title: "Água", detail: "Garrafa de 50 cl. Sem alergénios." },
      { title: "Sumo", detail: "Maçã, 33 cl. Sem alergénios." },
      { title: "Batatas", detail: "Sal, 45 g. Pode conter leite." },
      { title: "Bolachas", detail: "Aveia, 50 g. Contém glúten." },
    ],
    see: "Ver {product}",
    add: "Adicionar",
    one: "Adicionar {product}, {price}",
    more: "Mais um: {product}",
    less: "Menos um: {product}",
    empty: "Cesto vazio",
    pay: "Pagar",
    back: "Voltar",
    basket: "O seu cesto",
    keepShopping: "Escolher mais",
    methods: { card: "Cartão", phone: "Telemóvel", coins: "Moedas" },
    tap: {
      card: { title: "{due}", detail: "Aproxime o cartão" },
      phone: { title: "{due}", detail: "Aproxime o telemóvel" },
      coins: { title: "Faltam {due}", detail: "Inserir 1 €" },
    },
    credit: { title: "Pagar com saldo", detail: "Tocar para receber" },
    checking: { title: "A confirmar", detail: "Um momento." },
    unknown: { title: "Sem ligação", detail: "Não pague outra vez." },
    cancelled: { title: "Nada foi cobrado", detail: "O cesto está guardado. Tente de novo." },
    coming: { title: "A sair", detail: "{n} de {total}" },
    dark: "Sem luz",
    ready: { title: "Está pronto", detail: "Retire tudo em baixo." },
    refunded: { title: "Ficou um preso", detail: "{credit} de volta ao saldo." },
    status: { waiting: "À espera", out: "Saiu", stuck: "Preso" },
    taken: "Já retirei",
    tools: { adjust: "Adaptar", help: "Ajuda", home: "Início" },
    language: "Idioma: {name}. Mudar",
    prefs: { low: "Baixar ecrã", large: "Texto maior", contrast: "Alto contraste", simple: "Só o essencial", left: "Mão esquerda", calm: "Sem pressa", voice: "Voz" },
    help: { title: "Vem alguém a caminho", detail: "O seu cesto fica guardado." },
    time: { title: "Precisa de mais tempo?", detail: "O cesto fica guardado." },
    yes: "Sim, continuar",
    close: "Fechar",
  },
  en: {
    name: "English",
    ad: "New apple juice",
    hello: { title: "Buy here", detail: "Several products, one payment." },
    start: "Start",
    choose: "What do you fancy?",
    products: [
      { title: "Water", detail: "50 cl bottle. No allergens." },
      { title: "Juice", detail: "Apple, 33 cl. No allergens." },
      { title: "Crisps", detail: "Salted, 45 g. May contain milk." },
      { title: "Biscuits", detail: "Oat, 50 g. Contains gluten." },
    ],
    see: "See {product}",
    add: "Add",
    one: "Add {product}, {price}",
    more: "One more: {product}",
    less: "One less: {product}",
    empty: "Empty basket",
    pay: "Pay",
    back: "Back",
    basket: "Your basket",
    keepShopping: "Choose more",
    methods: { card: "Card", phone: "Phone", coins: "Coins" },
    tap: {
      card: { title: "{due}", detail: "Tap your card" },
      phone: { title: "{due}", detail: "Tap your phone" },
      coins: { title: "{due} to go", detail: "Insert €1" },
    },
    credit: { title: "Pay with credit", detail: "Touch to collect" },
    checking: { title: "Checking", detail: "One moment." },
    unknown: { title: "No connection", detail: "Do not pay again." },
    cancelled: { title: "Nothing was charged", detail: "Your basket is safe. Try again." },
    coming: { title: "Coming out", detail: "{n} of {total}" },
    dark: "No power",
    ready: { title: "All ready", detail: "Collect it all below." },
    refunded: { title: "One got stuck", detail: "{credit} back as credit." },
    status: { waiting: "Waiting", out: "Out", stuck: "Stuck" },
    taken: "I have it all",
    tools: { adjust: "Adjust", help: "Help", home: "Home" },
    language: "Language: {name}. Change",
    prefs: { low: "Lower screen", large: "Larger text", contrast: "High contrast", simple: "Just the basics", left: "Left hand", calm: "No rush", voice: "Voice" },
    help: { title: "Someone is on the way", detail: "Your basket is safe." },
    time: { title: "Need more time?", detail: "Your basket is safe." },
    yes: "Yes, carry on",
    close: "Close",
  },
  es: {
    name: "Español",
    ad: "Nuevo zumo de manzana",
    hello: { title: "Compre aquí", detail: "Varios productos, un solo pago." },
    start: "Empezar",
    choose: "¿Qué le apetece?",
    products: [
      { title: "Agua", detail: "Botella de 50 cl. Sin alérgenos." },
      { title: "Zumo", detail: "Manzana, 33 cl. Sin alérgenos." },
      { title: "Patatas", detail: "Sal, 45 g. Puede contener leche." },
      { title: "Galletas", detail: "Avena, 50 g. Contiene gluten." },
    ],
    see: "Ver {product}",
    add: "Añadir",
    one: "Añadir {product}, {price}",
    more: "Uno más: {product}",
    less: "Uno menos: {product}",
    empty: "Cesta vacía",
    pay: "Pagar",
    back: "Volver",
    basket: "Su cesta",
    keepShopping: "Elegir más",
    methods: { card: "Tarjeta", phone: "Móvil", coins: "Monedas" },
    tap: {
      card: { title: "{due}", detail: "Acerque la tarjeta" },
      phone: { title: "{due}", detail: "Acerque el móvil" },
      coins: { title: "Faltan {due}", detail: "Insertar 1 €" },
    },
    credit: { title: "Pagar con saldo", detail: "Tocar para recibir" },
    checking: { title: "Confirmando", detail: "Un momento." },
    unknown: { title: "Sin conexión", detail: "No pague otra vez." },
    cancelled: { title: "No se ha cobrado nada", detail: "La cesta está guardada. Pruebe otra vez." },
    coming: { title: "Saliendo", detail: "{n} de {total}" },
    dark: "Sin luz",
    ready: { title: "Todo listo", detail: "Recójalo todo abajo." },
    refunded: { title: "Uno se ha atascado", detail: "{credit} vuelven al saldo." },
    status: { waiting: "En espera", out: "Fuera", stuck: "Atascado" },
    taken: "Ya lo tengo",
    tools: { adjust: "Adaptar", help: "Ayuda", home: "Inicio" },
    language: "Idioma: {name}. Cambiar",
    prefs: { low: "Bajar pantalla", large: "Texto más grande", contrast: "Alto contraste", simple: "Solo lo esencial", left: "Mano izquierda", calm: "Sin prisa", voice: "Voz" },
    help: { title: "Alguien viene de camino", detail: "Su cesta está guardada." },
    time: { title: "¿Necesita más tiempo?", detail: "Su cesta está guardada." },
    yes: "Sí, continuar",
    close: "Cerrar",
  },
  de: {
    name: "Deutsch",
    ad: "Neuer Apfelsaft",
    hello: { title: "Hier kaufen", detail: "Mehrere Produkte, eine Zahlung." },
    start: "Starten",
    choose: "Worauf haben Sie Lust?",
    products: [
      { title: "Wasser", detail: "Flasche, 50 cl. Keine Allergene." },
      { title: "Saft", detail: "Apfel, 33 cl. Keine Allergene." },
      { title: "Chips", detail: "Salz, 45 g. Kann Milch enthalten." },
      { title: "Kekse", detail: "Hafer, 50 g. Enthält Gluten." },
    ],
    see: "{product} ansehen",
    add: "Hinzufügen",
    one: "{product} hinzufügen, {price}",
    more: "Eins mehr: {product}",
    less: "Eins weniger: {product}",
    empty: "Korb leer",
    pay: "Zahlen",
    back: "Zurück",
    basket: "Ihr Korb",
    keepShopping: "Mehr wählen",
    methods: { card: "Karte", phone: "Handy", coins: "Münzen" },
    tap: {
      card: { title: "{due}", detail: "Karte vorhalten" },
      phone: { title: "{due}", detail: "Handy vorhalten" },
      coins: { title: "Noch {due}", detail: "1 € einwerfen" },
    },
    credit: { title: "Mit Guthaben zahlen", detail: "Zum Ausgeben berühren" },
    checking: { title: "Wird geprüft", detail: "Einen Moment." },
    unknown: { title: "Keine Verbindung", detail: "Nicht noch einmal zahlen." },
    cancelled: { title: "Nichts wurde abgebucht", detail: "Der Korb ist gespeichert. Bitte erneut versuchen." },
    coming: { title: "Ausgabe läuft", detail: "{n} von {total}" },
    dark: "Kein Strom",
    ready: { title: "Alles bereit", detail: "Bitte unten entnehmen." },
    refunded: { title: "Eines steckt fest", detail: "{credit} als Guthaben zurück." },
    status: { waiting: "Wartet", out: "Fertig", stuck: "Fest" },
    taken: "Alles entnommen",
    tools: { adjust: "Anpassen", help: "Hilfe", home: "Start" },
    language: "Sprache: {name}. Ändern",
    prefs: { low: "Bild absenken", large: "Größerer Text", contrast: "Hoher Kontrast", simple: "Nur das Nötige", left: "Linke Hand", calm: "Ohne Eile", voice: "Stimme" },
    help: { title: "Hilfe ist unterwegs", detail: "Ihr Korb ist gespeichert." },
    time: { title: "Mehr Zeit nötig?", detail: "Ihr Korb ist gespeichert." },
    yes: "Ja, weiter",
    close: "Schließen",
  },
};

/** 1,20 € everywhere but in English, where it is €1.20. */
export function money(cents: number, lang: KioskLang): string {
  const amount = (cents / 100).toFixed(2);
  return lang === "en" ? `€${amount}` : `${amount.replace(".", ",")}\u00a0€`;
}

export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? ""));
