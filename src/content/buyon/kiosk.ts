import type { BlockId, CategoryId, Filter, Method, ProductId } from "./machine";

export const KIOSK_LANGS = ["pt", "en", "es", "de"] as const;
export type KioskLang = (typeof KIOSK_LANGS)[number];

/** Everything the screen of the machine says. {names} are filled in at runtime. */
export type KioskText = {
  name: string;
  machine: string;
  credit: string;
  start: string;
  greeting: string;
  categories: Record<CategoryId, string>;
  popular: string;
  snacks: string;
  offer: string;
  lastOnes: string;
  soldOut: string;
  add: string;
  back: string;
  tools: { home: string; offers: string; help: string; language: string; reach: string };
  filters: Record<Filter, string>;
  filterLabel: string;
  noResults: string;
  products: Record<ProductId, { name: string; detail: string }>;
  slot: string;
  sugar: string;
  less: string;
  more: string;
  cream: string;
  addToBasket: string;
  buyNow: string;
  goesWith: string;
  basket: string;
  item: string;
  items: string;
  checkout: string;
  emptyTitle: string;
  emptyBody: string;
  browse: string;
  clear: string;
  removeOne: string;
  addOne: string;
  combo: string;
  creditUsed: string;
  toPay: string;
  payWith: string;
  payWithCredit: string;
  methods: Record<Method, string>;
  sheet: {
    card: string;
    phone: string;
    money: string;
    voucher: string;
    checking: string;
    refused: string;
    refusedBody: string;
    missing: string;
    enough: string;
    cancel: string;
    otherMethod: string;
    close: string;
  };
  delivering: string;
  deliveringBody: string;
  status: { waiting: string; out: string; stuck: string };
  done: string;
  doneBody: string;
  refunded: string;
  creditLeft: string;
  another: string;
  finish: string;
  help: { title: string; steps: string[]; note: string };
  idle: { title: string; body: string; stay: string };
  closed: { title: string; body: string };
  banners: { joker: string; music: string };
};

