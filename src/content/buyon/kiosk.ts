import type { CampaignId } from "./campaigns";
import type { BlockId, CategoryId, Filter, Method, ProductId, Venue } from "./machine";
import type { PrefId } from "./prefs";

export const KIOSK_LANGS = ["pt", "en", "es", "de"] as const;
export type KioskLang = (typeof KIOSK_LANGS)[number];

/** Everything the screen of the machine says. {names} are filled in at runtime. */
export type KioskText = {
  name: string;
  place: Record<Venue, string>;
  credit: string;
  start: string;
  eatIn: string;
  takeAway: string;
  greeting: string;
  categories: Record<CategoryId, string>;
  popular: string;
  more: Record<Venue, string>;
  offer: string;
  lastOnes: string;
  soldOut: string;
  add: string;
  back: string;
  tools: { access: string; language: string; help: string; home: string };
  filters: Record<Filter, string>;
  filterLabel: string;
  noResults: string;
  products: Record<ProductId, { name: string; detail: string }>;
  slot: string;
  sugar: string;
  lessSugar: string;
  moreSugar: string;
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
  combo: Record<Venue, string>;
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
  table: { ask: string; detail: string };
  order: string;
  food: { preparing: string; waiting: string; counter: string; table: string; unpaid: string };
  delivering: string;
  deliveringBody: string;
  status: { waiting: string; out: string; stuck: string };
  done: string;
  doneBody: string;
  refunded: string;
  creditLeft: string;
  another: string;
  finish: string;
  help: { title: string; steps: string[]; last: Record<Venue, string>; call: string; called: string };
  prefs: { title: string; lead: string; items: Record<PrefId, { name: string; detail: string }>; reset: string };
  phone: { title: string; body: string };
  voice: { intro: string; on: string; off: string; unavailable: string };
  ad: string;
  campaigns: Record<CampaignId, string>;
  idle: { title: string; body: string; stay: string };
  closed: { title: string; body: string };
};

