import { ESTIMATES } from "@/content/estimates";
import { intradayEn } from "./en";
import type { IntradayContent, Solution } from "./types";

/**
 * Portuguese copy, including the reconstructed product's interface. Guides name
 * the controls exactly as they read on screen.
 */
const solutionsPt: Record<Solution["id"], Pick<Solution, "head" | "statement" | "line" | "look" | "explore">> = {
  allow: {
    head: { subject: "Permitir.", detail: "O reforecast liga-se ou desliga-se em cada fila." },
    statement: "Um único interruptor na fila. Não há configurações de detecção.",
    line: "O cliente decide que filas podem ter reforecast. Não decide como a detecção funciona.",
    look: "O interruptor fica por cima das configurações que a fila já tinha.",
    explore: [
      "Use o interruptor Activar reforecast. A etiqueta no topo alterna entre Reforecast activo e Reforecast inactivo.",
      "Abra Configurações existentes da fila. As configurações anteriores estão lá, inalteradas: o reforecast não acrescenta configurações de detecção.",
    ],
  },
  announce: {
    head: { subject: "Anunciar.", detail: "Onde aparece o aviso de uma nova previsão." },
    statement: "O aviso aparece nas páginas que mostram a previsão e no centro de notificações.",
    line: "As verificações não geram avisos. Só um reforecast gera.",
    look: "O banner indica a fila e o período afectados. O sino mostra o mesmo aviso, por ler.",
    explore: [
      "Leia o banner. Indica a fila e o período afectados enquanto o reforecast decorre.",
      "Abra Notificações, em cima à direita. O mesmo aviso está lá, por ler. Fechar notificações devolve-o ao sino.",
      "Marque Aplicar filtro. A fila Encomendas, que o reforecast não altera, sai da previsão.",
    ],
  },
  replace: {
    head: { subject: "Substituir.", detail: "O que acontece quando o reforecast termina." },
    statement: "Quando o reforecast termina, a nova linha passa a ser a previsão e o aviso diz o que verificar.",
    line: "Depois da actualização, o planeador ainda tem de decidir se há gente suficiente.",
    look: "O estado diz Previsão actualizada, e o banner leva ao problema.",
    explore: [
      "A faixa de estado diz agora Previsão actualizada, e o banner diz a partir de que hora.",
      "Seleccione Ver problemas de previsão no banner para abrir o problema para onde aponta.",
    ],
  },
  compare: {
    head: { subject: "Comparar.", detail: "A previsão anterior e a nova, no mesmo gráfico." },
    statement: "A previsão original fica guardada como baseline, para o planeador comparar as duas linhas.",
    line: "A linha anterior mostra o tamanho da mudança.",
    look: "A linha tracejada é a previsão anterior. Desligue a comparação para a esconder.",
    explore: [
      "Desligue e volte a ligar Mostrar previsão anterior. A linha tracejada é a previsão que esta substituiu.",
      "Abra os valores por baixo do gráfico para ler as duas linhas numa tabela.",
    ],
  },
  locate: {
    head: { subject: "Localizar.", detail: "Abrir o período afectado na previsão ou no horário." },
    statement: "A partir do problema, uma acção abre o período afectado na previsão, e outra abre-o no horário.",
    line: "Para agir, o planeador precisa da hora e das pessoas que já estão no turno.",
    look: "Os dois botões abrem o período das 10:00 às 11:00 e levam para lá o foco do teclado.",
    explore: [
      "Seleccione Mostrar este período na previsão, ou Mostrar este período no horário. O foco passa para o título 10:00 a 11:00.",
      "Use Problemas de previsão para voltar, ou a navegação à esquerda.",
    ],
  },
};

const en = intradayEn;
const constraintsPt = [
  "Só o próprio dia, no fuso horário da conta.",
  "Verificar ao longo do dia, pelo menos a cada 30 minutos. Uma verificação não é uma nova previsão.",
  "Só fazer um reforecast quando os valores reais divergem da previsão, durante vários períodos, e não numa fila de baixo volume. O limiar, o número de períodos e o mínimo de volume ficaram por definir.",
  "Usar um método diferente da previsão normal. Manter a original como baseline.",
  "Pôr a nova previsão em Previsão, no horário e em Indicadores, e enviá-la para os relatórios. Desencadear uma simulação de horários. O resultado da simulação não está no material de design.",
  "Sem configuração da detecção pelo cliente no lançamento. Uma [[feature-flag|flag]] para clientes seleccionados. Self-service mais tarde.",
];