const pt: KioskText = {
  name: "Ecrã da máquina",
  machine: "Máquina 042",
  credit: "Crédito",
  start: "Toque para começar",
  greeting: "O que lhe apetece?",
  categories: { snacks: "Snacks", drinks: "Bebidas", coffee: "Café", offers: "Promoções" },
  popular: "Mais pedidos",
  snacks: "Para trincar",
  offer: "−20%",
  lastOnes: "Últimos {n}",
  soldOut: "Esgotado",
  add: "Juntar {product} ao cesto",
  back: "Voltar",
  tools: { home: "Início", offers: "Promoções", help: "Ajuda", language: "Língua", reach: "Ecrã baixo" },
  filters: { noSugar: "Sem açúcar", noCaffeine: "Sem cafeína", upToOne: "Até 1 €" },
  filterLabel: "Filtrar",
  noResults: "Nenhum produto com estes filtros.",
  products: {
    cola: { name: "Coca-Cola", detail: "Lata 33 cl, fresca" },
    water: { name: "Água", detail: "Garrafa, fresca" },
    iceTea: { name: "Ice Tea de pêssego", detail: "Lata, fresca" },
    vinegar: { name: "Lay’s Sal e vinagre", detail: "Batatas fritas" },
    cheese: { name: "Lay’s Queijo", detail: "Batatas fritas" },
    ketchup: { name: "Lay’s Ketchup", detail: "Batatas fritas" },
    espresso: { name: "Café expresso", detail: "Tirado na hora" },
    double: { name: "Expresso duplo", detail: "Tirado na hora" },
    decaf: { name: "Descafeinado", detail: "Tirado na hora" },
  },
  slot: "Lugar {slot}",
  sugar: "Açúcar",
  less: "Menos açúcar",
  more: "Mais açúcar",
  cream: "Natas",
  addToBasket: "Juntar ao cesto",
  buyNow: "Comprar já",
  goesWith: "Vai bem com",
  basket: "Cesto",
  item: "1 produto",
  items: "{n} produtos",
  checkout: "Ver e pagar",
  emptyTitle: "O cesto está vazio",
  emptyBody: "Pode levar vários produtos e pagar uma só vez.",
  browse: "Ver produtos",
  clear: "Esvaziar",
  removeOne: "Tirar um: {product}",
  addOne: "Mais um: {product}",
  combo: "Bebida + batatas",
  creditUsed: "Crédito usado",
  toPay: "A pagar",
  payWith: "Como quer pagar?",
  payWithCredit: "Pagar com o crédito",
  methods: { card: "Cartão", mbway: "MB WAY", alipay: "Alipay", money: "Moedas", voucher: "Vale" },
  sheet: {
    card: "Aproxime o cartão do leitor",
    phone: "Aproxime o telemóvel do leitor",
    money: "Introduza moedas",
    voucher: "Passe o vale no leitor",
    checking: "A confirmar o pagamento",
    refused: "Pagamento recusado",
    refusedBody: "Nada foi cobrado. O cesto continua aqui.",
    missing: "Faltam {amount}",
    enough: "O crédito já chega",
    cancel: "Cancelar",
    otherMethod: "Escolher outra forma",
    close: "Fechar",
  },
  delivering: "A sair",
  deliveringBody: "Pode retirar tudo no fim, de uma vez.",
  status: { waiting: "À espera", out: "Pronto", stuck: "Não saiu" },
  done: "Bom proveito",
  doneBody: "Retire os produtos em baixo.",
  refunded: "Um produto não saiu. Devolvemos {amount} em crédito.",
  creditLeft: "Ainda tem {amount} de crédito. Use-o agora ou peça a devolução na máquina.",
  another: "Comprar mais",
  finish: "Terminar",
  help: {
    title: "Como funciona",
    steps: [
      "Toque em + para juntar ao cesto.",
      "Junte tudo o que quer levar.",
      "Pague uma vez, sem precisar de trocos.",
      "Retire tudo em baixo.",
    ],
    note: "Se um produto não sair, o valor volta logo como crédito.",
  },
  idle: { title: "Ainda está aí?", body: "O ecrã volta ao início dentro de momentos.", stay: "Continuar" },
  closed: { title: "Fora de serviço", body: "Esta máquina volta já." },
  banners: { joker: "Publicidade: filme Joker", music: "Publicidade: homem a dançar com auscultadores" },
};

