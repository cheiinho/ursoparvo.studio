import type { CampaignId } from "./campaigns";
import type { BlockId, CategoryId, Config, Filter, Method, ProductId, Venue } from "./machine";
import type { PrefId } from "./prefs";

export const KIOSK_LANGS = ["pt", "en", "es", "de"] as const;
export type KioskLang = (typeof KIOSK_LANGS)[number];

/** What the operator wrote, or what the screen already says in this language. */
export function textOf(config: Config, t: KioskText, id: ProductId): { name: string; detail: string } {
  const own = config.products[id];
  return {
    name: own.name.trim() || t.products[id].name,
    // A new product with nothing written says nothing
    detail: own.detail.trim() || (id === "fresh" && own.name.trim() ? "" : t.products[id].detail),
  };
}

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
  fresh: string;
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
  tap: { title: string; detail: string };
  methods: Record<Method, string>;
  sheet: {
    card: string;
    phone: string;
    money: string;
    voucher: string;
    checking: string;
    refused: string;
    refusedBody: string;
    unknown: string;
    unknownBody: string;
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
  credit: "Saldo",
  start: "Toque para começar",
  eatIn: "Comer aqui",
  takeAway: "Take-away",
  greeting: "O que lhe apetece?",
  categories: { snacks: "Snacks", drinks: "Bebidas", coffee: "Café", offers: "Promoções", meals: "Pratos", sides: "Extras", desserts: "Sobremesas" },
  popular: "Mais pedidos",
  more: { vending: "Para petiscar", restaurant: "Para acompanhar" },
  offer: "−{n}%",
  fresh: "Novo",
  lastOnes: "Últimos {n}",
  soldOut: "Esgotado",
  add: "Adicionar {product} ao cesto",
  back: "Voltar",
  tools: { access: "Acessibilidade", language: "Idioma", help: "Ajuda", home: "Início" },
  filters: { noSugar: "Sem açúcar", noCaffeine: "Sem cafeína", upToOne: "Até 1 €", vegetarian: "Vegetariano", noGluten: "Sem glúten", noMilk: "Sem leite" },
  filterLabel: "Filtrar",
  noResults: "Nada com estes filtros. Tire um e veja mais.",
  products: {
    fresh: { name: "Produto novo", detail: "Acabado de chegar" },
    burger: { name: "Hambúrguer da casa", detail: "Vaca, queijo e molho. Contém glúten, leite e ovo." },
    veggie: { name: "Hambúrguer vegetal", detail: "Quinoa, abacate e queijo. Contém glúten e leite." },
    bowl: { name: "Bowl da horta", detail: "Grão, abacate e batata doce." },
    fries: { name: "Batatas fritas", detail: "Cortadas à mão, fritas na hora." },
    soup: { name: "Sopa de tomate", detail: "Com um fio de nata. Contém leite." },
    cake: { name: "Bolo de chocolate", detail: "Fatia generosa. Contém glúten, leite e ovo." },
    fruit: { name: "Fruta fresca", detail: "Da época, cortada hoje." },
    cola: { name: "Cola", detail: "Lata 33 cl, fresca" },
    water: { name: "Água", detail: "Garrafa, fresca" },
    iceTea: { name: "Chá frio de pêssego", detail: "Lata, fresca" },
    vinegar: { name: "Batatas sal e vinagre", detail: "Pacote individual" },
    cheese: { name: "Batatas de queijo", detail: "Pacote individual" },
    ketchup: { name: "Batatas de ketchup", detail: "Pacote individual" },
    espresso: { name: "Café expresso", detail: "Tirado na hora" },
    double: { name: "Expresso duplo", detail: "Tirado na hora" },
    decaf: { name: "Descafeinado", detail: "Tirado na hora" },
  },
  slot: "Posição {slot}",
  sugar: "Açúcar",
  lessSugar: "Menos açúcar",
  moreSugar: "Mais açúcar",
  cream: "Natas",
  addToBasket: "Adicionar ao cesto",
  buyNow: "Comprar agora",
  goesWith: "Combina bem com",
  basket: "Cesto",
  item: "1 produto",
  items: "{n} produtos",
  checkout: "Pagar",
  emptyTitle: "O seu cesto está vazio",
  emptyBody: "Leve tudo o que quiser e pague só uma vez.",
  browse: "Ver produtos",
  clear: "Esvaziar",
  removeOne: "Tirar um: {product}",
  addOne: "Mais um: {product}",
  combo: { vending: "Bebida + batatas", restaurant: "Bebida + prato" },
  creditUsed: "Saldo usado",
  toPay: "A pagar",
  payWith: "Ou pague com",
  payWithCredit: "Pagar com saldo",
  tap: { title: "Aproxime o cartão", detail: "O leitor já está à espera. Não precisa de tocar em nada." },
  methods: { card: "Cartão", phone: "Telemóvel", money: "Moedas", voucher: "Voucher", counter: "Ao balcão" },
  sheet: {
    card: "Aproxime o cartão do leitor",
    phone: "Aproxime o telemóvel do leitor",
    money: "Introduza moedas",
    voucher: "Aproxime o voucher do leitor",
    checking: "Só um momento…",
    refused: "O pagamento não passou",
    refusedBody: "Não lhe cobrámos nada e o cesto continua aqui.",
    unknown: "A ligação caiu",
    unknownBody: "Ainda não sabemos se o pagamento passou. Não pague outra vez. O cesto está guardado.",
    missing: "Faltam {amount}",
    enough: "O seu saldo chega",
    cancel: "Cancelar",
    otherMethod: "Pagar de outra forma",
    close: "Fechar",
  },
  table: { ask: "Servir à mesa", detail: "Levamos-lhe o tabuleiro. É só pedir." },
  order: "Pedido {n}",
  food: {
    preparing: "Já estamos a preparar o seu pedido.",
    waiting: "A preparar",
    counter: "Está pronto. Levante-o ao balcão com o número {n}.",
    table: "Fique à vontade. Levamos o pedido {n} à sua mesa.",
    unpaid: "Falta pagar ao balcão. Basta dizer o número.",
  },
  delivering: "Está quase",
  deliveringBody: "Retire tudo no fim, de uma só vez.",
  status: { waiting: "À espera", out: "Pronto", stuck: "Ficou preso" },
  done: "Bom apetite",
  doneBody: "Está tudo na gaveta, aqui em baixo.",
  refunded: "Um produto ficou preso. Já tem {amount} de volta no saldo.",
  creditLeft: "Ainda tem {amount} de saldo. Gaste-o agora ou peça o dinheiro de volta na máquina.",
  another: "Comprar mais",
  finish: "Terminar",
  help: {
    title: "Como funciona",
    steps: [
      "Toque no preço para adicionar.",
      "Escolha tudo o que quiser levar.",
      "Pague uma só vez, sem trocos.",
    ],
    last: { vending: "Retire tudo da gaveta.", restaurant: "Aguarde pelo número do seu pedido." },
    call: "Falar com alguém",
    called: "Já avisámos a equipa. O seu cesto fica à espera.",
  },
  prefs: {
    title: "Ajuste o ecrã a si",
    lead: "O efeito é imediato. No fim da compra, o ecrã esquece tudo.",
    items: {
      voice: { name: "Ouvir o ecrã", detail: "O ecrã fala. Basta usar as teclas." },
      large: { name: "Texto maior", detail: "Mais fácil de ler, com menos em cada ecrã." },
      contrast: { name: "Alto contraste", detail: "Preto, branco e contornos bem marcados." },
      simple: { name: "Só o essencial", detail: "Sem anúncios nem sugestões." },
      calm: { name: "Sem pressa", detail: "Cinco minutos sem o ecrã o interromper." },
      low: { name: "Baixar ecrã", detail: "Traz todos os botões para baixo." },
      left: { name: "Mão esquerda", detail: "Passa o cesto para a esquerda." },
    },
    reset: "Repor tudo",
  },
  phone: { title: "Continuar no telemóvel", body: "Aponte a câmara e tem o mesmo menu, com o seu leitor de ecrã." },
  voice: {
    intro: "Voz ligada. Use as teclas por baixo do ecrã: anterior, seguinte e OK.",
    on: "activo",
    off: "inactivo",
    unavailable: "Este browser não tem voz. Leia aqui o que seria dito.",
  },
  ad: "Publicidade",
  campaigns: {
    pair: "Bebida com batatas? Poupe 30 cêntimos.",
    water: "Água fresca com 20% de desconto.",
    coffee: "Um café acabado de tirar?",
    menu: "Prato com bebida? Poupe 1 €.",
    garden: "Hoje há bowl da horta.",
  },
  idle: { title: "Ainda está aí?", body: "Sem resposta, recomeçamos em {n} segundos.", stay: "Ainda estou aqui" },
  closed: { title: "Fora de serviço", body: "Voltamos em breve." },
};