const pt: KioskText = {
  name: "Ecrã da máquina",
  place: { vending: "Máquina 042", restaurant: "Quiosque 3" },
  credit: "Crédito",
  start: "Toque para começar",
  eatIn: "Comer aqui",
  takeAway: "Levar",
  greeting: "O que lhe apetece?",
  categories: { snacks: "Snacks", drinks: "Bebidas", coffee: "Café", offers: "Promoções", meals: "Pratos", sides: "Guarnições", desserts: "Sobremesas" },
  popular: "Mais pedidos",
  more: { vending: "Para trincar", restaurant: "Para acompanhar" },
  offer: "−20%",
  lastOnes: "Últimos {n}",
  soldOut: "Esgotado",
  add: "Juntar {product} ao cesto",
  back: "Voltar",
  tools: { access: "Acessibilidade", language: "Língua", help: "Ajuda", home: "Início" },
  filters: { noSugar: "Sem açúcar", noCaffeine: "Sem cafeína", upToOne: "Até 1 €", vegetarian: "Vegetariano", noGluten: "Sem glúten", noMilk: "Sem leite" },
  filterLabel: "Filtrar",
  noResults: "Nenhum produto com estes filtros.",
  products: {
    burger: { name: "Hambúrguer da casa", detail: "Vaca, queijo e molho. Contém glúten, leite e ovo." },
    veggie: { name: "Hambúrguer vegetal", detail: "Quinoa, abacate e queijo. Contém glúten e leite." },
    bowl: { name: "Taça da horta", detail: "Grão, abacate e batata doce." },
    fries: { name: "Batatas fritas", detail: "Cortadas à mão." },
    soup: { name: "Sopa de tomate", detail: "Com um fio de nata. Contém leite." },
    cake: { name: "Bolo de chocolate", detail: "Uma fatia. Contém glúten, leite e ovo." },
    fruit: { name: "Fruta cortada", detail: "A que houver hoje." },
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
  lessSugar: "Menos açúcar",
  moreSugar: "Mais açúcar",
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
  combo: { vending: "Bebida + batatas", restaurant: "Bebida + prato" },
  creditUsed: "Crédito usado",
  toPay: "A pagar",
  payWith: "Como quer pagar?",
  payWithCredit: "Pagar com o crédito",
  methods: { card: "Cartão", mbway: "MB WAY", alipay: "Alipay", money: "Moedas", voucher: "Vale", counter: "Ao balcão" },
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
  table: { ask: "Levem-me o pedido à mesa", detail: "Para quem não pode ou não quer carregar um tabuleiro." },
  order: "Pedido {n}",
  food: {
    preparing: "Estamos a preparar",
    waiting: "A preparar",
    counter: "Levante ao balcão, com o número {n}.",
    table: "Sente-se. Levamos o pedido {n} à mesa.",
    unpaid: "Pague ao balcão. Não precisa de voltar a escolher.",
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
    ],
    last: { vending: "Retire tudo em baixo.", restaurant: "Espere pelo número do pedido." },
    call: "Chamar alguém",
    called: "Pedido enviado. Fique onde está, o cesto não se perde.",
  },
  prefs: {
    title: "Como quer usar este ecrã?",
    lead: "Muda já. No fim da compra, tudo volta ao normal.",
    items: {
      voice: { name: "Ouvir o ecrã", detail: "Lê tudo em voz alta e usa-se com as teclas." },
      large: { name: "Letra maior", detail: "Tudo cresce, com menos coisas de cada vez." },
      contrast: { name: "Contraste máximo", detail: "Preto, branco e contornos." },
      simple: { name: "Só o essencial", detail: "Sem publicidade nem sugestões." },
      calm: { name: "Sem pressa", detail: "O ecrã espera cinco minutos por si." },
      low: { name: "Ecrã baixo", detail: "Tudo o que se toca desce." },
      left: { name: "Mão esquerda", detail: "O cesto passa para a esquerda." },
    },
    reset: "Repor tudo",
  },
  phone: { title: "Usar o meu telemóvel", body: "Aponte a câmara. O mesmo menu abre com o seu leitor de ecrã." },
  voice: {
    intro: "Voz ligada. Use as teclas por baixo do ecrã: seguinte, anterior e OK.",
    on: "activo",
    off: "inactivo",
    unavailable: "Este browser não tem voz. O texto aparece aqui.",
  },
  ad: "Publicidade",
  campaigns: {
    pair: "Bebida e batatas, menos 30 cêntimos.",
    water: "Água fresca, menos 20%.",
    coffee: "Café tirado agora.",
    menu: "Prato e bebida, menos 1 euro.",
    garden: "Hoje há taça da horta.",
  },
  idle: { title: "Ainda está aí?", body: "O ecrã volta ao início dentro de {n} segundos.", stay: "Continuar" },
  closed: { title: "Fora de serviço", body: "Volta já." },
};

