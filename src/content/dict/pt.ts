import { studioPt } from "./studio";
import type { Dict } from "./types";

export const pt: Dict = {
  site: {
    title: "Urso-Parvo Studio",
    description:
      "Portefólio de João Pedro Leite, designer de produto em Coimbra. Design de produto, pesquisa com utilizadores e identidade visual.",
  },

  header: {
    sectionsLabel: "Navegação principal",
    workNav: "Trabalho",
    servicesNav: "Serviços",
    aboutNav: "Sobre",
    contactNav: "Contacte-me",
    contactSubject: "Projecto",
    langAria: "EN, view this page in English",
    langAriaHome: "EN, home page in English",
    langHrefLang: "en",
  },

  footer: {
    label: "Sobre o site",
    site: "Este site",
    privacy: "Privacidade",
  },

  skipLink: "Saltar para o conteúdo",

  home: {
    statement: { subject: "João Pedro Leite.", detail: "Designer de produto em Coimbra." },
    availability: "Disponível para novos projectos e para integrar equipas de produto.",
    sceneAlt:
      "Um urso desenhado a caneta enrola o rio numa cana, apanha um peixe, come-o e atira o rio de volta.",
    motion: { pause: "Parar a animação", play: "Retomar a animação" },
    work: { subject: "Trabalho.", detail: "Seis projectos, de 2020 a 2026." },
    others: { caption: "Outros casos de estudo", case: "Caso", role: "Papel", year: "Ano" },
    services: {
      subject: "Serviços.",
      detail: "O que faço e o que recebe.",
      receiveLabel: "O que recebe",
      proofLabel: "Onde se vê",
      items: [
        {
          title: "Design de produto",
          what: "Interfaces e design systems, do primeiro fluxo às situações de erro.",
          receive: "Fluxos, ecrãs para computador e telemóvel, protótipo e componentes documentados.",
          proof: ["global-gallery", "intraday-reforecasting"],
        },
        {
          title: "Pesquisa com utilizadores e design de serviço",
          what: "Saber o que impede as pessoas, antes de decidir o que construir.",
          receive: "Conclusões com a evidência, recomendações, personas e um modelo do serviço.",
          proof: ["carpool", "desk-booking"],
        },
        {
          title: "Identidade visual",
          what: "Uma marca que se reconhece no ecrã, no papel e na rua.",
          receive: "Logótipo, cor, letra, imagem e voz, num livro da marca com as regras de uso.",
          proof: ["elo"],
        },
      ],
      start: {
        title: "Como se começa",
        steps: [
          { title: "Um email", detail: "Diga o que precisa de resolver e para quando." },
          { title: "Uma conversa", detail: "Sobre as pessoas que vão usar, o que já existe e os limites." },
          { title: "Uma proposta", detail: "Com âmbito, prazo e preço, por escrito." },
        ],
      },
    },
    contact: {
      subject: "Disponível.",
      detail: "Para projectos e equipas de produto.",
      sleepingAlt: "O mesmo urso, a dormir ao lado da cana.",
      copy: "Copiar email",
      copied: "Email copiado",
      selected: "O browser não deixou copiar. O endereço está seleccionado.",
    },
    nextCase: "Próximo caso de estudo",
    allWork: "Ver o trabalho",
    metaTitle: "Urso-Parvo Studio · João Pedro Leite, designer de produto",
    metaDescription:
      "Portefólio de João Pedro Leite, designer de produto em Coimbra. Casos de estudo de design de produto, pesquisa com utilizadores e design systems.",
  },

  studio: studioPt,

  theme: {
    toLight: "Mudar para o tema claro",
    toDark: "Mudar para o tema escuro",
  },

  notFound: {
    heading: "Esta página não existe.",
    action: "Ver o trabalho",
  },
};