const en: KioskText = {
  name: "Machine screen",
  machine: "Machine 042",
  credit: "Credit",
  start: "Touch to start",
  greeting: "What do you feel like?",
  categories: { snacks: "Snacks", drinks: "Drinks", coffee: "Coffee", offers: "Offers" },
  popular: "Popular choices",
  snacks: "How about a snack?",
  offer: "−20%",
  lastOnes: "Last {n}",
  soldOut: "Sold out",
  add: "Add {product} to the basket",
  back: "Back",
  tools: { home: "Home", offers: "Offers", help: "Help", language: "Language", reach: "Low screen" },
  filters: { noSugar: "No sugar", noCaffeine: "No caffeine", upToOne: "Up to €1" },
  filterLabel: "Filter",
  noResults: "No products match these filters.",
  products: {
    cola: { name: "Coca-Cola", detail: "33 cl can, chilled" },
    water: { name: "Water", detail: "Bottle, chilled" },
    iceTea: { name: "Peach Ice Tea", detail: "Can, chilled" },
    vinegar: { name: "Lay’s Salt & Vinegar", detail: "Crisps" },
    cheese: { name: "Lay’s French Cheese", detail: "Crisps" },
    ketchup: { name: "Lay’s Ketchup", detail: "Crisps" },
    espresso: { name: "Espresso", detail: "Freshly made" },
    double: { name: "Double espresso", detail: "Freshly made" },
    decaf: { name: "Decaf", detail: "Freshly made" },
  },
  slot: "Slot {slot}",
  sugar: "Sugar",
  less: "Less sugar",
  more: "More sugar",
  cream: "Cream",
  addToBasket: "Add to basket",
  buyNow: "Buy now",
  goesWith: "Goes well with",
  basket: "Basket",
  item: "1 product",
  items: "{n} products",
  checkout: "Review and pay",
  emptyTitle: "Your basket is empty",
  emptyBody: "Take several products and pay only once.",
  browse: "See products",
  clear: "Clear all",
  removeOne: "Remove one: {product}",
  addOne: "One more: {product}",
  combo: "Drink + crisps",
  creditUsed: "Credit used",
  toPay: "To pay",
  payWith: "How do you want to pay?",
  payWithCredit: "Pay with credit",
  methods: { card: "Card", mbway: "MB WAY", alipay: "Alipay", money: "Coins", voucher: "Voucher" },
  sheet: {
    card: "Hold your card to the reader",
    phone: "Hold your phone to the reader",
    money: "Insert coins",
    voucher: "Scan your voucher at the reader",
    checking: "Confirming the payment",
    refused: "Payment refused",
    refusedBody: "Nothing was charged. Your basket is still here.",
    missing: "{amount} to go",
    enough: "Your credit is enough",
    cancel: "Cancel",
    otherMethod: "Choose another way",
    close: "Close",
  },
  delivering: "On the way",
  deliveringBody: "You can collect everything at the end, in one go.",
  status: { waiting: "Waiting", out: "Ready", stuck: "Did not come out" },
  done: "Enjoy",
  doneBody: "Collect your products below.",
  refunded: "One product did not come out. {amount} is back as credit.",
  creditLeft: "You still have {amount} of credit. Use it now or ask the machine to return it.",
  another: "Buy more",
  finish: "Finish",
  help: {
    title: "How it works",
    steps: [
      "Touch + to add to the basket.",
      "Add everything you want.",
      "Pay once, with no need for change.",
      "Collect everything below.",
    ],
    note: "If a product does not come out, its price returns at once as credit.",
  },
  idle: { title: "Are you still there?", body: "The screen goes back to the start in a moment.", stay: "Continue" },
  closed: { title: "Out of service", body: "This machine will be back soon." },
  banners: { joker: "Advert: the film Joker", music: "Advert: a man dancing with headphones" },
};

