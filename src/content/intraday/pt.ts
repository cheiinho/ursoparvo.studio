import { intradayEn } from "./en";
import type { IntradayContent, Solution } from "./types";

/**
 * Portuguese copy, including the reconstructed product's interface. Guides name
 * the controls exactly as they read on screen.
 */
const solutionsPt: Record<Solution["id"], Pick<Solution, "label" | "statement" | "line" | "look" | "explore">> = {
  allow: {
    label: "Decidir quem entra",
    statement: "Um interruptor por fila. Nada mais para configurar.",
    line: "O cliente escolhe que filas podem mudar de previsão. A detecção fica por conta do sistema.",
    look: "O interruptor está junto das definições que a fila já tinha.",
    explore: [
      "Ligue e desligue Activar reforecast. A etiqueta no topo acompanha: Reforecast activo ou Reforecast inactivo.",
      "Abra Definições actuais da fila. Está tudo como estava: o reforecast não acrescenta nenhuma definição de detecção.",
    ],
  },
  announce: {
    label: "Avisar sem interromper",
    statement: "O aviso aparece nas páginas onde a previsão é usada e fica guardado nas notificações.",
    line: "Se nada muda, o sistema não diz nada. Só fala quando a previsão está mesmo a ser refeita.",
    look: "O banner diz que fila e que período mudaram. O sino guarda o mesmo aviso, por ler.",
    explore: [
      "Leia o banner. Enquanto o reforecast decorre, diz qual é a fila e o período.",
      "Abra Notificações, em cima à direita. O mesmo aviso está lá, por ler. Fechar notificações devolve-o ao sino.",
      "Marque Aplicar filtro. A fila Encomendas, que não foi afectada, sai da previsão.",
    ],
  },
  replace: {
    label: "Mostrar o que fazer a seguir",
    statement: "No fim, a nova linha passa a ser a previsão e o aviso indica o que falta verificar.",
    line: "Um número novo não é uma decisão. Falta saber se há gente suficiente para ele.",
    look: "O estado passa a Previsão actualizada e o banner leva directamente ao alerta.",
    explore: [
      "A barra de estado diz agora Previsão actualizada, e o banner confirma que terminou.",
      "Seleccione Alertas de previsão no banner e abra o alerta.",
    ],
  },
  compare: {
    label: "Guardar o antes",
    statement: "A previsão original continua disponível, para comparar as duas linhas lado a lado.",
    line: "Sem um termo de comparação, um número novo diz pouco. O anterior mostra o tamanho da mudança.",
    look: "A linha tracejada é a previsão anterior. Desligue a comparação e perceba a falta que faz.",
    explore: [
      "Desligue e volte a ligar Mostrar previsão anterior. A linha tracejada é a que foi substituída.",
      "Abra os valores por baixo do gráfico para ler as duas linhas em tabela.",
    ],
  },
  locate: {
    label: "Ir directo à hora certa",
    statement: "Do alerta, um clique abre o período afectado na previsão. Outro abre-o nas escalas.",
    line: "Para decidir, o planeador precisa de duas coisas: a hora e quem está de turno.",
    look: "Os dois botões levam às 10:00 a 11:00, e o foco do teclado vai junto.",
    explore: [
      "Seleccione Mostrar este período na previsão, ou Mostrar este período nas escalas. O foco passa para o título 10:00 a 11:00.",
      "Volte por Alertas de previsão ou pela navegação à esquerda.",
    ],
  },
};

const en = intradayEn;
const story =
  "Como planeador de recursos, quero actualizar a minha previsão quando há mudanças inesperadas, para tomar decisões de staffing informadas.";

const constraintsPt = [
  "Só o próprio dia, no fuso horário da conta.",
  "Verificar ao longo do dia, pelo menos a cada 30 minutos. Uma verificação não é uma nova previsão.",
  "Só reprever quando os valores reais divergem da previsão, durante vários períodos, e não numa fila de baixo volume. O limiar, o número de períodos e o mínimo de volume ficaram por definir.",
  "Usar um método diferente da previsão normal. Manter a original como referência.",
  "Pôr a nova previsão em Previsão, nas escalas e em Insights, e enviá-la para os relatórios. Desencadear uma simulação de escalas. O resultado da simulação não está no material de design.",
  "Sem configuração da detecção pelo cliente no lançamento. Uma flag para clientes seleccionados. Self-service mais tarde.",
];

