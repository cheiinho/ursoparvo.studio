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
    line: "Limiares, número de períodos e mínimos de volume ficam dentro do sistema. O cliente decide que filas podem ser reprevistas, não como a detecção funciona.",
    look: "O interruptor fica por baixo das configurações que a fila já tinha.",
    explore: [
      "Use o interruptor Activar reprevisão. A etiqueta no topo alterna entre Reprevisão activa e Reprevisão inactiva.",
      "Abra Configurações existentes da fila. As configurações anteriores estão lá, inalteradas: a reprevisão não acrescenta configurações de detecção.",
    ],
  },
  announce: {
    label: "Anunciar onde o planeador está",
    statement: "A execução anuncia-se nas páginas onde a previsão vive, e no centro de notificações.",
    line: "Um planeador a ler o horário veria os números mudar sem explicação. As verificações silenciosas não dizem nada; só uma execução real fala.",
    look: "O banner nomeia a fila e o período afectados. O sino tem o mesmo aviso, por ler.",
    explore: [
      "Leia o banner. Nomeia a fila e o período afectados enquanto a execução decorre.",
      "Abra Notificações, em cima à direita. O mesmo aviso está lá, por ler. Fechar notificações devolve-o ao sino.",
      "Marque Aplicar filtro. A fila Encomendas, que a execução não toca, sai da previsão.",
    ],
  },
  replace: {
    label: "Substituir a linha, e nomear o problema",
    statement: "Quando a execução termina, a nova linha é a previsão, e o aviso aponta o que verificar.",
    line: "Terminar não é o fim da tarefa. O planeador ainda tem de decidir se o dia está dimensionado para os novos números.",
    look: "O estado diz Previsão actualizada, e o banner leva ao problema.",
    explore: [
      "A faixa de estado diz agora Previsão actualizada, e o banner diz que a execução terminou.",
      "Seleccione Problemas de previsão no banner para abrir o problema para onde aponta.",
    ],
  },
  compare: {
    label: "Manter a linha anterior",
    statement: "A previsão original fica como referência, para o planeador pôr as duas linhas lado a lado.",
    line: "Um número substituído, sozinho, não explica nada. Ver o que substituiu é como o planeador avalia o tamanho da mudança.",
    look: "A linha tracejada é a previsão que esta substituiu. Desligue a comparação para a perder.",
    explore: [
      "Desligue e volte a ligar Mostrar previsão anterior. A linha tracejada é a previsão que esta substituiu.",
      "Abra os valores por baixo do gráfico para ler as duas linhas numa tabela.",
    ],
  },
  locate: {
    label: "Abrir o período exacto",
    statement: "A partir do problema, uma acção abre o período afectado na previsão, e outra abre-o no horário.",
    line: "Saber que a previsão mudou não chega para agir. O planeador precisa da hora, e das pessoas que já estão no turno.",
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
  "Pôr a nova previsão em Previsão, no horário e em Indicadores, e enviá-la para os relatórios. Desencadear uma simulação de escalas. O resultado da simulação não está no material de design.",
  "Sem configuração da detecção pelo cliente no lançamento. Uma flag para clientes seleccionados. Self-service mais tarde.",
];