const es: KioskText = {
  name: "Pantalla de la máquina",
  machine: "Máquina 042",
  credit: "Crédito",
  start: "Toque para empezar",
  greeting: "¿Qué le apetece?",
  categories: { snacks: "Snacks", drinks: "Bebidas", coffee: "Café", offers: "Ofertas" },
  popular: "Los más pedidos",
  snacks: "Para picar",
  offer: "−20%",
  lastOnes: "Últimos {n}",
  soldOut: "Agotado",
  add: "Añadir {product} a la cesta",
  back: "Volver",
  tools: { home: "Inicio", offers: "Ofertas", help: "Ayuda", language: "Idioma", reach: "Pantalla baja" },
  filters: { noSugar: "Sin azúcar", noCaffeine: "Sin cafeína", upToOne: "Hasta 1 €" },
  filterLabel: "Filtrar",
  noResults: "Ningún producto con estos filtros.",
  products: {
    cola: { name: "Coca-Cola", detail: "Lata 33 cl, fría" },
    water: { name: "Agua", detail: "Botella, fría" },
    iceTea: { name: "Ice Tea melocotón", detail: "Lata, fría" },
    vinegar: { name: "Lay’s Sal y vinagre", detail: "Patatas fritas" },
    cheese: { name: "Lay’s Queso", detail: "Patatas fritas" },
    ketchup: { name: "Lay’s Ketchup", detail: "Patatas fritas" },
    espresso: { name: "Café expreso", detail: "Hecho al momento" },
    double: { name: "Expreso doble", detail: "Hecho al momento" },
    decaf: { name: "Descafeinado", detail: "Hecho al momento" },
  },
  slot: "Lugar {slot}",
  sugar: "Azúcar",
  less: "Menos azúcar",
  more: "Más azúcar",
  cream: "Nata",
  addToBasket: "Añadir a la cesta",
  buyNow: "Comprar ya",
  goesWith: "Combina con",
  basket: "Cesta",
  item: "1 producto",
  items: "{n} productos",
  checkout: "Ver y pagar",
  emptyTitle: "La cesta está vacía",
  emptyBody: "Puede llevarse varios productos y pagar una sola vez.",
  browse: "Ver productos",
  clear: "Vaciar",
  removeOne: "Quitar uno: {product}",
  addOne: "Uno más: {product}",
  combo: "Bebida + patatas",
  creditUsed: "Crédito usado",
  toPay: "A pagar",
  payWith: "¿Cómo quiere pagar?",
  payWithCredit: "Pagar con el crédito",
  methods: { card: "Tarjeta", mbway: "MB WAY", alipay: "Alipay", money: "Monedas", voucher: "Vale" },
  sheet: {
    card: "Acerque la tarjeta al lector",
    phone: "Acerque el móvil al lector",
    money: "Introduzca monedas",
    voucher: "Pase el vale por el lector",
    checking: "Confirmando el pago",
    refused: "Pago rechazado",
    refusedBody: "No se ha cobrado nada. La cesta sigue aquí.",
    missing: "Faltan {amount}",
    enough: "El crédito ya alcanza",
    cancel: "Cancelar",
    otherMethod: "Elegir otra forma",
    close: "Cerrar",
  },
  delivering: "En camino",
  deliveringBody: "Puede recogerlo todo al final, de una vez.",
  status: { waiting: "En espera", out: "Listo", stuck: "No ha salido" },
  done: "Buen provecho",
  doneBody: "Recoja los productos abajo.",
  refunded: "Un producto no ha salido. Le devolvemos {amount} en crédito.",
  creditLeft: "Aún tiene {amount} de crédito. Úselo ahora o pida la devolución en la máquina.",
  another: "Comprar más",
  finish: "Terminar",
  help: {
    title: "Cómo funciona",
    steps: [
      "Toque + para añadir a la cesta.",
      "Añada todo lo que quiera.",
      "Pague una vez, sin necesidad de cambio.",
      "Recójalo todo abajo.",
    ],
    note: "Si un producto no sale, su importe vuelve enseguida como crédito.",
  },
  idle: { title: "¿Sigue ahí?", body: "La pantalla vuelve al inicio en unos instantes.", stay: "Continuar" },
  closed: { title: "Fuera de servicio", body: "Esta máquina vuelve pronto." },
  banners: { joker: "Publicidad: película Joker", music: "Publicidad: hombre bailando con auriculares" },
};