const en: KioskText = {
  name: "Machine screen",
  place: { vending: "Machine 042", restaurant: "Kiosk 3" },
  credit: "Credit",
  start: "Touch to start",
  eatIn: "Eat in",
  takeAway: "Take away",
  greeting: "What are you in the mood for?",
  categories: { snacks: "Snacks", drinks: "Drinks", coffee: "Coffee", offers: "Offers", meals: "Meals", sides: "Sides", desserts: "Desserts" },
  popular: "Most popular",
  more: { vending: "Something to nibble?", restaurant: "On the side" },
  offer: "−{n}%",
  fresh: "New",
  lastOnes: "Last {n}",
  soldOut: "Sold out",
  add: "Add {product} to the basket",
  back: "Back",
  tools: { access: "Accessibility", language: "Language", help: "Help", home: "Home" },
  filters: { noSugar: "No sugar", noCaffeine: "No caffeine", upToOne: "Up to €1", vegetarian: "Vegetarian", noGluten: "No gluten", noMilk: "No milk" },
  filterLabel: "Filter",
  noResults: "Nothing matches. Try removing a filter.",
  products: {
    fresh: { name: "New product", detail: "Just in" },
    burger: { name: "House burger", detail: "Beef, cheese and sauce. Contains gluten, milk and egg." },
    veggie: { name: "Veggie burger", detail: "Quinoa, avocado and cheese. Contains gluten and milk." },
    bowl: { name: "Garden bowl", detail: "Chickpeas, avocado and sweet potato." },
    fries: { name: "Fries", detail: "Hand-cut and freshly fried." },
    soup: { name: "Tomato soup", detail: "With a little cream. Contains milk." },
    cake: { name: "Chocolate cake", detail: "A generous slice. Contains gluten, milk and egg." },
    fruit: { name: "Fresh fruit", detail: "In season, cut today." },
    cola: { name: "Cola", detail: "33 cl can, chilled" },
    water: { name: "Water", detail: "Bottle, chilled" },
    iceTea: { name: "Peach iced tea", detail: "Can, chilled" },
    vinegar: { name: "Salt & vinegar crisps", detail: "Single bag" },
    cheese: { name: "Cheese crisps", detail: "Single bag" },
    ketchup: { name: "Ketchup crisps", detail: "Single bag" },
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
  checkout: "Pay",
  emptyTitle: "Your basket is empty",
  emptyBody: "Take as much as you like and pay just once.",
  browse: "See products",
  clear: "Clear all",
  removeOne: "Remove one: {product}",
  addOne: "One more: {product}",
  combo: { vending: "Drink + crisps", restaurant: "Drink + meal" },
  creditUsed: "Credit used",
  toPay: "To pay",
  payWith: "Or pay with",
  payWithCredit: "Pay with credit",
  tap: { title: "Tap your card", detail: "The reader is ready. Nothing to press." },
  methods: { card: "Card", phone: "Phone", money: "Coins", voucher: "Voucher", counter: "At the counter" },
  sheet: {
    card: "Hold your card to the reader",
    phone: "Hold your phone to the reader",
    money: "Insert coins",
    voucher: "Scan your voucher at the reader",
    checking: "Just a moment…",
    refused: "That payment didn’t go through",
    refusedBody: "You haven’t been charged, and your basket is still here.",
    unknown: "The connection dropped",
    unknownBody: "We don’t know yet whether your payment went through. Please don’t pay again. Your basket is safe.",
    missing: "{amount} to go",
    enough: "Your credit covers it",
    cancel: "Cancel",
    otherMethod: "Pay another way",
    close: "Close",
  },
  table: { ask: "Table service", detail: "We’ll carry the tray. Just ask." },
  order: "Order {n}",
  food: {
    preparing: "We’re already on it.",
    waiting: "Preparing",
    counter: "It’s ready. Pick it up at the counter with number {n}.",
    table: "Make yourself comfortable. We’ll bring order {n} to your table.",
    unpaid: "Pay at the counter. Just give your number.",
  },
  delivering: "Almost there",
  deliveringBody: "Collect everything at the end, in one go.",
  status: { waiting: "Waiting", out: "Ready", stuck: "Got stuck" },
  done: "Enjoy",
  doneBody: "It’s all in the tray below.",
  refunded: "One product got stuck. {amount} is back in your credit.",
  creditLeft: "You have {amount} left. Spend it now or ask the machine for it back.",
  another: "Buy more",
  finish: "Finish",
  help: {
    title: "How it works",
    steps: [
      "Touch a price to add it.",
      "Choose everything you want.",
      "Pay once. No change needed.",
    ],
    last: { vending: "Collect it all from the tray.", restaurant: "Wait for your order number." },
    call: "Talk to someone",
    called: "The team has been told. Your basket will wait.",
  },
  prefs: {
    title: "Make this screen yours",
    lead: "It takes effect straight away. When you finish, the screen forgets it all.",
    items: {
      voice: { name: "Read aloud", detail: "The screen talks. Just use the keys." },
      large: { name: "Larger text", detail: "Easier to read, with less on each screen." },
      contrast: { name: "High contrast", detail: "Black, white and strong outlines." },
      simple: { name: "Just the essentials", detail: "No ads, no suggestions." },
      calm: { name: "No rush", detail: "Five minutes with no interruptions." },
      low: { name: "Lower screen", detail: "Brings every button down." },
      left: { name: "Left hand", detail: "Moves the basket to the left." },
    },
    reset: "Reset all",
  },
  phone: { title: "Continue on your phone", body: "Point your camera for the same menu, with your own screen reader." },
  voice: {
    intro: "Voice on. Use the keys below the screen: next, previous and OK.",
    on: "on",
    off: "off",
    unavailable: "This browser has no voice. Read here what it would say.",
  },
  ad: "Ad",
  campaigns: {
    pair: "Crisps with that drink? Save 30 cents.",
    water: "Cold water, 20% off.",
    coffee: "Fancy a fresh coffee?",
    menu: "A drink with your meal? Save €1.",
    garden: "Garden bowl. On today.",
  },
  idle: { title: "Are you still there?", body: "No reply and we start over in {n} seconds.", stay: "I’m still here" },
  closed: { title: "Out of service", body: "Back soon." },
};

const es: KioskText = {
  name: "Pantalla de la máquina",
  place: { vending: "Máquina 042", restaurant: "Quiosco 3" },
  credit: "Saldo",
  start: "Toque para empezar",
  eatIn: "Comer aquí",
  takeAway: "Para llevar",
  greeting: "¿Qué le apetece?",
  categories: { snacks: "Snacks", drinks: "Bebidas", coffee: "Café", offers: "Ofertas", meals: "Platos", sides: "Extras", desserts: "Postres" },
  popular: "Los más pedidos",
  more: { vending: "Para picar", restaurant: "Para acompañar" },
  offer: "−{n}%",
  fresh: "Nuevo",
  lastOnes: "Últimos {n}",
  soldOut: "Agotado",
  add: "Añadir {product} a la cesta",
  back: "Volver",
  tools: { access: "Accesibilidad", language: "Idioma", help: "Ayuda", home: "Inicio" },
  filters: { noSugar: "Sin azúcar", noCaffeine: "Sin cafeína", upToOne: "Hasta 1 €", vegetarian: "Vegetariano", noGluten: "Sin gluten", noMilk: "Sin leche" },
  filterLabel: "Filtrar",
  noResults: "Nada con estos filtros. Quite uno y verá más.",
  products: {
    fresh: { name: "Producto nuevo", detail: "Recién llegado" },
    burger: { name: "Hamburguesa de la casa", detail: "Ternera, queso y salsa. Contiene gluten, leche y huevo." },
    veggie: { name: "Hamburguesa vegetal", detail: "Quinoa, aguacate y queso. Contiene gluten y leche." },
    bowl: { name: "Bol de la huerta", detail: "Garbanzos, aguacate y boniato." },
    fries: { name: "Patatas fritas", detail: "Cortadas a mano y recién fritas." },
    soup: { name: "Sopa de tomate", detail: "Con un poco de nata. Contiene leche." },
    cake: { name: "Tarta de chocolate", detail: "Una buena porción. Contiene gluten, leche y huevo." },
    fruit: { name: "Fruta fresca", detail: "De temporada, cortada hoy." },
    cola: { name: "Cola", detail: "Lata 33 cl, fría" },
    water: { name: "Agua", detail: "Botella, fría" },
    iceTea: { name: "Té frío de melocotón", detail: "Lata, fría" },
    vinegar: { name: "Patatas sal y vinagre", detail: "Bolsa individual" },
    cheese: { name: "Patatas de queso", detail: "Bolsa individual" },
    ketchup: { name: "Patatas de kétchup", detail: "Bolsa individual" },
    espresso: { name: "Café expreso", detail: "Hecho al momento" },
    double: { name: "Expreso doble", detail: "Hecho al momento" },
    decaf: { name: "Descafeinado", detail: "Hecho al momento" },
  },
  slot: "Posición {slot}",
  sugar: "Azúcar",
  lessSugar: "Menos azúcar",
  moreSugar: "Más azúcar",
  cream: "Nata",
  addToBasket: "Añadir a la cesta",
  buyNow: "Comprar ahora",
  goesWith: "Combina con",
  basket: "Cesta",
  item: "1 producto",
  items: "{n} productos",
  checkout: "Pagar",
  emptyTitle: "Su cesta está vacía",
  emptyBody: "Llévese todo lo que quiera y pague una sola vez.",
  browse: "Ver productos",
  clear: "Vaciar",
  removeOne: "Quitar uno: {product}",
  addOne: "Uno más: {product}",
  combo: { vending: "Bebida + patatas", restaurant: "Bebida + plato" },
  creditUsed: "Saldo usado",
  toPay: "A pagar",
  payWith: "O pague con",
  payWithCredit: "Pagar con saldo",
  tap: { title: "Acerque la tarjeta", detail: "El lector ya está listo. No hay que tocar nada." },
  methods: { card: "Tarjeta", phone: "Móvil", money: "Monedas", voucher: "Cupón", counter: "En el mostrador" },
  sheet: {
    card: "Acerque la tarjeta al lector",
    phone: "Acerque el móvil al lector",
    money: "Introduzca monedas",
    voucher: "Acerque el cupón al lector",
    checking: "Un momento…",
    refused: "El pago no ha pasado",
    refusedBody: "No le hemos cobrado nada y su cesta sigue aquí.",
    unknown: "Se ha perdido la conexión",
    unknownBody: "Aún no sabemos si el pago ha pasado. No pague otra vez. Su cesta está guardada.",
    missing: "Faltan {amount}",
    enough: "Su saldo es suficiente",
    cancel: "Cancelar",
    otherMethod: "Pagar de otra forma",
    close: "Cerrar",
  },
  table: { ask: "Servicio en mesa", detail: "Le llevamos la bandeja. Solo tiene que pedirlo." },
  order: "Pedido {n}",
  food: {
    preparing: "Ya estamos preparando su pedido.",
    waiting: "En preparación",
    counter: "Ya está listo. Recójalo en el mostrador con el número {n}.",
    table: "Póngase cómodo. Le llevamos el pedido {n} a la mesa.",
    unpaid: "Falta pagar en el mostrador. Basta con decir su número.",
  },
  delivering: "Ya casi está",
  deliveringBody: "Recójalo todo al final, de una vez.",
  status: { waiting: "En espera", out: "Listo", stuck: "Se ha atascado" },
  done: "Buen provecho",
  doneBody: "Lo tiene todo en la bandeja, aquí abajo.",
  refunded: "Un producto se ha atascado. Ya tiene {amount} de vuelta en su saldo.",
  creditLeft: "Aún tiene {amount} de saldo. Gástelo ahora o pida su dinero en la máquina.",
  another: "Comprar más",
  finish: "Terminar",
  help: {
    title: "Cómo funciona",
    steps: [
      "Toque el precio para añadir.",
      "Elija todo lo que quiera llevarse.",
      "Pague una sola vez, sin cambio.",
    ],
    last: { vending: "Recójalo todo de la bandeja.", restaurant: "Espere el número de su pedido." },
    call: "Hablar con alguien",
    called: "Hemos avisado al equipo. Su cesta le espera.",
  },
  prefs: {
    title: "Adapte la pantalla a usted",
    lead: "El cambio es inmediato. Al terminar, la pantalla lo olvida todo.",
    items: {
      voice: { name: "Escuchar la pantalla", detail: "La pantalla habla. Basta con usar las teclas." },
      large: { name: "Texto más grande", detail: "Más fácil de leer, con menos en cada pantalla." },
      contrast: { name: "Alto contraste", detail: "Negro, blanco y contornos bien marcados." },
      simple: { name: "Solo lo esencial", detail: "Sin anuncios ni sugerencias." },
      calm: { name: "Sin prisa", detail: "Cinco minutos sin interrupciones." },
      low: { name: "Bajar pantalla", detail: "Baja todos los botones." },
      left: { name: "Mano izquierda", detail: "Pasa la cesta a la izquierda." },
    },
    reset: "Restablecer todo",
  },
  phone: { title: "Seguir en el móvil", body: "Apunte con la cámara: el mismo menú, con su lector de pantalla." },
  voice: {
    intro: "Voz activada. Use las teclas debajo de la pantalla: siguiente, anterior y OK.",
    on: "activado",
    off: "desactivado",
    unavailable: "Este navegador no tiene voz. Lea aquí lo que diría.",
  },
  ad: "Publicidad",
  campaigns: {
    pair: "¿Bebida con patatas? Ahorre 30 céntimos.",
    water: "Agua fría con un 20% de descuento.",
    coffee: "¿Un café recién hecho?",
    menu: "¿Plato con bebida? Ahorre 1 €.",
    garden: "Hoy hay bol de la huerta.",
  },
  idle: { title: "¿Sigue ahí?", body: "Si no responde, empezamos de nuevo en {n} segundos.", stay: "Sigo aquí" },
  closed: { title: "Fuera de servicio", body: "Volvemos pronto." },
};

const de: KioskText = {
  name: "Bildschirm des Automaten",
  place: { vending: "Automat 042", restaurant: "Terminal 3" },
  credit: "Guthaben",
  start: "Los geht’s",
  eatIn: "Hier essen",
  takeAway: "Mitnehmen",
  greeting: "Worauf haben Sie Lust?",
  categories: { snacks: "Snacks", drinks: "Getränke", coffee: "Kaffee", offers: "Angebote", meals: "Gerichte", sides: "Extras", desserts: "Desserts" },
  popular: "Beliebt",
  more: { vending: "Etwas zum Knabbern?", restaurant: "Dazu passt" },
  offer: "−{n}%",
  fresh: "Neu",
  lastOnes: "Nur noch {n}",
  soldOut: "Ausverkauft",
  add: "{product} in den Warenkorb",
  back: "Zurück",
  tools: { access: "Barrierefrei", language: "Sprache", help: "Hilfe", home: "Start" },
  filters: { noSugar: "Ohne Zucker", noCaffeine: "Ohne Koffein", upToOne: "Bis 1 €", vegetarian: "Vegetarisch", noGluten: "Ohne Gluten", noMilk: "Ohne Milch" },
  filterLabel: "Filtern",
  noResults: "Nichts gefunden. Nehmen Sie einen Filter heraus.",
  products: {
    fresh: { name: "Neues Produkt", detail: "Gerade eingetroffen" },
    burger: { name: "Burger des Hauses", detail: "Rind, Käse und Soße. Enthält Gluten, Milch und Ei." },
    veggie: { name: "Veggie-Burger", detail: "Quinoa, Avocado und Käse. Enthält Gluten und Milch." },
    bowl: { name: "Garten-Bowl", detail: "Kichererbsen, Avocado und Süßkartoffel." },
    fries: { name: "Pommes", detail: "Von Hand geschnitten, frisch frittiert." },
    soup: { name: "Tomatensuppe", detail: "Mit etwas Sahne. Enthält Milch." },
    cake: { name: "Schokoladenkuchen", detail: "Ein großes Stück. Enthält Gluten, Milch und Ei." },
    fruit: { name: "Frisches Obst", detail: "Saisonal, heute geschnitten." },
    cola: { name: "Cola", detail: "Dose 33 cl, gekühlt" },
    water: { name: "Wasser", detail: "Flasche, gekühlt" },
    iceTea: { name: "Eistee Pfirsich", detail: "Dose, gekühlt" },
    vinegar: { name: "Chips Salz & Essig", detail: "Einzelpackung" },
    cheese: { name: "Chips Käse", detail: "Einzelpackung" },
    ketchup: { name: "Chips Ketchup", detail: "Einzelpackung" },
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
  checkout: "Zahlen",
  emptyTitle: "Ihr Warenkorb ist leer",
  emptyBody: "Nehmen Sie, was Sie möchten, und zahlen Sie nur einmal.",
  browse: "Produkte ansehen",
  clear: "Leeren",
  removeOne: "Eins weniger: {product}",
  addOne: "Eins mehr: {product}",
  combo: { vending: "Getränk + Chips", restaurant: "Getränk + Gericht" },
  creditUsed: "Guthaben genutzt",
  toPay: "Zu zahlen",
  payWith: "Oder zahlen mit",
  payWithCredit: "Mit Guthaben zahlen",
  tap: { title: "Karte einfach auflegen", detail: "Das Lesegerät ist bereit. Nichts antippen." },
  methods: { card: "Karte", phone: "Handy", money: "Münzen", voucher: "Gutschein", counter: "An der Theke" },
  sheet: {
    card: "Karte an das Lesegerät halten",
    phone: "Handy an das Lesegerät halten",
    money: "Münzen einwerfen",
    voucher: "Gutschein am Lesegerät scannen",
    checking: "Einen Moment…",
    refused: "Die Zahlung hat nicht geklappt",
    refusedBody: "Es wurde nichts abgebucht, Ihr Warenkorb ist noch da.",
    unknown: "Die Verbindung ist unterbrochen",
    unknownBody: "Wir wissen noch nicht, ob die Zahlung geklappt hat. Bitte nicht noch einmal zahlen. Ihr Warenkorb ist gespeichert.",
    missing: "Noch {amount}",
    enough: "Ihr Guthaben reicht",
    cancel: "Abbrechen",
    otherMethod: "Anders bezahlen",
    close: "Schließen",
  },
  table: { ask: "Am Tisch serviert", detail: "Wir tragen das Tablett. Einfach Bescheid sagen." },
  order: "Bestellung {n}",
  food: {
    preparing: "Wir sind schon dabei.",
    waiting: "In Arbeit",
    counter: "Fertig! Abholung an der Theke mit Nummer {n}.",
    table: "Nehmen Sie Platz. Wir bringen Bestellung {n} an den Tisch.",
    unpaid: "Bitte an der Theke zahlen. Ihre Nummer genügt.",
  },
  delivering: "Gleich fertig",
  deliveringBody: "Entnehmen Sie am Ende alles auf einmal.",
  status: { waiting: "Wartet", out: "Bereit", stuck: "Steckt fest" },
  done: "Guten Appetit",
  doneBody: "Alles liegt unten im Ausgabefach.",
  refunded: "Ein Produkt steckt fest. {amount} sind wieder auf Ihrem Guthaben.",
  creditLeft: "Sie haben noch {amount} Guthaben. Jetzt nutzen oder am Automaten auszahlen lassen.",
  another: "Mehr kaufen",
  finish: "Fertig",
  help: {
    title: "So funktioniert es",
    steps: [
      "Preis antippen, um etwas hinzuzufügen.",
      "Alles auswählen, was Sie möchten.",
      "Einmal zahlen, ohne Wechselgeld.",
    ],
    last: { vending: "Alles aus dem Ausgabefach nehmen.", restaurant: "Auf die Bestellnummer warten." },
    call: "Mit jemandem sprechen",
    called: "Das Team weiß Bescheid. Ihr Warenkorb wartet.",
  },
  prefs: {
    title: "So passt der Bildschirm zu Ihnen",
    lead: "Wirkt sofort. Nach dem Kauf vergisst der Bildschirm alles.",
    items: {
      voice: { name: "Vorlesen", detail: "Der Bildschirm spricht. Die Tasten genügen." },
      large: { name: "Größere Schrift", detail: "Leichter zu lesen, mit weniger pro Bildschirm." },
      contrast: { name: "Hoher Kontrast", detail: "Schwarz, Weiß und klare Konturen." },
      simple: { name: "Nur das Wichtige", detail: "Ohne Werbung und Vorschläge." },
      calm: { name: "Ohne Eile", detail: "Fünf Minuten ohne Unterbrechung." },
      low: { name: "Tiefer stellen", detail: "Holt alle Tasten nach unten." },
      left: { name: "Linke Hand", detail: "Setzt den Warenkorb nach links." },
    },
    reset: "Zurücksetzen",
  },
  phone: { title: "Am Handy weitermachen", body: "Kamera darauf richten: dasselbe Menü, mit Ihrem Screenreader." },
  voice: {
    intro: "Ton an. Nutzen Sie die Tasten unter dem Bildschirm: weiter, zurück und OK.",
    on: "an",
    off: "aus",
    unavailable: "Dieser Browser hat keine Stimme. Hier steht, was er sagen würde.",
  },
  ad: "Werbung",
  campaigns: {
    pair: "Chips zum Getränk? 30 Cent sparen.",
    water: "Kaltes Wasser, 20% günstiger.",
    coffee: "Lust auf frischen Kaffee?",
    menu: "Getränk zum Gericht? 1 € sparen.",
    garden: "Heute: Garten-Bowl.",
  },
  idle: { title: "Sind Sie noch da?", body: "Ohne Antwort beginnen wir in {n} Sekunden neu.", stay: "Ich bin noch da" },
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