export const intradayPt: IntradayContent = {
  ...en,
  meta: {
    title: "Intraday Reforecasting",
    description:
      "Caso de estudo de product design: uma previsão que pode mudar sem o planeador pedir, e o desenho que torna essa mudança permitida, visível e verificável.",
  },
  labels: {
    requirement: "Requisito",
    designDecision: "Decisão de design",
    context: "Contexto",
    inference: "Inferência",
    reconstruction: "Interface reconstruída",
    exploration: "Exploração",
    illustrative: "Ilustrativo",
  },
  caseUi: {
    domain: "Domínio",
    surfaces: "Superfícies",
    surfacesValue: "Previsão, Horário da equipa, Indicadores, Configurações",
    anonymity: "Anonimato",
    sessionsMore: "O que as sessões não resolveram",
    notDocumented: "Não documentado",
    briefMore: "O brief, as regras e o que o design não decidiu",
  },
  experience: {
    ...en.experience,
    label: "As soluções",
    heading: "Cinco soluções",
    lede: "A previsão pode ser substituída enquanto o planeador olha para outro lado. Cinco peças de design tornam isso seguro.",
    solutions: en.experience.solutions.map((solution) => ({ ...solution, ...solutionsPt[solution.id] })),
  },
  problem: {
    heading: "O problema",
    lede: "Uma previsão escrita de manhã deixa de descrever o dia à hora de almoço. A reprevisão corrige os números. Também quer dizer que o plano pode ser reescrito sem ninguém pedir.",
    story,
    facts: [
      { term: "Só o próprio dia", detail: "O dia da conta, no fuso horário da conta." },
      { term: "Uma verificação a cada 30 minutos", detail: "Uma verificação não é uma nova previsão. A maioria não muda nada." },
      {
        term: "Só corre com um desvio que se mantém",
        detail: "Os valores reais têm de se afastar da previsão durante vários períodos, numa fila com volume suficiente.",
      },
      {
        term: "A nova previsão é a previsão",
        detail: "Vai para Previsão, Horário da equipa, Indicadores e relatórios. A original fica como referência.",
      },
    ],
    undefinedNote:
      "O limiar, o número de períodos e o mínimo de volume ficaram por definir. O design teve de funcionar sem os conhecer.",
  },
  cover: {
    kicker: "Product design, 2.º trimestre de 2023",
    thesis:
      "A previsão podia mudar sem o planeador pedir. O trabalho foi tornar essa mudança permitida, visível e verificável, sem transformar as regras do modelo em configurações.",
    title: en.cover.title,
    domain: "Gestão de força de trabalho para contact centres.",
    anonymity: "A empresa não é nomeada. Os ecrãs do produto nesta página são reconstruções. Os números são ilustrativos.",
    transition: "Essa mudança só importa se a previsão for aquilo a partir do qual o dia é dimensionado.",
    summary: [
      {
        term: "Problema",
        detail: "A previsão do dia podia ser substituída sem o planeador pedir. Tinha de ser permitida, visível e verificável.",
      },
      {
        term: "O que foi feito",
        detail: "Product design: o fluxo, os estados do sistema que o planeador vê, e um protótipo de alta fidelidade mostrado a empresas clientes antes da construção.",
      },
      {
        term: "Resultado",
        detail: "Um caminho especificado e prototipado, da verificação silenciosa do modelo até ao período afectado no horário. Lançamento e precisão não estão documentados.",
      },
    ],
  },
  plan: {
    heading: "O plano",
    message: "A previsão é a base de dimensionamento para o resto do dia. Não é um registo do que aconteceu.",
    body: [
      "Um planeador de recursos dimensiona o dia a partir de uma previsão. O dia é o da conta, no fuso horário da conta. A linha é o plano de quanto trabalho vem aí, e de quantas pessoas esse trabalho precisa.",
      "Três sítios no produto levam esse plano: Previsão, Horário da equipa e Indicadores. Os relatórios também o recebem. São esses os sítios onde uma mudança posterior apareceria.",
    ],
    caption: "Ilustrativo. Os totais por hora são a soma dos quartos de hora do conjunto de dados.",
    transition: "O plano só se aguenta enquanto o dia concordar com ele.",
  },
  brief: {
    heading: "O brief",
    message:
      "O próprio dia. Uma verificação ao longo do dia. Uma reprevisão só quando o desvio se qualifica. O cliente não configura a detecção. O design apresentado mostra depois, ainda assim, um interruptor por fila.",
    story,
    note: "Os requisitos tratam isto como mitigação. Nem todos os clientes o querem todos os dias. Também dizem que faltava investigar uma escolha que a página não finge resolvida: automatizar por fila, ou deixar alguém decidir quando correr.",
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
      "O sistema verifica ao longo do dia, na ordem dos 30 minutos, se os valores reais recentes se afastaram da previsão. Uma reprevisão é um acontecimento separado. Não corre porque correu uma verificação. Corre quando as condições documentadas se cumprem. Várias dessas condições não têm número publicado.",
    back: "Anterior",
    next: "Seguinte",
    algorithm: "O designer não desenhou o algoritmo. Desenhou quais destes estados um planeador pode ver.",
    lowVolume: "As filas de baixo volume ficam de fora. O mínimo não foi definido.",
    transition: "A partir do momento em que uma verificação pode mudar o plano sem ninguém pedir, seguem-se três perguntas.",
    steps: [
      { id: 1, clock: "Verificação das 09:30", stateName: "Em observação", sentence: "Uma verificação. Nenhuma reprevisão." },
      {
        id: 2,
        clock: "Verificação das 10:30",
        stateName: "Desvio",
        sentence: "O desvio começou. Ainda não se manteve durante vários períodos. Continua sem reprevisão.",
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
        clock: "Reprevisão em curso",
        stateName: "Reprevisão em curso",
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
      "O design apresentado acrescenta \"Activar reprevisão\" à fila, e nenhuma configuração de detecção. Os requisitos diziam que o cliente não teria configuração no lançamento. Esta página não diz que o interruptor foi lançado.",
    conflict:
      "Os requisitos diziam que o cliente não teria configuração no lançamento. Uma flag ligaria a funcionalidade para clientes seleccionados. O self-service viria depois. O design apresentado mostra, ainda assim, um interruptor por fila.",
    control: "Activar reprevisão",
    helper: "Se estiver activo, o sistema faz a reprevisão desta fila.",
    existingNote: "Estas já existiam na fila. Não fazem parte da decisão.",
    existingValue: "Configuração existente",
    fields: ["Nível de serviço", "Paciência", "Indisponibilidade"],
    queueLabel: "Fila",
    disclosure: "Configurações existentes da fila",
    transition: "Com o interruptor ligado, o planeador pode estar noutro sítio quando a previsão muda.",
  },
  decisionTwo: {
    heading: "Fazer a mudança chegar ao planeador",
    message:
      "O estado é um só. A explicação está em Previsão, Horário da equipa e Indicadores, e no centro de notificações. Uma verificação periódica não acrescenta nada a esses sítios.",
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
    start: "Anomalia detectada. Reprevisão em curso nas filas afectadas.",
    completed: "Reprevisão concluída. Verifique os dados actualizados para resolver possíveis problemas.",
    nothingToReport: "Nenhuma reprevisão a assinalar.",
    earlier: "Aviso anterior",
    applyFilter: "Aplicar filtro",
    affected: "Fila afectada: Suporte.",
    ordersNote: "Sem números. Não faz parte deste dia.",
    filterOff: "Filtro desligado. Encomendas volta a aparecer, ainda sem números.",
    preview: "Pré-visualizar",
    previewReason: "O que a pré-visualização mostrava não está documentado.",
    checkInsights: "Ver indicadores",
    notifications: "Notificações",
    panelHeading: "Notificações",
    close: "Fechar notificações",
    insightsBody:
      "Os Indicadores recebiam a previsão actualizada com os restantes números da conta. Os gráficos dessa página não estão especificados.",
    present: "No período das 10:00 às 11:00",
    absent: "Fora do período das 10:00 às 11:00",
    transition: "O banner diz que a previsão mudou. Não mostra qual era a linha anterior, nem que hora reforçar.",
  },
  decisionThree: {
    heading: "Tornar a mudança verificável",
    message:
      "Anterior contra actual, depois um problema, depois o mesmo período das 10:00 às 11:00 na previsão e no horário. O dimensionamento fica com o planeador. A simulação de escalas não é mostrada.",
    baseline: "A comparação existe porque a referência é guardada.",
    showPrevious: "Mostrar previsão anterior",
    previousHidden: "Previsão anterior escondida",
    delta: "A partir das 11:00, a previsão ilustrada está 20 contactos acima da linha anterior em cada quarto de hora.",
    issue: "Suporte. 10:00 a 11:00. O volume de contactos está cerca de 30% acima da previsão nestes períodos consecutivos.",
    severity:
      "Ilustrativo. O protótipo mostrava também uma palavra de gravidade: Crítico, Maior, Menor. Como era escolhida não está documentado, por isso não é mostrada.",
    showForecast: "Mostrar este período na previsão",
    showSchedule: "Mostrar este período no horário",
    periodPrefix: "Período afectado",
    periodLabel: "Período afectado, 10:00 a 11:00",
    scheduleNote:
      "O período no horário. Quem já estava no turno é ilustrativo. O que a simulação de escalas mudou não está documentado.",
    chartRegion: "Gráfico da previsão",
    columns: { time: "Hora", previous: "Anterior", current: "Actual", actual: "Real" },
    transition: "Esse caminho foi desenhado num protótipo. O que aconteceu quando as pessoas o viram tem um registo mais fino.",
  },
  validation: {
    heading: "Validação",
    paragraphs: [
      "O protótipo foi de alta fidelidade desde cedo. A razão dada é o tempo. O feedback tinha de ser possível antes da construção, e um esboço era uma má forma de falar de uma previsão a mudar por baixo de alguém.",
      "O designer disse que a equipa trabalhou directamente com empresas clientes para obter esse feedback depressa. Uma nota posterior fala em três. As conversas não estão no material. Nem número de sessões, nem citações, nem lista do que mudou.",
      "O que foi mostrado às pessoas foi o fluxo desta página: um controlo na fila, um anúncio, uma comparação, um problema, um período. O que não ficou estabelecido: se os planeadores sabiam dizer porque começou uma execução, se o banner era notado, se o caminho era mais rápido do que procurar, o que o horário fez depois da simulação, e se a precisão se aproximou do alvo.",
    ],
    transition: "O que se pode dizer do resultado é o próprio caminho.",
  },
  outcome: {
    heading: "Resultado",
    lede: "O que o trabalho entregou foi um caminho especificado e prototipado: de uma verificação silenciosa do modelo até ao período afectado no horário, sem configurações de detecção expostas. Foi mostrado a empresas clientes antes da construção.",
    design:
      "O design apresentado especifica um caminho. O cliente permite uma fila, ou não. Uma verificação fica em silêncio. Uma reprevisão anuncia-se nas páginas onde a previsão está, no início e no fim. O planeador pode pôr a nova previsão contra a anterior e abrir o período afectado na previsão e no horário. As configurações de detecção não estão no formulário.",
    unknowns: [
      "Se e quando foi lançado.",
      "A precisão medida face ao alvo do brief.",
      "O que a simulação de escalas mudou nos turnos.",
      "Que feedback dos clientes mudou o design.",
    ],
    transition: "O limite do trabalho é o período, não os turnos, e não o modelo.",
  },
  reflection: {
    heading: "Reflexão",
    body: "O caminho pára onde o material pára. O planeador vê que a previsão foi substituída, e encontra o período. O modelo que produziu a nova linha nunca foi um ecrã. Nem a decisão de mudar uma pessoa de turno. Os requisitos dizem que uma reprevisão desencadeia uma simulação de escalas. O que isso fez aos turnos não está no protótipo. Um diapositivo final diz que se desenharam fluxos manuais e automáticos. Nenhum controlo manual é mostrado.",
  },
  chart: {
    forecast: "Previsão",
    actual: "Real",
    previous: "Anterior",
    current: "Previsão actual",
    newForecast: "Nova previsão",
    contacts: "Contactos",
    empty: "Fora desta ilustração",
    planSummary: "Contactos previstos por hora para Suporte, a 6 de junho de 2023. Não são mostrados valores reais.",
    compareSummary:
      "A partir das 11:00, a previsão actual é a linha de trabalho. Os valores reais só aparecem das 10:00 às 11:00.",
    scenarioSummary: "Contactos previstos, com valores reais apenas quando o volume está seleccionado.",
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
    dateLabel: "Terça-feira, 6 de junho de 2023",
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
    reconstruction: "Interface reconstruída",
    sentence:
      "Reconstrução. A interacção segue o protótipo. A interface não é uma captura de ecrã histórica, e os dados são ilustrativos.",
  },
  proposal: {
    label: "Proposta",
    heading: "O que mostraria que funciona",
    lede: "Não faz parte do projecto original. É uma proposta de como medir e testar a funcionalidade quando existir. Não existem resultados, por isso nenhum é mostrado.",
    metricsTitle: "Métricas",
    columns: {
      metric: "Métrica",
      question: "Pergunta a que responde",
      formula: "Como se calcula",
      source: "Dados necessários",
      caveat: "Cuidados de leitura",
    },
    metrics: [
      {
        name: "Ganho de precisão após uma execução",
        question: "A nova previsão descreveu o resto do dia melhor do que a linha que substituiu?",
        formula: "Erro = soma de |real − previsão| ÷ soma do real, nos períodos depois da execução. Ganho = erro da referência − novo erro, em pontos percentuais.",
        source: "Nova previsão, referência guardada e volume real, por período.",
        caveat: "O produto já guarda a referência, por isso não são precisos dados novos. Filas de baixo volume dão erros ruidosos.",
      },
      {
        name: "Alcance do aviso",
        question: "Um planeador viu a execução antes de o período afectado começar?",
        formula: "Execuções cujo aviso ou problema foi aberto antes do início do período ÷ todas as execuções, em %.",
        source: "Registo de eventos: execução concluída, aviso aberto, problema aberto.",
        caveat: "Abrir um aviso não é compreendê-lo.",
      },
      {
        name: "Tempo até ao período",
        question: "Quanto tempo passa entre o fim da execução e o planeador abrir o período afectado?",
        formula: "Mediana de (período aberto − execução concluída), em minutos.",
        source: "Registo de eventos.",
        caveat: "Um tempo longo pode ser um planeador ocupado, não perdido.",
      },
      {
        name: "Decisão após uma execução",
        question: "A nova previsão levou a uma decisão de dimensionamento?",
        formula: "Execuções seguidas de uma alteração ao horário, ou de um “sem alteração” registado, no período afectado ÷ todas as execuções.",
        source: "Registo de alterações ao horário, e a acção “Reviewed, no change” proposta abaixo.",
        caveat: "Sem essa acção, decidir correctamente não fazer nada é indistinguível de não reparar.",
      },
      {
        name: "Filas activas, e desligadas",
        question: "Os clientes confiam na funcionalidade o suficiente para a manter ligada?",
        formula: "Filas com reprevisão ligada ÷ filas elegíveis. Filas desligadas depois de ligadas, por mês.",
        source: "Registo de configuração.",
        caveat: "Desligar tem muitas causas. Cada caso merece uma conversa.",
      },
    ],
    planTitle: "Plano de teste de usabilidade",
    plan: [
      {
        label: "Pergunta",
        value: "Os planeadores percebem que a previsão mudou sozinha, onde e quanto, e chegam ao período afectado sem ajuda?",
      },
      {
        label: "Método",
        value: "Sessões remotas moderadas sobre o protótipo, a pensar em voz alta. Um teste de primeiro clique no banner e na notificação como seguimento mais barato.",
      },
      {
        label: "Quem entra",
        value: "5 a 8 planeadores que dimensionam o próprio dia, de pelo menos 3 empresas clientes. Cinco sessões encontram a maior parte dos problemas num grupo de utilizadores; mais do que uma empresa evita que a rotina de uma passe pela de todas.",
      },
      {
        label: "Tarefas",
        value: [
          "São 11:00. Algo mudou em Suporte. O quê, e porquê?",
          "Encontre as horas afectadas e quem já está no turno.",
          "Quão diferente é a nova previsão da desta manhã?",
          "Garanta que isto não acontece na fila Encomendas.",
        ],
      },
      {
        label: "Sucesso",
        value: "Feito sem ajuda. O planeador nomeia o período e diz que a mudança foi automática. Por tarefa: sucesso, tempo, erros e uma pergunta de facilidade.",
      },
      {
        label: "O que decide",
        value: "Se o banner passar despercebido, testar a sua posição contra a notificação. Se a comparação for mal lida, testar uma diferença rotulada em vez de duas linhas. Se a tarefa 4 falhar, renomear o interruptor.",
      },
    ],
    loop: {
      title: "Acompanhar com os clientes depois do lançamento",
      intro: "Mecanismos considerados para um ciclo contínuo entre planeadores, administradores do cliente e a equipa de produto. Cada um é avaliado face ao brief: a nova previsão é a previsão, automaticamente.",
      columns: { mechanism: "Mecanismo", verdict: "Veredicto", why: "Porquê" },
      rows: [
        {
          mechanism: "Registo de execuções por fila e dia",
          verdict: "Recomendado",
          why: "Quando correu, que períodos, e a linha que substituiu. Planeadores e administradores têm de explicar mais tarde um número que mudou, e os relatórios já recebem a nova previsão. A referência existe, por isso é sobretudo uma vista.",
        },
        {
          mechanism: "“Reviewed, no change” no problema",
          verdict: "Recomendado",
          why: "Torna o não fazer nada uma decisão visível, e torna honesta a métrica de decisão.",
        },
        {
          mechanism: "“Was this run useful?” no aviso de conclusão",
          verdict: "Recomendado, pequeno",
          why: "O único sinal directo de confiança. Opcional, um toque, enviado com a execução, para a equipa do modelo poder ver esse caso.",
        },
        {
          mechanism: "Aprovação antes de uma execução se aplicar",
          verdict: "Não por omissão",
          why: "Reter a nova previsão para aprovação atrasa a correcção para que ela existe. O material menciona um modo manual mas nunca o mostra: uma questão em aberto, não uma decisão.",
        },
        {
          mechanism: "Comentários num período",
          verdict: "Adiado",
          why: "Podia ajudar na passagem de turno. Nada no material o pede.",
        },
        {
          mechanism: "Revisões de design com empresas clientes, com registo de decisões",
          verdict: "Recomendado, para o processo de design",
          why: "Houve feedback de clientes antes da construção, mas não se registou o que mudou. Uma cadência fixa com registo do que foi mostrado, do que mudou e porquê mantém-no rastreável.",
        },
      ],
    },
    sourcesTitle: "Fontes:",
    sources: en.proposal.sources,
  },
};