const de: KioskText = {
  name: "Bildschirm des Automaten",
  machine: "Automat 042",
  credit: "Guthaben",
  start: "Zum Starten berühren",
  greeting: "Worauf haben Sie Lust?",
  categories: { snacks: "Snacks", drinks: "Getränke", coffee: "Kaffee", offers: "Angebote" },
  popular: "Beliebt",
  snacks: "Etwas zum Knabbern?",
  offer: "−20%",
  lastOnes: "Nur noch {n}",
  soldOut: "Ausverkauft",
  add: "{product} in den Warenkorb",
  back: "Zurück",
  tools: { home: "Start", offers: "Angebote", help: "Hilfe", language: "Sprache", reach: "Tiefer" },
  filters: { noSugar: "Ohne Zucker", noCaffeine: "Ohne Koffein", upToOne: "Bis 1 €" },
  filterLabel: "Filtern",
  noResults: "Kein Produkt passt zu diesen Filtern.",
  products: {
    cola: { name: "Coca-Cola", detail: "Dose 33 cl, gekühlt" },
    water: { name: "Wasser", detail: "Flasche, gekühlt" },
    iceTea: { name: "Eistee Pfirsich", detail: "Dose, gekühlt" },
    vinegar: { name: "Lay’s Salz & Essig", detail: "Chips" },
    cheese: { name: "Lay’s Käse", detail: "Chips" },
    ketchup: { name: "Lay’s Ketchup", detail: "Chips" },
    espresso: { name: "Espresso", detail: "Frisch zubereitet" },
    double: { name: "Doppelter Espresso", detail: "Frisch zubereitet" },
    decaf: { name: "Entkoffeiniert", detail: "Frisch zubereitet" },
  },
  slot: "Fach {slot}",
  sugar: "Zucker",
  less: "Weniger Zucker",
  more: "Mehr Zucker",
  cream: "Sahne",
  addToBasket: "In den Warenkorb",
  buyNow: "Jetzt kaufen",
  goesWith: "Passt gut dazu",
  basket: "Warenkorb",
  item: "1 Produkt",
  items: "{n} Produkte",
  checkout: "Prüfen und zahlen",
  emptyTitle: "Der Warenkorb ist leer",
  emptyBody: "Nehmen Sie mehrere Produkte und zahlen Sie nur einmal.",
  browse: "Produkte ansehen",
  clear: "Leeren",
  removeOne: "Eins weniger: {product}",
  addOne: "Eins mehr: {product}",
  combo: "Getränk + Chips",
  creditUsed: "Guthaben genutzt",
  toPay: "Zu zahlen",
  payWith: "Wie möchten Sie zahlen?",
  payWithCredit: "Mit Guthaben zahlen",
  methods: { card: "Karte", mbway: "MB WAY", alipay: "Alipay", money: "Münzen", voucher: "Gutschein" },
  sheet: {
    card: "Karte an das Lesegerät halten",
    phone: "Handy an das Lesegerät halten",
    money: "Münzen einwerfen",
    voucher: "Gutschein am Lesegerät scannen",
    checking: "Zahlung wird bestätigt",
    refused: "Zahlung abgelehnt",
    refusedBody: "Es wurde nichts abgebucht. Der Warenkorb ist noch da.",
    missing: "Noch {amount}",
    enough: "Das Guthaben reicht",
    cancel: "Abbrechen",
    otherMethod: "Andere Zahlungsart",
    close: "Schließen",
  },
  delivering: "Unterwegs",
  deliveringBody: "Sie können am Ende alles auf einmal entnehmen.",
  status: { waiting: "Wartet", out: "Bereit", stuck: "Nicht ausgegeben" },
  done: "Guten Appetit",
  doneBody: "Bitte unten entnehmen.",
  refunded: "Ein Produkt kam nicht heraus. {amount} sind wieder als Guthaben da.",
  creditLeft: "Sie haben noch {amount} Guthaben. Jetzt nutzen oder am Automaten auszahlen lassen.",
  another: "Mehr kaufen",
  finish: "Fertig",
  help: {
    title: "So funktioniert es",
    steps: [
      "Mit + in den Warenkorb legen.",
      "Alles auswählen, was Sie möchten.",
      "Einmal zahlen, ohne Wechselgeld.",
      "Alles unten entnehmen.",
    ],
    note: "Kommt ein Produkt nicht heraus, ist der Betrag sofort wieder Guthaben.",
  },
  idle: { title: "Sind Sie noch da?", body: "Der Bildschirm kehrt gleich zum Start zurück.", stay: "Weiter" },
  closed: { title: "Außer Betrieb", body: "Dieser Automat ist bald zurück." },
  banners: { joker: "Werbung: der Film Joker", music: "Werbung: tanzender Mann mit Kopfhörern" },
};

export const KIOSK_TEXT: Record<KioskLang, KioskText> = { pt, en, es, de };

export const KIOSK_LANG_NAMES: Record<KioskLang, string> = {
  pt: "Português",
  en: "English",
  es: "Español",
  de: "Deutsch",
};

/** Written by hand so the server and the browser agree on every character. */
export function euros(cents: number, lang: KioskLang): string {
  const value = (cents / 100).toFixed(2);
  return lang === "en" ? `€${value}` : `${value.replace(".", ",")}\u00a0€`;
}

export type BlockNames = Record<BlockId, string>;