export const intradayPt: IntradayContent = {
  ...en,
  meta: {
    title: "Intraday Reforecasting · Caso de estudo de product design · Urso-Parvo Studio",
    description:
      "Num contact centre, a previsão de contactos pode ser actualizada a meio do dia. Este caso explica como o planeador activa essa função, vê a mudança e a compara com a previsão anterior.",
  },
  labels: {
    requirement: "Requisito",
    context: "Contexto do projecto",
    inference: "Interpretação",
    reconstruction: "Interface reconstruída, textos revistos",
    exploration: "Exploração de design",
    illustrative: "Ilustrativo",
  },
  caseUi: {
    sessionsMore: "O que as sessões não resolveram",
    notDocumented: "O que não se sabe, e o que ficou de fora",
    briefMore: "O brief, as regras e o que o design não decidiu",
  },
  experience: {
    ...en.experience,
    solutions: en.experience.solutions.map((solution) => ({ ...solution, ...solutionsPt[solution.id] })),
  },
  contents: {
    label: "Partes do caso",
    overview: "Resumo",
    parts: [
      { id: "problem", label: "Problema" },
      { id: "allow", label: "Design" },
      { id: "whatifs", label: "Edge cases" },
      { id: "outcome", label: "Resultado" },
    ],
    items: [
      { id: "problem", label: "Problema" },
      { id: "rules", label: "Regras" },
      { id: "allow", label: "Permitir" },
      { id: "announce", label: "Anunciar" },
      { id: "replace", label: "Substituir" },
      { id: "compare", label: "Comparar" },
      { id: "locate", label: "Localizar" },
      { id: "whatifs", label: "Edge cases" },
      { id: "outcome", label: "Resultado" },
    ],
  },
  problem: {
    head: { subject: "Problema.", detail: "A previsão deixa de corresponder ao dia." },
    lede: "Um planeador usa a previsão para decidir quantas pessoas trabalham. Um [[reforecast|reforecast]] corrige os números a meio do dia, mas também muda o plano sem o planeador o ter pedido.",
    situations: [
      { title: "Falta gente", detail: "São 9:00 e o primeiro turno faltou por doença. Como fica o resto do dia?" },
      { title: "O pico é ao almoço", detail: "O volume sobe durante umas horas e depois cai." },
      { title: "Há gente a mais", detail: "Onde cabe uma formação sem baixar o nível de serviço?" },
    ],
    story:
      "Como planeador de recursos, quero actualizar a minha previsão com base em mudanças inesperadas, para tomar decisões de dimensionamento informadas.",
    storySource: "A necessidade, como está nos requisitos.",
  },
  rules: {
    head: { subject: "Regras.", detail: "Quando o sistema verifica e quando muda a previsão." },
    lede: "O design tinha de separar as duas coisas. Uma verificação não gera aviso. Uma mudança na previsão gera.",
    facts: [
      { title: "Só o próprio dia", detail: "No fuso horário da conta." },
      { title: "A cada 30 minutos", detail: "Uma verificação.[^checks] A maioria não muda nada." },
      { title: "Só se o desvio se mantém", detail: "Vários períodos, numa fila com volume suficiente." },
      { title: "A nova previsão substitui a anterior", detail: "A original fica guardada como [[baseline|baseline]]." },
    ],
    morningTitle: "Uma manhã, passo a passo",
    morning: [
      { title: "09:30", detail: "Verificação. Tudo dentro do previsto." },
      { title: "10:30", detail: "O desvio começou, mas ainda não se manteve." },
      { title: "11:00", detail: "O desvio mantém-se. O reforecast pode começar.", marked: true },
      { title: "Reforecast em curso", detail: "O planeador é avisado.", marked: true },
      { title: "Previsão actualizada", detail: "A nova linha vale das 11:00 em diante.", marked: true },
    ],
  },
  opening: {
    subject: "Intraday Reforecasting.",
    detail: "Actualizar a previsão de contactos a meio do dia.",
    summary: [
      {
        term: "O que é e para quem",
        detail:
          "Uma função para [[contact-centre|contact centres]] que substitui a previsão quando o dia se afasta do que estava previsto. É para quem planeia quantas pessoas trabalham em cada hora.",
      },
      {
        term: "O meu papel",
        detail:
          "[[product-design|Product design]], no segundo trimestre de 2023.",
      },
      {
        term: "Como foi feito",
        detail:
          "Um protótipo [[high-fidelity|high-fidelity]] com um interruptor por [[queue|fila]], avisos em três páginas e o período afectado marcado no horário da equipa.",
      },
      {
        term: "Estado actual",
        detail:
          "A funcionalidade foi lançada. A precisão da nova previsão não está documentada.",
      },
    ],
    pictureAlt:
      "Entre as 10:00 e as 11:00 o dia afastou-se do plano. Às 11:00, uma nova previsão tomou o lugar da anterior.",
    disclosure:
      "Caso anonimizado: os números não são os da empresa. Os ecrãs são reconstruções, com textos revistos.",
  },

  notes: [
    { id: "checks", text: "Intervalo máximo indicado nos requisitos. O limiar que activa um reforecast ficou por definir." },
    { id: "companies", text: "Uma nota posterior refere três empresas. As conversas não estão documentadas." },
  ],
  brief: {
    note: "Os requisitos tratam isto como mitigação: nem todos os clientes o querem todos os dias. Também dizem que faltava investigar uma escolha: automatizar por fila, ou deixar alguém decidir quando correr.",
    constraints: constraintsPt,
  },
  target: {
    label: "Alvo",
    body: "Um alvo, não um resultado. O brief pedia uma melhoria de 10% na precisão intradiária face à previsão original. Nada no material mostra que isso foi medido.",
  },
  system: {
    steps: [
      { id: 1, clock: "Verificação das 09:30", stateName: "Em observação", },
      {
        id: 2,
        clock: "Verificação das 10:30",
        stateName: "Desvio",
      },
      {
        id: 3,
        clock: "Verificação das 11:00",
        stateName: "Desvio qualificado",
      },
      {
        id: 4,
        clock: "Reforecast em curso",
        stateName: "Reforecast em curso",
      },
      {
        id: 5,
        clock: "Previsão actualizada",
        stateName: "Previsão actualizada",
      },
    ],
  },
  decisionOne: {
    message:
      "O design apresentado acrescenta «Activar reforecast» à fila, e nenhuma configuração de detecção. Os requisitos diziam que o cliente não teria configuração no lançamento. Esta página não diz que o interruptor foi lançado.",
    control: "Activar reforecast",
    helper: "Quando o dia se afasta do previsto, o sistema substitui a previsão desta fila.",
    existingNote: "Estas já existiam na fila. Não fazem parte da decisão.",
    existingValue: "Configuração existente",
    fields: ["Nível de serviço", "Paciência", "Indisponibilidade"],
    queueLabel: "Fila",
    disclosure: "Configurações existentes da fila",
  },
  decisionTwo: {
    surfaces: [
      { id: "forecast", label: "Previsão" },
      { id: "teamSchedule", label: "Horário da equipa" },
      { id: "insights", label: "Indicadores" },
    ],
    start: "A actualizar a previsão de Suporte. Entre as 10:00 e as 11:00, os contactos ficaram cerca de 30% acima do previsto.",
    completed: "Suporte tem uma nova previsão a partir das 11:00. Confirme se há gente suficiente.",
    nothingToReport: "Nenhum reforecast a assinalar.",
    earlier: "Aviso anterior",
    applyFilter: "Aplicar filtro",
    affected: "Fila afectada: Suporte.",
    ordersNote: "Sem números. Não faz parte deste dia.",
    filterOff: "Filtro desligado. Encomendas volta a aparecer, ainda sem números.",
    preview: "Pré-visualizar",
    previewReason: "O que a pré-visualização mostrava não está documentado.",
    checkInsights: "Ver indicadores",
    viewIssues: "Ver problemas de previsão",
    unread: "Notificações, 1 por ler",
    notifications: "Notificações",
    panelHeading: "Notificações",
    close: "Fechar notificações",
    insightsBody:
      "Os Indicadores recebiam a previsão actualizada com os restantes números da conta. Os gráficos dessa página não estão especificados.",
    present: "No período das 10:00 às 11:00",
    absent: "Fora do período das 10:00 às 11:00",
  },
  decisionThree: {
    showPrevious: "Mostrar previsão anterior",
    previousHidden: "Previsão anterior escondida",
    delta: "A partir das 11:00, a previsão ilustrada está 20 contactos acima da linha anterior em cada quarto de hora.",
    issue: "Suporte, das 10:00 às 11:00. Contactos cerca de 30% acima do previsto. Veja quem está no turno.",
    severity:
      "O protótipo mostrava também uma palavra de gravidade: Crítico, Maior, Menor. Como era escolhida não está documentado, por isso não é mostrada.",
    showForecast: "Mostrar este período na previsão",
    showSchedule: "Mostrar este período no horário",
    periodPrefix: "Período afectado",
    scheduleNote:
      "O período no horário. O que a simulação de horários mudou não está documentado.",
    chartRegion: "Previsão de Suporte",
    columns: { time: "Hora", previous: "Anterior", current: "Actual", actual: "Real" },
  },
  validation: {
    body: "O protótipo foi high-fidelity desde cedo, para mostrar a empresas clientes antes da construção.[^companies]",
    paragraphs: [
      "A equipa trabalhou directamente com empresas clientes para ter esse feedback cedo. Não há número de sessões, citações nem lista do que mudou.",
      "Às pessoas foi mostrado o fluxo desta página: um controlo na fila, um aviso, uma comparação, um problema e um período. Ficou por saber se os planeadores sabiam dizer porque tinha começado um reforecast e se reparavam no banner. Também ficou por saber se o caminho era mais rápido do que procurar, o que o horário fez depois da simulação e se a precisão se aproximou do alvo.",
    ],
  },
  whatifs: {
    head: { subject: "Edge cases.", detail: "Quatro situações que o projecto não resolveu." },
    lede: "O material do projecto deixa estes [[edge-case|edge cases]] em aberto. As respostas são propostas de design, por testar com planeadores.",
    riskLabel: "O que pode acontecer",
    answerLabel: "Resposta",
    items: [
      {
        title: "Os dados em directo falham",
        risk: "Zero contactos parece um dia calmo. O sistema baixava a previsão e deixava a tarde sem gente.",
        answer: "O sistema distingue falta de dados de falta de contactos. As verificações param, a previsão fica como estava e o aviso diz a que horas chegaram os últimos dados.",
      },
      {
        title: "O pico acaba logo a seguir",
        risk: "A tarde fica dimensionada para um volume que já não existe.",
        answer: "As verificações continuam. Se o dia voltar ao normal e aí se mantiver, há novo reforecast, e o aviso diz qual substitui. A previsão da manhã fica sempre como baseline.",
        look: { label: "Ver a previsão anterior", target: "compare" },
      },
      {
        title: "O planeador já mexeu nos turnos",
        risk: "A nova previsão chega depois da decisão, e ninguém sabe se ela ainda serve.",
        answer: "O reforecast não altera os turnos. O aviso leva às horas mudadas desde a previsão anterior, e o planeador confirma ou corrige.",
        look: { label: "Ver o período no horário", target: "locate" },
      },
      {
        title: "O planeador não concorda",
        risk: "Deixa de confiar nos números e desliga a fila inteira.",
        answer: "Volta à previsão anterior com uma só acção, para aquele dia. A fila continua activa e fica registado quem mudou e quando.",
      },
    ],
  },
  estimate: ESTIMATES.intraday.pt,
  outcome: {
    head: { subject: "Resultado.", detail: "A funcionalidade foi lançada." },
    lede: "O planeador vê que a previsão foi substituída, percebe o que mudou e encontra a hora em que tem de agir.",
    delivered: {
      title: "O que foi entregue",
      items: [
        "Um interruptor por fila, sem configurações de detecção",
        "Um aviso no início e no fim, onde a previsão está",
        "A nova previsão ao lado da anterior",
        "O período afectado, na previsão e no horário",
      ],
    },
    unknowns: [
      "Quando foi lançada, e o que mudou entre este design e a versão final.",
      "A precisão medida face ao alvo do brief.",
      "O que a simulação de horários mudou nos turnos.",
      "Que feedback dos clientes mudou o design.",
      "O algoritmo e a mudança dos turnos não fazem parte deste design. Os turnos continuam a ser decisão do planeador.",
    ],
  },
  chart: {
    forecast: "Previsão",
    actual: "Real",
    previous: "Anterior",
    newForecast: "Nova previsão",
    contacts: "Contactos",
    pending: "Ainda sem valor",
    empty: "Sem dados neste exemplo.",
    planSummary: "Contactos previstos por hora para Suporte, a 6 de Junho de 2023. Não são mostrados valores reais.",
    compareSummary:
      "Previsão anterior, nova previsão e contactos reais até às 11:00, por quarto de hora.",
    scenarioSummary: "Previsão e contactos reais até às 11:00, por quarto de hora.",
  },
  ui: {
    places: {
      forecast: "Previsão",
      issues: "Problemas de previsão",
      teamSchedule: "Horário da equipa",
      insights: "Indicadores",
      configurations: "Configurações",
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
        title: "Dotação mínima",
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
        title: "Recolher métricas em directo do contact centre",
        control: "Activar a recolha de métricas em directo",
        helper:
          "Se estiver activo, as métricas em directo são recolhidas a cada 15 min. Em filas externas, esta opção deve estar desligada.",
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
    product: "Gestão de força de trabalho",
  },
};