const en: KioskText = {
  name: "Machine screen",
  place: { vending: "Machine 042", restaurant: "Kiosk 3" },
  credit: "Credit",
  start: "Touch to start",
  eatIn: "Eat in",
  takeAway: "Take away",
  greeting: "What do you feel like?",
  categories: { snacks: "Snacks", drinks: "Drinks", coffee: "Coffee", offers: "Offers", meals: "Meals", sides: "Sides", desserts: "Desserts" },
  popular: "Popular choices",
  more: { vending: "How about a snack?", restaurant: "On the side" },
  offer: "−20%",
  lastOnes: "Last {n}",
  soldOut: "Sold out",
  add: "Add {product} to the basket",
  back: "Back",
  tools: { access: "Accessibility", language: "Language", help: "Help", home: "Home" },
  filters: { noSugar: "No sugar", noCaffeine: "No caffeine", upToOne: "Up to €1", vegetarian: "Vegetarian", noGluten: "No gluten", noMilk: "No milk" },
  filterLabel: "Filter",
  noResults: "No products match these filters.",
  products: {
    burger: { name: "House burger", detail: "Beef, cheese and sauce. Contains gluten, milk and egg." },
    veggie: { name: "Veggie burger", detail: "Quinoa, avocado and cheese. Contains gluten and milk." },
    bowl: { name: "Garden bowl", detail: "Chickpeas, avocado and sweet potato." },
    fries: { name: "Fries", detail: "Cut by hand." },
    soup: { name: "Tomato soup", detail: "With a little cream. Contains milk." },
    cake: { name: "Chocolate cake", detail: "One slice. Contains gluten, milk and egg." },
    fruit: { name: "Cut fruit", detail: "Whatever is in today." },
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
  lessSugar: "Less sugar",
  moreSugar: "More sugar",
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
  combo: { vending: "Drink + crisps", restaurant: "Drink + meal" },
  creditUsed: "Credit used",
  toPay: "To pay",
  payWith: "How do you want to pay?",
  payWithCredit: "Pay with credit",
  methods: { card: "Card", mbway: "MB WAY", alipay: "Alipay", money: "Coins", voucher: "Voucher", counter: "At the counter" },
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
  table: { ask: "Bring the order to my table", detail: "For anyone who cannot, or would rather not, carry a tray." },
  order: "Order {n}",
  food: {
    preparing: "We are preparing it",
    waiting: "Preparing",
    counter: "Collect it at the counter with number {n}.",
    table: "Take a seat. We bring order {n} to your table.",
    unpaid: "Pay at the counter. No need to choose again.",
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
    ],
    last: { vending: "Collect everything below.", restaurant: "Wait for your order number." },
    call: "Call someone",
    called: "Request sent. Stay where you are, your basket is safe.",
  },
  prefs: {
    title: "How do you want to use this screen?",
    lead: "It changes at once. After the purchase, everything goes back to normal.",
    items: {
      voice: { name: "Hear the screen", detail: "Reads everything aloud and works with the keys." },
      large: { name: "Larger text", detail: "Everything grows, with fewer things at a time." },
      contrast: { name: "Maximum contrast", detail: "Black, white and outlines." },
      simple: { name: "Only the essentials", detail: "No adverts and no suggestions." },
      calm: { name: "No rush", detail: "The screen waits five minutes for you." },
      low: { name: "Low screen", detail: "Everything you touch moves down." },
      left: { name: "Left hand", detail: "The basket moves to the left." },
    },
    reset: "Reset all",
  },
  phone: { title: "Use my phone", body: "Point your camera. The same menu opens with your own screen reader." },
  voice: {
    intro: "Voice on. Use the keys below the screen: next, previous and OK.",
    on: "on",
    off: "off",
    unavailable: "This browser has no voice. The words appear here.",
  },
  ad: "Advert",
  campaigns: {
    pair: "Drink and crisps, 30 cents less.",
    water: "Cold water, 20% less.",
    coffee: "Coffee, made now.",
    menu: "Meal and drink, 1 euro less.",
    garden: "Garden bowl, today.",
  },
  idle: { title: "Are you still there?", body: "The screen goes back to the start in {n} seconds.", stay: "Continue" },
  closed: { title: "Out of service", body: "Back soon." },
};

