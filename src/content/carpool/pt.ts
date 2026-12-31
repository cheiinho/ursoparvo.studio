import { ESTIMATES } from "@/content/estimates";
import type { CarpoolContent } from "./types";

export const carpoolPt: CarpoolContent = {
  meta: {
    title: "Carpool · Caso de estudo de UX research · Urso-Parvo Studio",
    description:
      "UX research sobre um serviço interno de reserva de carros. Este caso explica a pesquisa, as conclusões e porque a nova plataforma não foi construída.",
  },
  labels: {
    research: "Evidência de pesquisa",
    context: "Contexto do projecto",
    inference: "Interpretação",
    reconstruction: "Interface reconstruída",
    exploration: "Exploração de design",
  },
  opening: {
    subject: "Carpool.",
    detail: "UX research sobre a reserva de carros da empresa.",
    summary: [
      {
        term: "O que é e para quem",
        detail:
          "Um serviço interno para reservar carros da empresa, em trabalho ou em lazer. Conseguir um carro para um fim-de-semana podia levar quatro meses, e o plano era construir uma nova plataforma.",
      },
      {
        term: "O meu papel",
        detail:
          "[[ux-research|UX research]] e [[service-design|service design]], em 2024.",
      },
      {
        term: "Como foi feito",
        detail:
          "[[contextual-inquiry|Contextual inquiry]], 5 entrevistas[^interviews] e uma [[heuristic-evaluation|heuristic evaluation]]. O trabalho deu 5 conclusões com recomendações, um modelo do serviço e 3 [[persona|personas]].",
      },
      {
        term: "Estado actual",
        detail:
          "A pesquisa concluiu que o problema principal era a falta de carros. A plataforma, prevista para 6 a 12 meses de trabalho,[^months] não foi construída.",
      },
    ],
    pictureAlt:
      "Painel de chaves com três carros, todos ocupados de 12 a 14 de Outubro. As datas livres mais próximas são 25 a 27.",
    disclosure:
      "Caso anonimizado, com interfaces reconstruídas. A imagem é uma exploração de design feita a partir das recomendações.",
  },

  notes: [
    { id: "interviews", text: "Entrevistas qualitativas, a pessoas que usavam o serviço em lazer." },
    { id: "months", text: "Estimativa do projecto." },
  ],
  contents: {
    label: "Partes do caso",
    overview: "Resumo",
    parts: [
      { id: "brief", label: "Problema" },
      { id: "findings", label: "Conclusões" },
      { id: "turning", label: "Serviço" },
      { id: "whatifs", label: "Edge cases" },
      { id: "outcome", label: "Resultado" },
    ],
    items: [
      { id: "brief", label: "Brief" },
      { id: "research", label: "Pesquisa" },
      { id: "findings", label: "Conclusões" },
      { id: "turning", label: "Causa" },
      { id: "service", label: "Serviço" },
      { id: "whatifs", label: "Edge cases" },
      { id: "outcome", label: "Resultado" },
    ],
  },
  brief: {
    head: { subject: "Problema.", detail: "O plano era uma plataforma nova." },
    body: "Era um serviço interno, numa empresa com milhares de colaboradores. O plano previa seis a doze meses de trabalho e assentava no raciocínio em baixo. A pesquisa começou por testar esse raciocínio.",
    chain: [
      "A experiência de reserva é o problema",
      "Constrói-se uma nova plataforma",
      "As pessoas conseguem os carros de que precisam",
    ],
  },
  research: {
    head: { subject: "Pesquisa.", detail: "Cinco entrevistas e a equipa da frota." },
    intro: "Quem mais planeava reservava com nove meses de antecedência. Quatro dos cinco entrevistados tiveram pelo menos um cancelamento.",
    activities: [
      { title: "Contextual inquiry", detail: "Com a equipa que prepara a frota: carregar, inspeccionar, entregar." },
      { title: "5 entrevistas", detail: "Com quem já tinha reservado carros para lazer." },
      { title: "Heuristic evaluation", detail: "O produto em uso, revisto ecrã a ecrã." },
      { title: "3 personas", detail: "Lazer, trabalho e gestão da frota." },
    ],
    participantsTitle: "Reservas e cancelamentos de cada participante",
    headers: {
      participant: "Participante",
      bookings: "Reservas",
      cancellations: "Cancelamentos",
      fines: "Multas",
    },
    participantPrefix: "Utilizador",
    participants: [
      { id: "I", bookings: 4, cancellations: 1, fines: 0 },
      { id: "II", bookings: 5, cancellations: 8, fines: 1 },
      { id: "III", bookings: 1, cancellations: 1, fines: 0 },
      { id: "IV", bookings: 3, cancellations: 0, fines: 0 },
      { id: "V", bookings: null, bookingsText: "«Muitas vezes»", cancellations: 1, fines: 0 },
    ],
    caveat: "Segundo as notas das entrevistas. Amostra pequena, qualitativa e só de lazer.",
  },
  findings: {
    head: { subject: "Conclusões.", detail: "Cinco problemas na reserva de um carro." },
    intro: "Cada uma tem um ecrã para experimentar: como estava, e uma exploração da recomendação.",
    position: "Conclusão {n} de {total}",
    evidenceLabel: "Evidência",
    recommendationLabel: "Recomendação",
    viewLabel: "Ver",
    viewFound: "Como estava",
    exploreTitle: "Como explorar",
    viewExplored: "Exploração",
    items: [
      {
        id: "slot",
        title: "Encontrar vaga era difícil",
        evidence: [
          "Um fim-de-semana podia levar até quatro meses a conseguir.",
          "Não havia lista de espera.",
          "Carros sem datas livres continuavam na lista.",
          "Os fins-de-semana pareciam desactivados, mas podiam ser reservados.",
        ],
        quote: {
          text: "“I stopped using this benefit because it’s not worth the waiting time.”",
          lang: "en",
          note: "Utilizador III. «Deixei de usar este benefício porque não compensa o tempo de espera.»",
        },
        implication: "A dificuldade estava em descobrir, por tentativa e erro, quando havia um carro livre.",
        recommendation: [
          "Procurar pela data em que o carro é preciso.",
          "Sugerir as próximas datas livres.",
          "Criar uma lista de espera.",
        ],
        scene: "availability",
        explore: [
          "Em Como estava, escolha dias no calendário. Cada tentativa diz se há algum carro livre.",
          "Em Exploração, arraste a viagem pelas datas. Uma chave aparece no painel quando há um carro livre.",
        ],
        captionFound: "Reconstrução: escolher dias um a um até encontrar um carro livre.",
        captionExplored: "Exploração: começar pelas datas e ver, no painel de chaves, que carros há.",
      },
      {
        id: "intent",
        title: "Trabalho e lazer pedem coisas diferentes",
        evidence: [
          "No trabalho, a data e a hora eram fixas.",
          "No lazer, as pessoas queriam a próxima vaga livre.",
          "As duas reservas passavam pela mesma interface.",
        ],
        implication: "O mesmo formulário servia dois casos diferentes e funcionava mal no lazer.",
        recommendation: ["Perguntar primeiro para que é a reserva.", "Adaptar as opções à resposta."],
        scene: "intent",
        explore: [
          "Como estava é uma imagem fixa do formulário único.",
          "Em Exploração, escolha Trabalho ou Lazer. As perguntas mudam com o motivo da viagem.",
        ],
        captionFound: "Reconstrução: um formulário para duas necessidades muito diferentes.",
        captionExplored: "Exploração: o motivo da viagem decide o que é pedido.",
      },
      {
        id: "ready",
        title: "Um carro livre no calendário podia não estar pronto",
        evidence: [
          "Os carros de lazer eram eléctricos e precisavam de tempo para carregar.",
          "Entre reservas seguidas, faltava tempo para carregar ou inspeccionar.",
          "Ninguém via quanto tempo faltava.",
        ],
        implication: "O calendário não contava com o tempo de preparação entre reservas.",
        recommendation: [
          "Mostrar o estado e o tempo de carregamento.",
          "Contar esse tempo no que pode ser reservado.",
        ],
        scene: "readiness",
        explore: [
          "Como estava é uma imagem fixa: o calendário mostra um intervalo livre.",
          "Em Exploração, mova o controlo de hora. A chave só se solta quando o carro está pronto.",
          "Marque O carro volta 1 hora mais tarde e veja o aviso que a pessoa seguinte recebe.",
        ],
        captionFound: "Reconstrução: o calendário mostra uma vaga livre.",
        captionExplored: "Exploração: o carro mostra quando estará realmente pronto.",
      },
      {
        id: "cancel",
        title: "Reservas canceladas sem explicação",
        evidence: [
          "Reserva feita em Janeiro para Setembro, anulada cerca de 20 dias antes.",
          "Vários utilizadores sem explicação, resposta ou alternativa.",
          "Algumas anuladas porque o carro ia para reparação.",
        ],
        implication: "Meses de planeamento podiam falhar semanas antes da viagem. É um problema de fiabilidade do serviço.",
        recommendation: ["Explicar o motivo.", "Oferecer alternativas.", "Pôr a pessoa numa lista de espera."],
        scene: "cancellation",
        explore: [
          "Carregue em Seguinte para avançar pelos meses de uma reserva.",
          "Repita em Exploração: a mesma anulação chega com motivo e alternativas.",
        ],
        captionFound: "Reconstrução: meses de espera, depois um cancelamento sem mais nada.",
        captionExplored: "Exploração: o mesmo cancelamento, com motivo e caminho a seguir.",
      },
      {
        id: "rules",
        title: "As regras só apareciam depois do erro",
        evidence: [
          "Só era permitida uma reserva activa, e isso só se sabia depois de carregar em Reservar.",
          "O histórico escondia as reservas do ano seguinte.",
          "Para saber se estava confirmada, era preciso ir ao email.",
          "As horas reais de levantamento e entrega não ficavam registadas.",
        ],
        quote: {
          text: "“Eu tive de abrir um ticket, estupidamente.”",
          note: "Utilizador IV, sobre uma reserva que o histórico não mostrava.",
        },
        implication: "O sistema tinha esta informação e não a mostrava a tempo.",
        recommendation: [
          "Mostrar os limites antes do compromisso.",
          "Mostrar primeiro as próximas reservas.",
          "Registar as horas reais.",
        ],
        scene: "rules",
        explore: [
          "Em Como estava, carregue em Reservar. A regra só aparece como erro.",
          "Em Exploração, a regra vem antes do botão e as reservas futuras estão listadas.",
        ],
        captionFound: "Reconstrução: a regra aparece depois de Reservar, e o histórico esconde o ano seguinte.",
        captionExplored: "Exploração: a regra vem primeiro, e o histórico mostra as próximas reservas.",
      },
    ],
  },
  review: {
    title: "Problemas de interface, em quatro temas",
    intro: "Os ecrãs foram revistos segundo quatro temas: visibilidade, prevenção de erros, [[mental-model|mental model]] e UX writing.",
    themes: [
      {
        title: "Visibilidade",
        points: ["Estado da reserva no fim da tabela", "Confirmação pouco clara", "Informação importante demasiado pequena"],
      },
      {
        title: "Prevenção de erros",
        points: ["Datas passadas seleccionáveis", "Limite só depois de Reservar", "Horas indisponíveis mal assinaladas"],
      },
      {
        title: "Mental model",
        points: ["Levantamento e entrega ambíguos", "«Approved» e «Open» sem contexto", "Estados do calendário pouco claros"],
      },
      {
        title: "UX writing",
        points: ["Erros pouco claros", "Cancelamentos pouco claros", "Emails pouco claros"],
      },
    ],
  },
  turning: {
    head: { subject: "Causa.", detail: "Havia poucos carros para a procura." },
    quote: "“The interface is not a problem as long as vehicles are available.”",
    quoteLang: "en",
    quoteSource: "Utilizador III. «A interface não é um problema desde que haja carros disponíveis.»",
    body: "Quando não havia um carro livre, melhorar o ecrã não resolvia. A usabilidade era um problema secundário.",
  },
  service: {
    head: { subject: "Serviço.", detail: "A reserva é um dos onze passos." },
    body: "O que vem depois da reserva depende de um carro físico, de uma equipa e de tempo. O ecrã só mostrava o passo marcado.",
    steps: [
      "Necessidade",
      "Disponibilidade",
      "Reserva",
      "Preparação",
      "Carregamento",
      "Pronto",
      "Levantamento",
      "Utilização",
      "Entrega",
      "Inspecção",
      "Pessoa seguinte",
    ],
    screenIndex: 2,
    screenLabel: "O que o produto mostrava",
    note: "Modelo conceptual derivado da pesquisa.",
    could: {
      title: "O software podia ajudar",
      items: [
        "Mostrar a disponibilidade e os estados",
        "Pesquisa e lista de espera",
        "Regras visíveis à partida",
        "Confirmação, comunicação e histórico",
      ],
    },
    couldNot: {
      title: "O software não resolvia sozinho",
      items: [
        "Capacidade da frota e procura",
        "Tempo de carregamento",
        "Manutenção e preparação",
        "Fiabilidade do serviço",
      ],
    },
  },
  investment: {
    title: "Uma nova interface não aumentava a frota",
    chain: [
      { title: "6 a 12 meses" },
      { title: "Nova plataforma" },
      { title: "Interface melhor" },
      { title: "A mesma frota", marked: true },
      { title: "A mesma falta de disponibilidade", marked: true },
    ],
    note: "Os 6 a 12 meses são a estimativa do projecto.",
  },
  whatifs: {
    head: { subject: "Edge cases.", detail: "Quatro situações e uma resposta para cada." },
    lede: "Um serviço partilhado encontra [[edge-case|edge cases]]. As respostas são propostas de design.",
    riskLabel: "O que pode acontecer",
    answerLabel: "Resposta",
    items: [
      {
        title: "O carro volta tarde",
        risk: "A pessoa seguinte chega ao parque e não há carro.",
        answer: "A hora a que o carro fica pronto é recalculada quando se sabe do atraso. A pessoa seguinte é avisada antes de sair de casa e escolhe: outro carro, ou esperar.",
        look: { label: "Atrasar a devolução no ecrã", target: "finding-ready" },
      },
      {
        title: "A pessoa não aparece",
        risk: "O carro fica parado, com gente à espera de uma vaga.",
        answer: "Passado o tempo de tolerância, a reserva termina e o carro é oferecido a quem está na lista de espera. Quantos minutos são é uma decisão da equipa da frota.",
      },
      {
        title: "Duas pessoas querem o último carro",
        risk: "As duas vêem o carro livre, e uma só descobre no fim que o perdeu.",
        answer: "Fica com ele quem confirmar primeiro. A outra pessoa não recomeça: as datas mantêm-se, com as vagas mais próximas e a lista de espera.",
      },
      {
        title: "O carro volta com danos ou sem carga",
        risk: "A pessoa seguinte encontra o problema, e pode ser responsabilizada por ele.",
        answer: "O estado e a carga registam-se na entrega e no levantamento. O carro só volta a aparecer livre depois da inspecção.",
      },
    ],
  },
  estimate: ESTIMATES.carpool.pt,
  outcome: {
    head: { subject: "Resultado.", detail: "A plataforma nova não foi construída." },
    beforeLabel: "A pergunta antes",
    before: "Como construímos uma plataforma de reservas melhor?",
    afterLabel: "A pergunta depois",
    after: "Porque é que as pessoas não conseguem usar o serviço?",
    body: "A recomendação foi seguida. O projecto terminou com a decisão de não investir na plataforma e com uma lista de correcções ao serviço existente.",
    delivered: {
      title: "O que foi entregue",
      items: [
        "Cinco conclusões, com evidência, impacto e recomendação",
        "Uma heuristic evaluation, em quatro temas",
        "Três personas: lazer, trabalho e gestão da frota",
        "Um modelo de serviço",
      ],
    },
    next: {
      title: "Próximos passos recomendados",
      items: [
        "Entrevistar a equipa da frota em profundidade",
        "Entrevistar quem reserva para trabalho",
        "Analisar os dados de reservas",
        "Protótipos e testes com 3 a 5 pessoas",
      ],
    },
  },
  ui: {
    vehicles: {
      compact1: "Compacto EV 01",
      compact2: "Compacto EV 02",
      estate: "Carrinha híbrida 01",
      car07: "Carro 07",
    },
    availability: {
      found: {
        title: "Reservar viatura",
        month: "Setembro",
        weekdays: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
        weekendNote: "Fins-de-semana mostrados como indisponíveis",
        pickDay: "Escolha um dia para verificar",
        tried: "Dias tentados",
        usable: "Carros livres",
        noVehicle: "Nenhuma viatura livre neste dia",
        noDates: "Sem datas livres",
        bookable: "Livre",
      },
      explored: {
        title: "Quando precisa de um carro?",
        question: "Arraste a viagem até haver uma chave no painel.",
        month: "Outubro",
        range: "{from} a {to} de Outubro",
        busy: "Ocupado",
        status: { free: "Livre", back: "Volta a {day}", leaves: "Sai a {day}", gone: "Fora até ao fim do mês" },
        none: "Nenhum carro livre de {from} a {to}.",
        next: "As datas livres mais próximas são {from} a {to}.",
        free: "{car} livre de {from} a {to}.",
        show: "Ver {from} a {to}",
        book: "Reservar {from} a {to}",
        booked: "Reserva feita: {car}, de {from} a {to} de Outubro.",
        waitlist: "Entrar na lista de espera",
        waitlistOn: "Está na lista de espera para {from} a {to} de Outubro.",
      },
    },
    intent: {
      found: {
        title: "Nova reserva",
        fields: ["Viatura", "Data de início", "Hora de início", "Data de fim", "Hora de fim"],
        workNeed: "Trabalho: 12 Set, 09:00 às 14:00",
        leisureNeed: "Lazer: o próximo fim-de-semana livre",
        mismatch: "O formulário pede datas exactas a ambos. Só um deles as tem.",
      },
      explored: {
        question: "Para que é a viagem?",
        work: "Trabalho",
        leisure: "Lazer",
        workWhen: "Quinta-feira, 12 de Setembro, das 09:00 às 14:00",
        workResult: "2 carros livres neste horário",
        free: "Livre",
        out: "Fora",
        leisureQuery: "Próximos fins-de-semana livres",
        weekdays: ["Sex", "Sáb", "Dom", "Seg"],
        weekends: [
          { label: "25 a 28 de Outubro", days: [25, 26, 27, 28], car: "compact2" },
          { label: "8 a 11 de Novembro", days: [8, 9, 10, 11], car: "compact1" },
          { label: "22 a 25 de Novembro", days: [22, 23, 24, 25], car: "compact2" },
        ],
      },
    },
    readiness: {
      found: {
        title: "Carro 07 · Quinta-feira",
        free: "Livre a partir das 16:00",
        note: "Nada aqui diz que o carro acabou de chegar.",
      },
      explored: {
        time: "Hora",
        states: {
          returned: { name: "Devolvido", detail: "Falta inspeccionar e carregar." },
          charging: { name: "A carregar", detail: "Pronto às {ready}, daqui a {left}." },
          ready: { name: "Pronto", detail: "Inspeccionado e carregado." },
        },
        marks: { returned: "Devolvido", plugged: "Ligado à carga", ready: "Pronto" },
        readyAt: "Pode reservar a partir das {ready}",
        late: "O carro volta 1 hora mais tarde",
        next: {
          onTime: "A reserva seguinte começa às {next}. O carro está pronto a tempo.",
          late: "A sua reserva começa às {next}, mas o Carro 07 voltou tarde e só está pronto às {ready}. O {car} está livre à mesma hora.",
          swap: "Mudar para o {car}",
          swapped: "Reserva mudada: {car}, às {next}.",
          wait: "Esperar até às {ready}",
          waiting: "Reserva mudada: Carro 07, às {ready}.",
        },
      },
    },
    cancellation: {
      timeline: [
        { when: "Janeiro", text: "Reserva feita para uma viagem em Setembro" },
        { when: "Março a Agosto", text: "Continua reservado. Fazem-se planos à volta disso" },
        { when: "Cerca de 20 dias antes", text: "O carro não vai estar disponível" },
        { when: "Setembro", text: "Chega a data da viagem" },
      ],
      next: "Seguinte",
      restart: "Recomeçar",
      found: {
        message: "A sua reserva foi cancelada.",
        missing: ["Sem motivo", "Sem alternativa", "Sem resposta a perguntas"],
      },
      explored: {
        message: "A sua reserva de 12 a 14 de Setembro foi cancelada: o Carro 07 vai para reparação.",
        reason: "Há um carro livre nas mesmas datas e outro de 21 a 23.",
        held: "Seu, 12 a 14 Set",
        repair: "Em reparação",
        alternativesTitle: "Carros livres",
        alternatives: [
          { car: "compact1", when: "Mesmas datas", dates: "12 a 14 de Setembro" },
          { car: "compact2", when: "21 a 23 de Setembro", dates: "21 a 23 de Setembro" },
        ],
        choose: "Reservar o {car}",
        chosen: "Reserva feita: {car}, de {dates}.",
        waitlistOn: "Está na lista de espera para 12 a 14 de Setembro.",
        waitlist: "Entrar na lista de espera",
      },
    },
    rules: {
      found: {
        reserveTitle: "Compacto EV 01 · 12 a 14 Out",
        reserve: "Reservar",
        error: "Erro: já tem uma reserva activa.",
        reset: "Tentar de novo",
        historyTitle: "As minhas reservas",
        filter: "01/01 a 31/12, este ano",
        empty: "Sem reservas activas",
        hidden: "Existe uma reserva para Janeiro do próximo ano, fora do filtro.",
      },
      explored: {
        notice: "Pode ter uma reserva activa de cada vez. A sua: 17 a 20 de Janeiro.",
        reserve: "Reservar a partir de 21 de Janeiro",
        upcoming: "A sua próxima reserva",
        upcomingDates: "17 a 20 de Janeiro",
        status: "Confirmada",
        timesTitle: "Última viagem",
        planned: "Previsto",
        actual: "Real",
        pickup: "Levantamento",
        dropoff: "Entrega",
      },
    },
  },
};
