import { ESTIMATES } from "@/content/estimates";
import type { KioskContent } from "./types";

export const kioskPt: KioskContent = {
  meta: {
    title: "Quiosque · Caso de estudo de produto · Urso-Parvo Studio",
    description:
      "Um ecrã de compra para máquinas de vending e restaurantes, com vários produtos num cesto e um só pagamento. Este caso explica como funciona, como foi desenhado e que normas de acessibilidade segue.",
  },
  labels: { context: "Contexto do projecto", exploration: "Exploração de design" },
  opening: {
    subject: "Quiosque.",
    detail: "Ecrã de compra para máquinas de vending e restaurantes.",
    summary: [
      {
        term: "O que é e para quem",
        detail:
          "Um ecrã onde se escolhem vários produtos e se paga uma só vez. É para quem compra na máquina ou no restaurante, e para os operadores que gerem os equipamentos.",
      },
      {
        term: "O meu papel",
        detail:
          "Marca, quiosque e partes da plataforma, ao longo de cinco anos e dentro de uma equipa. O quiosque é de 2020 e foi revisto em 2026.",
      },
      {
        term: "Como foi feito",
        detail:
          "Um ecrã em 4 idiomas, na vertical e na horizontal, com 7 ajudas de acessibilidade. Está ligado às ferramentas de gestão e de publicidade do operador.",
      },
      {
        term: "Estado actual",
        detail:
          "O quiosque original está no mercado, em máquinas de alguns operadores. A revisão mostrada aqui é uma exploração de design.",
      },
    ],
    pictureAlt:
      "A mesma compra em wireframe, do primeiro toque à entrega: no ecrã vertical de uma máquina de vending e no ecrã horizontal de um quiosque de restaurante.",
    disclosure:
      "Caso anonimizado: os produtos, os preços e os locais não são os da empresa. Os ecrãs são [[wireframe|wireframes]], porque cada operador aplica a sua marca.",
  },

  notes: [
    { id: "step-times", text: "Os segundos de cada gesto são hipóteses, não medições." },
    { id: "reach", text: "Limite de alcance da norma EN 301 549, ponto 8.3." },
    { id: "standards", text: "O ecrã foi desenhado segundo as normas, mas não foi certificado nem testado com pessoas com deficiência." },
  ],
  play: { play: "Reproduzir", pause: "Pausar" },
  hero: {
    caption: "A mesma compra em cinco momentos, numa máquina de vending e num quiosque de restaurante. Toque num produto para continuar a partir daí.",
    steps: [{ title: "Começar" }, { title: "Escolher" }, { title: "Ver" }, { title: "Pagar" }, { title: "Levantar" }],
  },
  contents: {
    label: "Partes do caso",
    overview: "Resumo",
    parts: [
      { id: "problem", label: "Problema" },
      { id: "prototype", label: "Comprar" },
      { id: "process", label: "Desenho" },
      { id: "platform", label: "Gestão" },
      { id: "outcome", label: "Resultado" },
    ],
    items: [
      { id: "problem", label: "Problema" },
      { id: "prototype", label: "Comprar" },
      { id: "process", label: "Alcance" },
      { id: "accessibility", label: "Acessibilidade" },
      { id: "brand", label: "Marca" },
      { id: "platform", label: "Operador" },
      { id: "anywhere", label: "Telemóvel" },
      { id: "outcome", label: "Resultado" },
    ],
  },
  problem: {
    head: { subject: "Problema.", detail: "Cada produto obrigava a um pagamento." },
    body: "Numa máquina de vending tradicional, quem quer água e batatas compra duas vezes: moedas, código, troco, e tudo de novo. Com um cesto, escolhe-se tudo e paga-se no fim.",
    drawing: {
      before: { title: "Sem cesto", detail: "Pagamentos: {n}" },
      after: { title: "Com cesto", detail: "Pagamentos: {n}" },
      key: { choose: "Escolher", pay: "Pagar", deliver: "Entregar" },
      saved: "menos {time}",
      one: "1 produto",
      many: "{n} produtos",
      note: "Estimativa.[^step-times] As contas estão por baixo.",
    },
  },
  estimate: ESTIMATES.kiosk.pt,
  demo: {
    head: { subject: "Comprar.", detail: "Protótipo de uma compra, com e sem falhas." },
    body: "À esquerda está o vidro com os produtos, à direita o ecrã e em baixo a gaveta. Toque num preço, pague e veja o produto sair. Depois escolha uma falha: junto da máquina não há ninguém para ajudar, por isso é o ecrã que explica o que fazer.",
    reader: "Leitor",
    hatch: "Gaveta",
    notes: { glass: "Os produtos, atrás do vidro", hatch: "Sai tudo junto", screen: "Escolher, ver e pagar", reader: "Um só pagamento" },
    scenes: [
      { title: "Sem falhas", detail: "Escolher, pagar uma vez, levantar tudo junto." },
      { title: "Falha a ligação", detail: "O pagamento ficou sem resposta. O ecrã pede para não pagar outra vez e guarda o cesto. Se o banco não confirmar, nada é cobrado." },
      { title: "Produto preso", detail: "O valor do produto que ficou preso volta logo ao saldo. O resto da compra continua a sair." },
      { title: "Falta a luz", detail: "Cada produto fica registado quando sai. Quando a luz volta, a entrega continua no mesmo ponto." },
    ],
  },
  process: {
    head: { subject: "Alcance.", detail: "O ecrã baixa para quem está sentado." },
    body: "Uma pessoa sentada chega a 1,22 m do chão.[^reach] Num ecrã vertical de 32 polegadas, os botões de cima ficam acima desse limite. Quando se baixa o ecrã, o anúncio passa para cima e os botões passam para baixo.",
    drawing: {
      alt: "Alçado à escala: uma pessoa em frente à máquina, o braço estendido até um botão e a altura desse botão ao chão. Uma linha marca o limite de alcance a 1,22 m.",
      person: "Pessoa",
      seated: "Sentada",
      standing: "De pé",
      screen: "Ecrã",
      normal: "Normal",
      lowered: "Ecrã baixo",
      reached: "Chega ao botão",
      missed: "Faltam {n} cm",
      targets: [
        { title: "Produto", detail: "Tocar na imagem mostra o detalhe e os alergénios." },
        { title: "Preço", detail: "Tocar no preço junta o produto ao cesto." },
        { title: "Pagar", detail: "O passo mais importante da compra fica sempre em baixo, ao alcance de quem está sentado." },
        { title: "Adaptar", detail: "Este botão baixa o ecrã, por isso tem de estar sempre ao alcance." },
      ],
    },
  },
  access: {
    head: { subject: "Acessibilidade.", detail: "Sete ajudas, no próprio ecrã." },
    body: "No telemóvel, cada pessoa já tem as suas definições. Num quiosque isso não é possível, por isso as ajudas vêm incluídas. O ecrã segue normas de acessibilidade.[^standards] Ligue uma ajuda e veja o que muda.",
    drawing: {
      aids: {
        low: { title: "Baixar ecrã", detail: "Os botões descem até à mão de quem está sentado." },
        large: { title: "Texto maior", detail: "As letras crescem. Os botões não mudam de sítio." },
        contrast: { title: "Alto contraste", detail: "Preto, branco e amarelo, sem meios-tons." },
        simple: { title: "Só o essencial", detail: "Sem anúncios nem imagens. Um produto por linha." },
        left: { title: "Mão esquerda", detail: "O ecrã espelha, e o braço deixa de o tapar." },
        calm: { title: "Sem pressa", detail: "De um minuto para cinco, antes de o ecrã perguntar." },
        voice: { title: "Voz", detail: "Diz cada botão em que se toca, e escreve-o." },
      },
      note: "As ajudas podem somar-se. No quiosque ligam-se em Adaptar, no canto do ecrã.",
    },
    normsTitle: "As normas e como o quiosque responde a cada uma",
    columns: { norm: "Norma", asks: "O que exige", does: "Como o quiosque responde" },
    norms: [
      {
        name: "WCAG 2.2, contraste (1.4.3 e 1.4.6)",
        href: "https://www.w3.org/TR/WCAG22/",
        asks: "4,5:1 no nível AA das [[wcag|WCAG]], 7:1 no AAA.",
        does: "Todo o texto passa 7:1, com ou sem alto contraste.",
      },
      {
        name: "WCAG 2.2, área de toque (2.5.8 e 2.5.5)",
        href: "https://www.w3.org/TR/WCAG22/",
        asks: "24 px no nível AA, 44 px no AAA.",
        does: "O botão mais pequeno tem 5,5 cm no vidro.",
      },
      {
        name: "WCAG 2.2, tempo (2.2.1)",
        href: "https://www.w3.org/TR/WCAG22/",
        asks: "Avisar antes do fim e dar pelo menos 20 segundos.",
        does: "Pergunta antes de recomeçar e dá 20 segundos para responder. Em Sem pressa, 60.",
      },
      {
        name: "EN 301 549, alcance (8.3)",
        href: "https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf",
        asks: "O que se usa fica entre 38 cm e 1,22 m do chão.",
        does: "Baixar ecrã põe todos os botões abaixo de 1,22 m.",
      },
      {
        name: "EN 301 549, tamanho do texto (5.1.4)",
        href: "https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf",
        asks: "Uma maiúscula ocupa pelo menos 0,7 graus do campo de visão.",
        does: "O texto mais pequeno cumpre até meio metro de distância.",
      },
      {
        name: "Acto Europeu da Acessibilidade (2019/882)",
        href: "https://eur-lex.europa.eu/eli/dir/2019/882/oj",
        asks: "Voz, auscultadores, mais tempo e teclas identificáveis ao tacto.",
        does: "A voz diz e escreve cada botão. Auscultadores e teclas em relevo dependem do equipamento.",
      },
      {
        name: "WCAG2ICT",
        href: "https://www.w3.org/TR/wcag2ict-22/",
        asks: "Aplicar as WCAG a ecrãs onde não se instala nada.",
        does: "As ajudas já vêm incluídas, desde o primeiro ecrã.",
      },
    ],
  },
  brand: {
    head: { subject: "Marca.", detail: "O que é igual em todas e o que cada operador decide." },
    body: "Cada máquina chega ao local com a marca de quem a explora. O projecto define o lugar de cada elemento e deixa as cores, os símbolos e as imagens ao operador.",
    drawing: {
      alt: "O wireframe da máquina e o do restaurante com quatro aspectos: só a estrutura, um hospital, um ginásio e um escritório. Os blocos ficam no mesmo sítio, mudam as cores e os cantos.",
      looks: [
        { title: "Estrutura", detail: "O que todas têm em comum." },
        { title: "Hospital", detail: "Verde calmo e cantos redondos." },
        { title: "Ginásio", detail: "Escuro, com uma cor forte e cantos rectos." },
        { title: "Escritório", detail: "Tons quentes e cantos suaves." },
      ],
    },
    fixed: {
      title: "Igual em todas",
      items: ["O lugar de cada botão", "O percurso, de começar a levantar", "O tamanho do texto e da área de toque", "O contraste mínimo de 7:1", "As sete ajudas"],
    },
    open: {
      title: "Decidido por cada operador",
      items: ["Cores, cantos e símbolo", "Desenho ou fotografia dos produtos", "Preços e promoções", "A ordem dos produtos no menu", "Os anúncios"],
    },
  },
  platform: {
    head: { subject: "Operador.", detail: "As três ferramentas usadas no escritório." },
    body: "Uma ferramenta controla o que o ecrã mostra, outra os preços e outra a publicidade. Faça uma alteração no escritório e veja o resultado na máquina.",
    drawing: {
      desk: "Escritório",
      machine: "Máquina",
      tone: "Fundo do anúncio",
      passes: "Contraste {ratio}:1. Publicado.",
      fails: "Contraste {ratio}:1. Não é publicado.",
      kept: " O mínimo é 7:1. A máquina fica com o anterior.",
      up: "Subir {product}",
      cheaper: "Baixar o preço: {product}",
      dearer: "Subir o preço: {product}",
      tabs: [
        { title: "Ecrã", task: "Ordem no menu", detail: "O que vende mais fica em primeiro lugar. A máquina actualiza sem ninguém lá ir." },
        { title: "Gestão", task: "Preços", detail: "O preço muda uma vez, no escritório, e aparece igual no botão e no total." },
        { title: "Publicidade", task: "Anúncio", detail: "O anúncio só aparece quando ninguém está a comprar. Se o contraste for baixo, não é publicado." },
      ],
    },
  },
  anywhere: {
    head: { subject: "Telemóvel.", detail: "Preparar o cesto antes de chegar à máquina." },
    body: "A aplicação original já encontra máquinas por perto e já paga. Esta versão junta-lhe um cesto que se prepara no caminho e passa para a máquina à chegada, com as ajudas de cada pessoa.",
    alt: "Um telemóvel ao lado de uma máquina. No telemóvel encontra-se a máquina e escolhem-se dois produtos. O cesto passa para o ecrã da máquina e os produtos caem na gaveta.",
    steps: [
      { title: "Encontrar", detail: "A máquina mais próxima, e o que tem neste momento." },
      { title: "Escolher", detail: "O mesmo menu, no ecrã de cada um." },
      { title: "Passar", detail: "Aproxima-se o telemóvel e o cesto aparece na máquina." },
      { title: "Levantar", detail: "Os produtos só saem com a pessoa em frente à máquina." },
    ],
    question: {
      title: "O último produto é vendido entretanto",
      detail: "O pagamento só avança depois de a máquina reservar o produto. Quem chega depois é avisado antes de pagar e mantém o resto do cesto.",
    },
  },
  outcome: {
    head: { subject: "Resultado.", detail: "O quiosque original está no mercado." },
    body: "Antes de chegar ao mercado, foi testado em feiras. Esta revisão mantém o cesto, o pagamento único e a ligação à gestão e à publicidade. Acrescenta os restaurantes, o formato horizontal e as ajudas de acessibilidade.",
    delivered: {
      title: "Do projecto original",
      items: [
        "A marca da plataforma",
        "Cesto com vários produtos e um só pagamento",
        "Moedas, voucher, cartão e telemóvel",
        "Quatro idiomas, em modo claro e escuro",
        "[[back-office|Back-office]] com preços, promoções e elementos que se arrastam",
      ],
    },
    added: {
      title: "Novo nesta revisão",
      items: [
        "O menu de restaurante e o formato horizontal",
        "Sete ajudas de acessibilidade, no próprio ecrã",
        "A verificação automática de cada anúncio, antes de publicar",
        "Uma interface nova, e um cesto que passa do telemóvel para a máquina",
      ],
    },
    limitsTitle: "O que não se sabe",
    limits: [
      "A plataforma é trabalho de uma equipa. A minha parte foi a marca, o quiosque e partes da plataforma, não tudo o que aqui se descreve.",
      "A interface foi desenhada segundo as normas, mas não foi certificada nem testada com pessoas com deficiência. É o próximo passo.",
      "As medidas partem de um ecrã de 32 polegadas à altura indicada. Outros equipamentos pedem novos cálculos.",
      "A lei europeia abrange terminais de pagamento e de self-service. A forma como se aplica a cada máquina de vending tem de ser avaliada caso a caso.",
    ],
  },
};