const es: KioskText = {
  name: "Pantalla de la máquina",
  place: { vending: "Máquina 042", restaurant: "Quiosco 3" },
  credit: "Crédito",
  start: "Toque para empezar",
  eatIn: "Comer aquí",
  takeAway: "Para llevar",
  greeting: "¿Qué le apetece?",
  categories: { snacks: "Snacks", drinks: "Bebidas", coffee: "Café", offers: "Ofertas", meals: "Platos", sides: "Guarniciones", desserts: "Postres" },
  popular: "Los más pedidos",
  more: { vending: "Para picar", restaurant: "Para acompañar" },
  offer: "−20%",
  lastOnes: "Últimos {n}",
  soldOut: "Agotado",
  add: "Añadir {product} a la cesta",
  back: "Volver",
  tools: { access: "Accesibilidad", language: "Idioma", help: "Ayuda", home: "Inicio" },
  filters: { noSugar: "Sin azúcar", noCaffeine: "Sin cafeína", upToOne: "Hasta 1 €", vegetarian: "Vegetariano", noGluten: "Sin gluten", noMilk: "Sin leche" },
  filterLabel: "Filtrar",
  noResults: "Ningún producto con estos filtros.",
  products: {
    burger: { name: "Hamburguesa de la casa", detail: "Ternera, queso y salsa. Contiene gluten, leche y huevo." },
    veggie: { name: "Hamburguesa vegetal", detail: "Quinoa, aguacate y queso. Contiene gluten y leche." },
    bowl: { name: "Bol de la huerta", detail: "Garbanzos, aguacate y boniato." },
    fries: { name: "Patatas fritas", detail: "Cortadas a mano." },
    soup: { name: "Sopa de tomate", detail: "Con un poco de nata. Contiene leche." },
    cake: { name: "Tarta de chocolate", detail: "Una porción. Contiene gluten, leche y huevo." },
    fruit: { name: "Fruta cortada", detail: "La que haya hoy." },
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
  lessSugar: "Menos azúcar",
  moreSugar: "Más azúcar",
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
  combo: { vending: "Bebida + patatas", restaurant: "Bebida + plato" },
  creditUsed: "Crédito usado",
  toPay: "A pagar",
  payWith: "¿Cómo quiere pagar?",
  payWithCredit: "Pagar con el crédito",
  methods: { card: "Tarjeta", mbway: "MB WAY", alipay: "Alipay", money: "Monedas", voucher: "Vale", counter: "En el mostrador" },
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
  table: { ask: "Tráiganme el pedido a la mesa", detail: "Para quien no puede o no quiere llevar una bandeja." },
  order: "Pedido {n}",
  food: {
    preparing: "Lo estamos preparando",
    waiting: "En preparación",
    counter: "Recójalo en el mostrador con el número {n}.",
    table: "Siéntese. Llevamos el pedido {n} a su mesa.",
    unpaid: "Pague en el mostrador. No hace falta volver a elegir.",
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
    ],
    last: { vending: "Recójalo todo abajo.", restaurant: "Espere el número de su pedido." },
    call: "Llamar a alguien",
    called: "Aviso enviado. Quédese donde está, la cesta no se pierde.",
  },
  prefs: {
    title: "¿Cómo quiere usar esta pantalla?",
    lead: "Cambia al momento. Al terminar, todo vuelve a la normalidad.",
    items: {
      voice: { name: "Oír la pantalla", detail: "Lo lee todo en voz alta y se usa con las teclas." },
      large: { name: "Letra más grande", detail: "Todo crece, con menos cosas a la vez." },
      contrast: { name: "Contraste máximo", detail: "Negro, blanco y contornos." },
      simple: { name: "Solo lo esencial", detail: "Sin publicidad ni sugerencias." },
      calm: { name: "Sin prisa", detail: "La pantalla le espera cinco minutos." },
      low: { name: "Pantalla baja", detail: "Todo lo que se toca baja." },
      left: { name: "Mano izquierda", detail: "La cesta pasa a la izquierda." },
    },
    reset: "Restablecer todo",
  },
  phone: { title: "Usar mi móvil", body: "Apunte con la cámara. El mismo menú se abre con su lector de pantalla." },
  voice: {
    intro: "Voz activada. Use las teclas debajo de la pantalla: siguiente, anterior y OK.",
    on: "activado",
    off: "desactivado",
    unavailable: "Este navegador no tiene voz. El texto aparece aquí.",
  },
  ad: "Publicidad",
  campaigns: {
    pair: "Bebida y patatas, 30 céntimos menos.",
    water: "Agua fría, un 20% menos.",
    coffee: "Café recién hecho.",
    menu: "Plato y bebida, 1 euro menos.",
    garden: "Hoy hay bol de la huerta.",
  },
  idle: { title: "¿Sigue ahí?", body: "La pantalla vuelve al inicio en {n} segundos.", stay: "Continuar" },
  closed: { title: "Fuera de servicio", body: "Vuelve pronto." },
};

