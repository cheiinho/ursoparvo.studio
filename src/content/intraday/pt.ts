import { ESTIMATES } from "@/content/estimates";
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
      { id: "whatifs", label: "Imprevistos", icon: "unknown" },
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
      { id: "whatifs", label: "Imprevistos" },
      { id: "outcome", label: "Resultado" },
    ],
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
      "A empresa não é nomeada. Os ecrãs são reconstruções com textos revistos e os números são ilustrativos. A funcionalidade foi lançada, mas a precisão não está documentada.",
    heroCaption:
      "Entre as 10:00 e as 11:00 o dia afastou-se do plano. Às 11:00, uma nova previsão tomou o lugar da anterior. Dados ilustrativos.",
    resultLabel: "Resultado",
    result:
      "A funcionalidade foi lançada. O design definiu o caminho, da verificação silenciosa do modelo até ao período afectado no horário da equipa.",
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
  whatifs: {
    kicker: "Imprevistos",
    title: "E se correr mal?",
    lede: "Quatro perguntas a que o material do projecto não responde. As respostas são propostas feitas para esta página e não foram testadas com planeadores.",
    riskLabel: "O que pode acontecer",
    answerLabel: "Resposta",
    items: [
      {
        title: "E se os dados em directo falharem?",
        risk: "Zero contactos parece um dia calmo. O sistema baixava a previsão e deixava a tarde sem gente.",
        answer: "Falta de dados não é falta de contactos. As verificações param, a previsão fica como estava e o aviso diz a que horas chegaram os últimos dados.",
      },
      {
        title: "E se o pico acabar logo a seguir?",
        risk: "A tarde fica dimensionada para um volume que já não existe.",
        answer: "As verificações continuam. Se o dia voltar ao normal e aí se mantiver, há nova reprevisão, e o aviso diz qual substitui. A previsão da manhã fica sempre como referência.",
        look: { label: "Ver a previsão anterior", target: "compare" },
      },
      {
        title: "E se o planeador já tiver mexido nos turnos?",
        risk: "A nova previsão chega depois da decisão, e ninguém sabe se ela ainda serve.",
        answer: "A reprevisão não altera os turnos. O aviso leva às horas mudadas desde a previsão anterior, e o planeador confirma ou corrige.",
        look: { label: "Ver o período no horário", target: "locate" },
      },
      {
        title: "E se o planeador não concordar?",
        risk: "Deixa de confiar nos números e desliga a fila inteira.",
        answer: "Volta à previsão anterior com uma só acção, para aquele dia. A fila continua activa e fica registado quem mudou e quando.",
      },
    ],
  },
  estimate: ESTIMATES.intraday.pt,
  outcome: {
    kicker: "Resultado",
    title: "Um caminho, da verificação ao período",
    lede: "A funcionalidade foi lançada. O planeador vê que a previsão foi substituída, percebe o que mudou e encontra a hora em que tem de agir.",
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
