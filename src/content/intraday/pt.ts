import { intradayEn } from "./en";
import type { IntradayContent, Solution } from "./types";

/**
 * Portuguese copy, including the reconstructed product's interface. Guides name
 * the controls exactly as they read on screen.
 */
const solutionsPt: Record<Solution["id"], Pick<Solution, "label" | "statement" | "line" | "look" | "explore">> = {
  allow: {
    label: "Permitir, um interruptor por fila",
    statement: "Um único interruptor na fila, e nenhuma configuração de detecção.",
    line: "O cliente decide que filas podem ser reprevistas, não como a detecção funciona.",
    look: "O interruptor fica por cima das configurações que a fila já tinha.",
    explore: [
      "Use o interruptor Activar reprevisão. A etiqueta no topo alterna entre Reprevisão activa e Reprevisão inactiva.",
      "Abra Configurações existentes da fila. As configurações anteriores estão lá, inalteradas: a reprevisão não acrescenta configurações de detecção.",
    ],
  },
  announce: {
    label: "Anunciar onde o planeador está",
    statement: "A reprevisão anuncia-se nas páginas que mostram a previsão e no centro de notificações.",
    line: "As verificações não dizem nada. Só uma reprevisão avisa.",
    look: "O banner nomeia a fila e o período afectados. O sino tem o mesmo aviso, por ler.",
    explore: [
      "Leia o banner. Nomeia a fila e o período afectados enquanto a reprevisão decorre.",
      "Abra Notificações, em cima à direita. O mesmo aviso está lá, por ler. Fechar notificações devolve-o ao sino.",
      "Marque Aplicar filtro. A fila Encomendas, que a reprevisão não toca, sai da previsão.",
    ],
  },
  replace: {
    label: "Substituir a linha, e nomear o problema",
    statement: "Quando a reprevisão termina, a nova linha é a previsão, e o aviso aponta o que verificar.",
    line: "Terminar não é o fim da tarefa: falta decidir se há gente que chegue para os novos números.",
    look: "O estado diz Previsão actualizada, e o banner leva ao problema.",
    explore: [
      "A faixa de estado diz agora Previsão actualizada, e o banner diz a partir de que hora.",
      "Seleccione Ver problemas de previsão no banner para abrir o problema para onde aponta.",
    ],
  },
  compare: {
    label: "Manter a linha anterior",
    statement: "A previsão original fica como referência, para o planeador pôr as duas linhas lado a lado.",
    line: "Um número novo, sozinho, não explica nada. Ver o que substituiu mostra o tamanho da mudança.",
    look: "A linha tracejada é a previsão que esta substituiu. Desligue a comparação para a perder.",
    explore: [
      "Desligue e volte a ligar Mostrar previsão anterior. A linha tracejada é a previsão que esta substituiu.",
      "Abra os valores por baixo do gráfico para ler as duas linhas numa tabela.",
    ],
  },
  locate: {
    label: "Abrir o período exacto",
    statement: "A partir do problema, uma acção abre o período afectado na previsão, e outra abre-o no horário.",
    line: "Para agir, o planeador precisa da hora e das pessoas que já estão no turno.",
    look: "Qualquer dos botões leva-o, e ao foco do teclado, directamente às 10:00 a 11:00.",
    explore: [
      "Seleccione Mostrar este período na previsão, ou Mostrar este período no horário. O foco passa para o título 10:00 a 11:00.",
      "Use Problemas de previsão para voltar, ou a navegação à esquerda.",
    ],
  },
};

const en = intradayEn;
const story =
  "Como planeador de recursos, quero actualizar a minha previsão com base em mudanças inesperadas, para tomar decisões de dimensionamento informadas.";

const constraintsPt = [
  "Só o próprio dia, no fuso horário da conta.",
  "Verificar ao longo do dia, pelo menos a cada 30 minutos. Uma verificação não é uma nova previsão.",
  "Só reprever quando os valores reais divergem da previsão, durante vários períodos, e não numa fila de baixo volume. O limiar, o número de períodos e o mínimo de volume ficaram por definir.",
  "Usar um método diferente da previsão normal. Manter a original como referência.",
  "Pôr a nova previsão em Previsão, no horário e em Indicadores, e enviá-la para os relatórios. Desencadear uma simulação de horários. O resultado da simulação não está no material de design.",
  "Sem configuração da detecção pelo cliente no lançamento. Uma flag para clientes seleccionados. Self-service mais tarde.",
];