const de: KioskText = {
  name: "Bildschirm des Automaten",
  place: { vending: "Automat 042", restaurant: "Terminal 3" },
  credit: "Guthaben",
  start: "Zum Starten berühren",
  eatIn: "Hier essen",
  takeAway: "Mitnehmen",
  greeting: "Worauf haben Sie Lust?",
  categories: { snacks: "Snacks", drinks: "Getränke", coffee: "Kaffee", offers: "Angebote", meals: "Gerichte", sides: "Beilagen", desserts: "Desserts" },
  popular: "Beliebt",
  more: { vending: "Etwas zum Knabbern?", restaurant: "Dazu passt" },
  offer: "−20%",
  lastOnes: "Nur noch {n}",
  soldOut: "Ausverkauft",
  add: "{product} in den Warenkorb",
  back: "Zurück",
  tools: { access: "Barrierefrei", language: "Sprache", help: "Hilfe", home: "Start" },
  filters: { noSugar: "Ohne Zucker", noCaffeine: "Ohne Koffein", upToOne: "Bis 1 €", vegetarian: "Vegetarisch", noGluten: "Ohne Gluten", noMilk: "Ohne Milch" },
  filterLabel: "Filtern",
  noResults: "Kein Produkt passt zu diesen Filtern.",
  products: {
    burger: { name: "Burger des Hauses", detail: "Rind, Käse und Soße. Enthält Gluten, Milch und Ei." },
    veggie: { name: "Veggie-Burger", detail: "Quinoa, Avocado und Käse. Enthält Gluten und Milch." },
    bowl: { name: "Garten-Bowl", detail: "Kichererbsen, Avocado und Süßkartoffel." },
    fries: { name: "Pommes", detail: "Von Hand geschnitten." },
    soup: { name: "Tomatensuppe", detail: "Mit etwas Sahne. Enthält Milch." },
    cake: { name: "Schokoladenkuchen", detail: "Ein Stück. Enthält Gluten, Milch und Ei." },
    fruit: { name: "Obst", detail: "Was es heute gibt." },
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
  lessSugar: "Weniger Zucker",
  moreSugar: "Mehr Zucker",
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
  combo: { vending: "Getränk + Chips", restaurant: "Getränk + Gericht" },
  creditUsed: "Guthaben genutzt",
  toPay: "Zu zahlen",
  payWith: "Wie möchten Sie zahlen?",
  payWithCredit: "Mit Guthaben zahlen",
  methods: { card: "Karte", mbway: "MB WAY", alipay: "Alipay", money: "Münzen", voucher: "Gutschein", counter: "An der Theke" },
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
  table: { ask: "Bitte an den Tisch bringen", detail: "Für alle, die kein Tablett tragen können oder möchten." },
  order: "Bestellung {n}",
  food: {
    preparing: "Wird zubereitet",
    waiting: "In Arbeit",
    counter: "Bitte an der Theke abholen, Nummer {n}.",
    table: "Nehmen Sie Platz. Wir bringen Bestellung {n} an den Tisch.",
    unpaid: "Bitte an der Theke zahlen. Sie müssen nicht neu wählen.",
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
    ],
    last: { vending: "Alles unten entnehmen.", restaurant: "Auf die Bestellnummer warten." },
    call: "Hilfe rufen",
    called: "Anfrage gesendet. Bleiben Sie hier, der Warenkorb bleibt.",
  },
  prefs: {
    title: "Wie möchten Sie den Bildschirm nutzen?",
    lead: "Ändert sich sofort. Nach dem Kauf ist alles wieder normal.",
    items: {
      voice: { name: "Vorlesen", detail: "Liest alles vor und lässt sich mit Tasten bedienen." },
      large: { name: "Größere Schrift", detail: "Alles wächst, mit weniger auf einmal." },
      contrast: { name: "Maximaler Kontrast", detail: "Schwarz, Weiß und Konturen." },
      simple: { name: "Nur das Wichtige", detail: "Ohne Werbung und Vorschläge." },
      calm: { name: "Ohne Eile", detail: "Der Bildschirm wartet fünf Minuten." },
      low: { name: "Tiefer", detail: "Alles zum Berühren rückt nach unten." },
      left: { name: "Linke Hand", detail: "Der Warenkorb rückt nach links." },
    },
    reset: "Zurücksetzen",
  },
  phone: { title: "Mein Handy nutzen", body: "Kamera darauf richten. Das Menü öffnet sich mit Ihrem Screenreader." },
  voice: {
    intro: "Ton an. Nutzen Sie die Tasten unter dem Bildschirm: weiter, zurück und OK.",
    on: "an",
    off: "aus",
    unavailable: "Dieser Browser hat keine Stimme. Der Text erscheint hier.",
  },
  ad: "Werbung",
  campaigns: {
    pair: "Getränk und Chips, 30 Cent weniger.",
    water: "Kaltes Wasser, 20% weniger.",
    coffee: "Kaffee, frisch gemacht.",
    menu: "Gericht und Getränk, 1 Euro weniger.",
    garden: "Heute: Garten-Bowl.",
  },
  idle: { title: "Sind Sie noch da?", body: "Der Bildschirm kehrt in {n} Sekunden zum Start zurück.", stay: "Weiter" },
  closed: { title: "Außer Betrieb", body: "Bald wieder da." },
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
