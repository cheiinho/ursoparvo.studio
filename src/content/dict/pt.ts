import { studioPt } from "./studio";
import type { Dict } from "./types";

export const pt: Dict = {
  site: {
    title: "Urso-Parvo Studio",
    description:
      "Portefólio de João Pedro Leite, designer de produto em Coimbra. Product design, UX research e identidade visual.",
  },

  header: {
    sectionsLabel: "Navegação principal",
    workNav: "Trabalho",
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
    statement: "João Pedro Leite, designer de produto em Coimbra.",
    sceneAlt:
      "Um urso desenhado a caneta enrola o rio numa cana, apanha um peixe, come-o e atira o rio de volta.",
    sceneNightAlt:
      "Desenho a traço de um urso a dormir à noite junto ao rio, com a cabeça sobre a pata e a cana pousada na água, debaixo das estrelas.",
    motion: { pause: "Parar a animação", play: "Retomar a animação" },
    nextCase: "Próximo caso de estudo",
    allWork: "Ver o trabalho",
    metaTitle: "Urso-Parvo Studio · João Pedro Leite, designer de produto",
    metaDescription:
      "Portefólio de João Pedro Leite, designer de produto em Coimbra. Casos de estudo de product design, UX research e design systems.",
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