export const intradayPt: IntradayContent = {
  ...en,
  meta: {
    title: "Intraday Reforecasting · Caso de estudo de product design · Urso-Parvo Studio",
    description:
      "Caso de estudo de product design: uma previsão que pode mudar sem o planeador pedir, e o desenho que torna essa mudança permitida, visível e verificável.",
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
    domain: "Domínio",
    surfaces: "Superfícies",
    sessionsMore: "O que as sessões não resolveram",
    notDocumented: "O que não se sabe",
    briefMore: "O brief, as regras e o que o design não decidiu",
  },
  experience: {
    ...en.experience,
    position: "Decisão {n} de {total}",
    solutions: en.experience.solutions.map((solution) => ({ ...solution, ...solutionsPt[solution.id] })),
  },
  contents: {
    label: "Partes do caso",
    overview: "Resumo",
    parts: [
      { id: "problem", label: "Problema", icon: "alert" },
      { id: "allow", label: "Design", icon: "component" },
      { id: "sheet", label: "Exploração", icon: "lines" },
      { id: "outcome", label: "Resultado", icon: "flag" },
    ],
    items: [
      { id: "problem", label: "Problema" },
      { id: "rules", label: "Regras" },
      { id: "allow", label: "Permitir" },
      { id: "announce", label: "Anunciar" },
      { id: "replace", label: "Substituir" },
      { id: "compare", label: "Comparar" },
      { id: "locate", label: "Localizar" },
      { id: "sheet", label: "Exploração" },
      { id: "outcome", label: "Resultado" },
    ],
  },
  sheet: {
    kicker: "Uma alternativa",
    title: "O dia numa só folha",
    lede: "E se as cinco decisões coubessem num só desenho? Os contactos, o plano e as pessoas partilham a mesma linha do tempo.",
    line: "Esta folha não existia no protótipo. É uma exploração feita para esta página, com os mesmos dados ilustrativos.",
    explore: [
      "Seleccione Ver a manhã passar, ou arraste a hora. Às 11:00, a tarde é redesenhada.",
      "Escolha uma hora por baixo do desenho para ler os números e ver quem está no turno.",
      "Desligue Activar reprevisão. O dia sai do plano na mesma, mas a previsão não muda.",
    ],
    caption: "Os pontos acima da linha são contactos a mais. A faixa liga essa hora às pessoas que estão no turno.",
    states: {
      steady: { title: "O dia segue o plano.", detail: "Última verificação às {check}. Nada a fazer." },
      leaving: {
        title: "O dia está a sair do plano.",
        detail: "Última verificação às {check}. O desvio ainda não durou o suficiente para mudar a previsão.",
      },
      held: {
        title: "O dia saiu do plano.",
        detail: "A reprevisão está desligada nesta fila. A previsão da manhã mantém-se.",
      },
      updating: { title: "A refazer a tarde.", detail: "O desvio manteve-se entre as 10:00 e as 11:00." },
      updated: {
        title: "A tarde tem uma nova previsão.",
        detail:
          "A partir das 11:00, mais 20 contactos em cada quarto de hora. Confirme se há gente suficiente.",
      },
    },
    play: "Ver a manhã passar",
    pause: "Parar",
    now: "Agora são",
    checks: "Cada marca é uma verificação.",
    hourLabel: "Hora a ler",
    team: "Equipa e turnos",
    keyLabel: "Legenda",
    dot: "Cerca de 4 contactos",
    over: "Acima do plano",
    plan: "Plano da manhã",
    onShift: "No turno",
    unfinished: "Hora por terminar",
    ofTeam: "de {n} pessoas",
    before: "antes {n}",
  },
  problem: {
    kicker: "O problema",
    title: "O plano da manhã não chega à tarde",
    lede: "Um planeador decide quantas pessoas trabalham a partir de uma previsão. Quando o dia muda, a previsão deixa de servir. Reprever corrige os números, mas também reescreve o plano sem ninguém pedir.",
    situations: [
      { title: "Falta gente", detail: "São 9:00 e o primeiro turno faltou por doença. Como fica o resto do dia?" },
      { title: "O pico é ao almoço", detail: "O volume sobe durante umas horas e depois cai." },
      { title: "Há gente a mais", detail: "Onde cabe uma formação sem baixar o nível de serviço?" },
    ],
    story,
    storySource: "A necessidade, como está nos requisitos.",
  },
  rules: {
    kicker: "As regras",
    title: "Verificar não é reprever",
    lede: "O sistema verifica muitas vezes e muda poucas. O design tinha de separar as duas coisas.",
    facts: [
      { title: "Só o próprio dia", detail: "No fuso horário da conta." },
      { title: "A cada 30 minutos", detail: "Uma verificação. A maioria não muda nada." },
      { title: "Só se o desvio se mantém", detail: "Vários períodos, numa fila com volume suficiente." },
      { title: "A nova é a previsão", detail: "A original fica guardada como referência." },
    ],
    morningTitle: "Uma manhã, passo a passo",
    morning: [
      { title: "09:30", detail: "Verificação. Tudo dentro do previsto." },
      { title: "10:30", detail: "O desvio começou, mas ainda não se manteve." },
      { title: "11:00", detail: "O desvio mantém-se. Pode reprever.", marked: true },
      { title: "Reprevisão em curso", detail: "O planeador é avisado.", marked: true },
      { title: "Previsão actualizada", detail: "A nova linha vale das 11:00 em diante.", marked: true },
    ],
  },
  cover: {
    kicker: "Caso de estudo · Product design",
    title: en.cover.title,
    subtitle: "Quando a previsão muda sem ninguém pedir.",
    lead: "Num contact centre, a previsão do dia podia ser substituída sozinha. O trabalho foi tornar essa mudança permitida, visível e verificável, sem transformar as regras do modelo em configurações.",
    disclosure:
      "A empresa não é nomeada. Os ecrãs das decisões são reconstruções com textos revistos, a folha do dia é uma exploração e os números são ilustrativos. Lançamento e precisão não estão documentados.",
    heroCaption:
      "Entre as 10:00 e as 11:00 o dia afastou-se do plano. Às 11:00, uma nova previsão tomou o lugar da anterior. Dados ilustrativos.",
    resultLabel: "Resultado",
    result:
      "Um caminho especificado e prototipado, da verificação silenciosa do modelo até ao período afectado no horário da equipa.",
    numbers: [
      { value: "30 min", label: "no máximo, entre verificações" },
      { value: "1", label: "interruptor por fila" },
      { value: "0", label: "configurações de detecção" },
      { value: "3", label: "páginas que mostram o aviso" },
    ],
    facts: [
      { term: "Sector", detail: "Software de contact centre · SaaS B2B" },
      { term: "Ano", detail: "2023, 2.º trimestre" },
      { term: "Papel", detail: "Product design", tags: true },
      { term: "Métodos", detail: "Fluxo, estados do sistema, protótipo de alta fidelidade" },
      { term: "Entrega", detail: "Caminho especificado e prototipado: verificação, aviso e problemas de previsão" },
      { term: "Utilizadores", detail: "Planeadores de recursos" },
    ],
  },
  brief: {
    heading: "O brief",
    story,
    note: "Os requisitos tratam isto como mitigação. Nem todos os clientes o querem todos os dias. Também dizem que faltava investigar uma escolha que a página não finge resolvida: automatizar por fila, ou deixar alguém decidir quando correr.",
    constraints: constraintsPt.slice(0, en.brief.constraints.length).map((text) => ({ summary: text, body: text })),
  },
  target: {
    label: "Alvo",
    body: "Um alvo, não um resultado. O brief pedia uma melhoria de 10% na precisão intradiária face à previsão original. Nada no material mostra que isso foi medido.",
  },
  system: {
    back: "Anterior",
    next: "Seguinte",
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
        clock: "Reprevisão em curso",
        stateName: "Reprevisão em curso",
      },
      {
        id: 5,
        clock: "Previsão actualizada",
        stateName: "Previsão actualizada",
      },
    ],
    columns: { time: "Hora", forecast: "Previsão", actual: "Real" },
  },
  decisionOne: {
    message:
      "O design apresentado acrescenta \"Activar reprevisão\" à fila, e nenhuma configuração de detecção. Os requisitos diziam que o cliente não teria configuração no lançamento. Esta página não diz que o interruptor foi lançado.",
    conflict:
      "Os requisitos diziam que o cliente não teria configuração no lançamento. Uma flag ligaria a funcionalidade para clientes seleccionados. O self-service viria depois. O design apresentado mostra, ainda assim, um interruptor por fila.",
    control: "Activar reprevisão",
    helper: "Quando o dia se afasta do previsto, o sistema substitui a previsão desta fila.",
    existingNote: "Estas já existiam na fila. Não fazem parte da decisão.",
    existingValue: "Configuração existente",
    fields: ["Nível de serviço", "Paciência", "Indisponibilidade"],
    queueLabel: "Fila",
    disclosure: "Configurações existentes da fila",
  },
  decisionTwo: {
    states: [
      { id: "watching", label: "Em observação", status: "Em observação. Sem anúncio." },
      { id: "inProgress", label: "Em curso", status: "Reprevisão em curso." },
      { id: "updated", label: "Actualizada", status: "Previsão actualizada." },
    ],
    surfaces: [
      { id: "forecast", label: "Previsão" },
      { id: "teamSchedule", label: "Horário da equipa" },
      { id: "insights", label: "Indicadores" },
    ],
    start: "A actualizar a previsão de Suporte. Entre as 10:00 e as 11:00, os contactos ficaram cerca de 30% acima do previsto.",
    completed: "Suporte tem uma nova previsão a partir das 11:00. Confirme se há gente suficiente.",
    nothingToReport: "Nenhuma reprevisão a assinalar.",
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
      "Ilustrativo. O protótipo mostrava também uma palavra de gravidade: Crítico, Maior, Menor. Como era escolhida não está documentado, por isso não é mostrada.",
    showForecast: "Mostrar este período na previsão",
    showSchedule: "Mostrar este período no horário",
    periodPrefix: "Período afectado",
    periodLabel: "Período afectado, 10:00 a 11:00",
    scheduleNote:
      "O período no horário. Quem já estava no turno é ilustrativo. O que a simulação de horários mudou não está documentado.",
    chartRegion: "Previsão de Suporte",
    columns: { time: "Hora", previous: "Anterior", current: "Actual", actual: "Real" },
  },
  validation: {
    heading: "Validação",
    body: "O protótipo foi de alta fidelidade desde cedo, para mostrar a empresas clientes antes da construção.",
    paragraphs: [
      "O designer disse que a equipa trabalhou directamente com empresas clientes para obter esse feedback depressa. Uma nota posterior fala em três. As conversas não estão no material. Nem número de sessões, nem citações, nem lista do que mudou.",
      "O que foi mostrado às pessoas foi o fluxo desta página: um controlo na fila, um anúncio, uma comparação, um problema, um período. O que não ficou estabelecido: se os planeadores sabiam dizer porque começou uma execução, se o banner era notado, se o caminho era mais rápido do que procurar, o que o horário fez depois da simulação, e se a precisão se aproximou do alvo.",
    ],
  },
  outcome: {
    kicker: "Resultado",
    title: "Um caminho, da verificação ao período",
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
      "Se e quando foi lançado.",
      "A precisão medida face ao alvo do brief.",
      "O que a simulação de horários mudou nos turnos.",
      "Que feedback dos clientes mudou o design.",
    ],
  },
  reflection: {
    heading: "Onde o trabalho pára",
    body: "No período, não nos turnos nem no modelo. O algoritmo não foi desenhado aqui, e mudar pessoas continua a ser decisão do planeador.",
  },
  chart: {
    forecast: "Previsão",
    actual: "Real",
    previous: "Anterior",
    current: "Previsão actual",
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
    reforecast: "Reprevisão",
    reforecastOn: "Reprevisão activa",
    reforecastOff: "Reprevisão inactiva",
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
    reconstruction: "Interface reconstruída, textos revistos",
    sentence:
      "Reconstrução. A interacção segue o protótipo, com textos revistos. A interface não é uma captura de ecrã histórica, e os dados são ilustrativos.",
  },
};