export const intradayPt: IntradayContent = {
  ...en,
  meta: {
    title: "Intraday Reforecasting",
    description:
      "Num contact centre, a previsão do dia pode ficar desactualizada antes do almoço. O desenho de uma previsão que se corrige sozinha, sem deixar o planeador às escuras.",
  },
  labels: {
    requirement: "Requisito",
    designDecision: "Decisão de design",
    context: "Contexto",
    inference: "Inferência",
    reconstruction: "Interface reconstruída",
    exploration: "Proposta",
    illustrative: "Ilustrativo",
  },
  caseUi: {
    domain: "Domínio",
    surfaces: "Superfícies",
    surfacesValue: "Previsão, Escalas da equipa, Insights, Definições",
    anonymity: "Anonimato",
    sessionsMore: "O que as conversas com clientes deixaram em aberto",
    notDocumented: "O que não está documentado",
    briefMore: "O brief, as regras e o que ficou por decidir",
  },
  experience: {
    ...en.experience,
    position: "Solução {n} de {total}",
    solutions: en.experience.solutions.map((solution) => ({ ...solution, ...solutionsPt[solution.id] })),
  },
  contents: {
    label: "Nesta página",
    items: [
      { id: "problem", label: "Problema" },
      { id: "rules", label: "Regras" },
      { id: "allow", label: "Escolher" },
      { id: "announce", label: "Avisar" },
      { id: "replace", label: "Agir" },
      { id: "compare", label: "Comparar" },
      { id: "locate", label: "Localizar" },
      { id: "outcome", label: "Resultado" },
    ],
  },
  problem: {
    kicker: "O problema",
    title: "Às onze da manhã, o plano já pode estar errado",
    lede: "Num contact centre, é a previsão que diz quantas pessoas devem estar a trabalhar a cada hora. Quando o dia foge ao previsto, é preciso corrigi-la. Mas uma previsão que muda sozinha também pode apanhar de surpresa quem planeou o dia com base nela.",
    situations: [
      { title: "Falta gente", detail: "São 9:00 e o primeiro turno está doente. E agora, o resto do dia?" },
      { title: "O pico chega ao almoço", detail: "Umas horas de aperto, e depois volta a acalmar." },
      { title: "Sobra gente", detail: "É a altura certa para uma formação, sem prejudicar o nível de serviço?" },
    ],
    story,
    storySource: "A necessidade, como está nos requisitos.",
  },
  rules: {
    kicker: "As regras",
    title: "Verificar muito, mudar pouco",
    lede: "O sistema está sempre a olhar para o dia, mas raramente mexe na previsão. O design tinha de deixar clara essa diferença.",
    facts: [
      { title: "Só o dia de hoje", detail: "No fuso horário da conta." },
      { title: "A cada 30 minutos", detail: "Verifica, pelo menos. Na maioria das vezes, nada muda." },
      { title: "Só quando o desvio persiste", detail: "Durante vários períodos, numa fila com volume suficiente." },
      { title: "A nova previsão assume", detail: "A original fica guardada para comparar." },
    ],
    morningTitle: "Uma manhã, minuto a minuto",
    morning: [
      { title: "09:30", detail: "Verificação. O dia corre como previsto." },
      { title: "10:30", detail: "Os números começam a fugir. Ainda é cedo para agir." },
      { title: "11:00", detail: "O desvio persiste. Há motivo para refazer a previsão.", marked: true },
      { title: "Reforecast em curso", detail: "O planeador recebe um aviso.", marked: true },
      { title: "Previsão actualizada", detail: "A nova linha conta a partir das 11:00.", marked: true },
    ],
  },
  cover: {
    kicker: "Caso de estudo · Product design",
    title: en.cover.title,
    subtitle: "A previsão mudou. Quem avisa o planeador?",
    lead: "Num contact centre, a previsão do dia podia ser substituída a meio do dia, sem ninguém carregar num botão. O desafio de design foi dar ao planeador três garantias: decidir onde isso acontece, saber quando acontece e perceber o que mudou.",
    disclosure:
      "A empresa não é identificada. Os ecrãs são reconstruções e os números são ilustrativos. O lançamento e a precisão não estão documentados.",
    heroCaption:
      "Entre as 10:00 e as 11:00, o dia afastou-se do plano. Às 11:00, uma nova previsão tomou o lugar da anterior. Dados ilustrativos.",
    resultLabel: "Resultado",
    result:
      "Um fluxo especificado e prototipado de ponta a ponta: da verificação silenciosa até à hora das escalas que precisa de uma decisão.",
    numbers: [
      { value: "30 min", label: "entre verificações, no máximo" },
      { value: "1", label: "interruptor por fila" },
      { value: "0", label: "definições de detecção" },
      { value: "3", label: "páginas onde o aviso aparece" },
    ],
    facts: [
      { term: "Sector", detail: "Software de contact centre · SaaS B2B" },
      { term: "Ano", detail: "2023, 2.º trimestre" },
      { term: "Papel", detail: "Product design", tags: true },
      { term: "Métodos", detail: "Fluxo, estados do sistema, protótipo de alta fidelidade" },
      { term: "Entrega", detail: "Fluxo especificado e prototipado: verificação, aviso e alertas de previsão" },
      { term: "Utilizadores", detail: "Planeadores de recursos" },
    ],
  },
  plan: {
    heading: "O plano",
    message: "A previsão é a base de dimensionamento para o resto do dia. Não é um registo do que aconteceu.",
    body: [
      "Um planeador de recursos dimensiona o dia a partir de uma previsão. O dia é o da conta, no fuso horário da conta. A linha é o plano de quanto trabalho vem aí, e de quantas pessoas esse trabalho precisa.",
      "Três sítios no produto levam esse plano: Previsão, Escalas da equipa e Insights. Os relatórios também o recebem. São esses os sítios onde uma mudança posterior apareceria.",
    ],
    caption: "Ilustrativo. Os totais por hora são a soma dos quartos de hora do conjunto de dados.",
    transition: "O plano só se aguenta enquanto o dia concordar com ele.",
  },
  brief: {
    heading: "O brief",
    message:
      "O próprio dia. Uma verificação ao longo do dia. Um reforecast só quando o desvio se qualifica. O cliente não configura a detecção. O design apresentado mostra depois, ainda assim, um interruptor por fila.",
    story,
    note: "Os requisitos apresentam isto como uma mitigação: nem todos os clientes o querem todos os dias. Também deixam uma pergunta por investigar, que esta página não dá por resolvida: automatizar por fila, ou deixar alguém decidir quando correr.",
    constraints: constraintsPt.slice(0, en.brief.constraints.length).map((text) => ({ summary: text, body: text })),
    transition: "Essas regras só funcionam se uma verificação puder acontecer sem nada mudar no ecrã.",
  },
  target: {
    label: "Alvo",
    body: "Um alvo, não um resultado. O brief pedia uma melhoria de 10% na precisão intradiária face à previsão original. Nada no material mostra que isso foi medido.",
  },
  system: {
    heading: "O que o sistema tinha de perceber",
    message:
      "O sistema verifica ao longo do dia, na ordem dos 30 minutos, se os valores reais recentes se afastaram da previsão. Um reforecast é um acontecimento separado. Não corre porque correu uma verificação. Corre quando as condições documentadas se cumprem. Várias dessas condições não têm número publicado.",
    back: "Anterior",
    next: "Seguinte",
    algorithm: "O designer não desenhou o algoritmo. Desenhou quais destes estados um planeador pode ver.",
    lowVolume: "As filas de baixo volume ficam de fora. O mínimo não foi definido.",
    transition: "A partir do momento em que uma verificação pode mudar o plano sem ninguém pedir, seguem-se três perguntas.",
    steps: [
      { id: 1, clock: "Verificação das 09:30", stateName: "Em observação", sentence: "Uma verificação. Nenhum reforecast." },
      {
        id: 2,
        clock: "Verificação das 10:30",
        stateName: "Desvio",
        sentence: "O desvio começou. Ainda não se manteve durante vários períodos. Continua sem reforecast.",
      },
      {
        id: 3,
        clock: "Verificação das 11:00",
        stateName: "Desvio qualificado",
        sentence:
          "Vários períodos estão agora acima da previsão. Os requisitos também exigem um limiar e volume suficiente, e excluem as filas de baixo volume. Esses números não foram definidos. Esta ilustração continua como se o desvio se qualificasse.",
      },
      {
        id: 4,
        clock: "Reforecast em curso",
        stateName: "Reforecast em curso",
        sentence:
          "Até a execução terminar, esta demonstração mantém a linha anterior. O momento exacto em que os números são trocados não foi documentado.",
      },
      {
        id: 5,
        clock: "Previsão actualizada",
        stateName: "Previsão actualizada",
        sentence:
          "A nova linha é a previsão a partir das 11:00. Está 20 contactos acima em cada quarto de hora, mais ou menos o volume extra do período afectado. É uma escolha de desenho. Não é o método de previsão.",
      },
    ],
    columns: { time: "Hora", forecast: "Previsão", actual: "Real" },
  },
  decisionOne: {
    heading: "Permitir a mudança sem configurar o modelo",
    message:
      "O design apresentado acrescenta \"Activar reforecast\" à fila, e nenhuma configuração de detecção. Os requisitos diziam que o cliente não teria configuração no lançamento. Esta página não diz que o interruptor foi lançado.",
    conflict:
      "Os requisitos previam lançar sem nenhuma configuração para o cliente. Uma flag activaria a funcionalidade para clientes seleccionados, e o self-service viria depois. Ainda assim, o design apresentado inclui um interruptor por fila.",
    control: "Activar reforecast",
    helper: "Se estiver activo, o sistema faz o reforecast desta fila.",
    existingNote: "Estas já existiam na fila. Não fazem parte da decisão.",
    existingValue: "Configuração existente",
    fields: ["Nível de serviço", "Paciência", "Shrinkage"],
    queueLabel: "Fila",
    disclosure: "Definições actuais da fila",
    transition: "Com o interruptor ligado, o planeador pode estar noutro sítio quando a previsão muda.",
  },
  decisionTwo: {
    heading: "Fazer a mudança chegar ao planeador",
    message:
      "O estado é um só. A explicação está em Previsão, Escalas da equipa e Insights, e no centro de notificações. Uma verificação periódica não acrescenta nada a esses sítios.",
    states: [
      { id: "watching", label: "Em observação", status: "Em observação. Sem anúncio." },
      { id: "inProgress", label: "Em curso", status: "Reforecast em curso." },
      { id: "updated", label: "Actualizada", status: "Previsão actualizada." },
    ],
    surfaces: [
      { id: "forecast", label: "Previsão" },
      { id: "teamSchedule", label: "Escalas da equipa" },
      { id: "insights", label: "Insights" },
    ],
    start: "Anomalia detectada. Reforecast em curso nas filas afectadas.",
    completed: "Reforecast concluído. Verifique os dados actualizados e resolva o que for preciso.",
    nothingToReport: "Nenhum reforecast a assinalar.",
    earlier: "Aviso anterior",
    applyFilter: "Aplicar filtro",
    affected: "Fila afectada: Suporte.",
    ordersNote: "Sem números. Não faz parte deste dia.",
    filterOff: "Filtro desligado. Encomendas volta a aparecer, ainda sem números.",
    preview: "Pré-visualizar",
    previewReason: "O que a pré-visualização mostrava não está documentado.",
    checkInsights: "Ver insights",
    notifications: "Notificações",
    panelHeading: "Notificações",
    close: "Fechar notificações",
    insightsBody:
      "Os Insights recebiam a previsão actualizada com os restantes números da conta. Os gráficos dessa página não estão especificados.",
    present: "No período das 10:00 às 11:00",
    absent: "Fora do período das 10:00 às 11:00",
    transition: "O banner diz que a previsão mudou. Não mostra qual era a linha anterior, nem que hora reforçar.",
  },
  decisionThree: {
    heading: "Tornar a mudança verificável",
    message:
      "Anterior contra actual, depois um problema, depois o mesmo período das 10:00 às 11:00 na previsão e nas escalas. O dimensionamento fica com o planeador. A simulação de escalas não é mostrada.",
    baseline: "A comparação existe porque a referência é guardada.",
    showPrevious: "Mostrar previsão anterior",
    previousHidden: "Previsão anterior escondida",
    delta: "A partir das 11:00, a previsão ilustrada tem mais 20 contactos por quarto de hora do que a anterior.",
    issue: "Suporte, 10:00 a 11:00. O volume de contactos está cerca de 30% acima da previsão ao longo de todo o período.",
    severity:
      "Ilustrativo. O protótipo mostrava também uma palavra de gravidade: Crítico, Maior, Menor. Como era escolhida não está documentado, por isso não é mostrada.",
    showForecast: "Mostrar este período na previsão",
    showSchedule: "Mostrar este período nas escalas",
    periodPrefix: "Período afectado",
    periodLabel: "Período afectado, 10:00 a 11:00",
    scheduleNote:
      "O período nas escalas. Quem já estava no turno é ilustrativo. O que a simulação de escalas mudou não está documentado.",
    chartRegion: "Gráfico da previsão",
    columns: { time: "Hora", previous: "Anterior", current: "Actual", actual: "Real" },
    transition: "Esse caminho foi desenhado num protótipo. O que aconteceu quando as pessoas o viram tem um registo mais fino.",
  },
  validation: {
    heading: "Validação",
    body: "O protótipo teve alta fidelidade desde cedo, para ser mostrado a empresas clientes antes da construção.",
    paragraphs: [
      "A equipa trabalhou directamente com empresas clientes para obter feedback depressa, segundo o designer. Uma nota posterior fala em três. O material não inclui as conversas, o número de sessões, citações nem uma lista do que mudou.",
      "Foi mostrado o fluxo desta página: um controlo na fila, um aviso, uma comparação, um alerta e um período. Ficou por saber se os planeadores conseguiam explicar porque começou um reforecast, se reparavam no banner, se este caminho era mais rápido do que procurar, o que aconteceu às escalas depois da simulação e se a precisão se aproximou do alvo.",
    ],
    transition: "O que se pode dizer do resultado é o próprio caminho.",
  },
  outcome: {
    kicker: "Resultado",
    title: "Do primeiro desvio à hora que precisa de gente",
    lede: "O planeador sabe que a previsão mudou, vê quanto mudou e chega à hora em que tem de decidir.",
    delivered: {
      title: "O que foi entregue",
      items: [
        "Um interruptor por fila, sem definições de detecção",
        "Um aviso no início e outro no fim, onde a previsão é usada",
        "A nova previsão ao lado da anterior",
        "O período afectado, na previsão e nas escalas",
      ],
    },
    unknowns: [
      "Se foi lançado, e quando.",
      "A precisão, face ao alvo do brief.",
      "O que a simulação de escalas mudou nos turnos.",
      "Que feedback dos clientes alterou o design.",
    ],
    transition: "O limite do trabalho é o período, não os turnos, e não o modelo.",
  },
  reflection: {
    heading: "Onde o design termina",
    body: "Na hora afectada. O algoritmo não foi desenhado aqui, e mexer nas pessoas continua a ser uma decisão do planeador.",
  },
  chart: {
    forecast: "Previsão",
    actual: "Real",
    previous: "Anterior",
    current: "Previsão actual",
    newForecast: "Nova previsão",
    contacts: "Contactos",
    empty: "Fora desta ilustração",
    planSummary: "Contactos previstos por hora para Suporte, a 6 de Junho de 2023. Não são mostrados valores reais.",
    compareSummary:
      "A partir das 11:00, a previsão actual é a linha de trabalho. Os valores reais só aparecem das 10:00 às 11:00.",
    scenarioSummary: "Contactos previstos, com valores reais apenas quando o volume está seleccionado.",
  },
  ui: {
    places: {
      forecast: "Previsão",
      issues: "Alertas de previsão",
      teamSchedule: "Escalas da equipa",
      insights: "Insights",
      configurations: "Definições",
    },
    queue: "Suporte",
    contrastQueue: "Encomendas",
    dateLabel: "Terça-feira, 6 de Junho de 2023",
    to: "a",
    locale: "pt-PT",
    today: "Hoje",
    week: "Semana",
    open: "Abertos",
    all: "Todos",
    signal: "Sinal",
    contactVolume: "Volume de contactos",
    volumeOffered: "Volume de contactos oferecido",
    account: "Conta",
    day: "Dia",
    viewForecast: "Ver previsão",
    reforecast: "Reforecast",
    reforecastOn: "Reforecast activo",
    reforecastOff: "Reforecast inactivo",
    queueOptions: [
      {
        title: "Staffing mínimo",
        control: "Escalar agentes quando não há volume de interacções",
        helper: "Se estiver activo, os agentes são escalados mesmo quando não há volume de interacções na fila.",
      },
      {
        title: "Interacções em simultâneo",
        control: "Permitir interacções simultâneas",
        helper:
          "Se estiver activo, é possível definir na página de propriedades do agente que ele trate várias interacções desta fila em simultâneo.",
      },
      {
        title: "Recolher métricas em tempo real do contact centre",
        control: "Activar a recolha de métricas em tempo real",
        helper:
          "Se estiver activo, as métricas em tempo real são recolhidas a cada 15 min. Em filas externas, esta opção deve estar desligada.",
      },
      {
        title: "Horário de funcionamento",
        control: "Activar horário de funcionamento",
        helper:
          "Se estiver activo, o volume de interacções oferecido é 0 fora do horário de funcionamento numa fila imediata. Numa fila diferida, não são colocadas necessidades de pessoal fora desse horário. Se estiver desligado, a fila está sempre disponível.",
      },
    ],
  },
  frame: {
    ...en.frame,
    explore: "Como explorar",
    region: "Produto reconstruído",
    product: "Workforce management",
    reconstruction: "Interface reconstruída",
    sentence:
      "Reconstrução. A interacção segue o protótipo. A interface não é uma captura de ecrã histórica, e os dados são ilustrativos.",
  },
};
