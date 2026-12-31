import { studioPt } from "./studio";
import type { Dict } from "./types";

export const pt: Dict = {
  site: {
    title: "Urso-Parvo Studio",
    description:
      "Portefólio de João Leite, designer de produto em Coimbra. Design de produto, pesquisa com utilizadores e identidade visual.",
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
    statement: "João Leite, designer de produto em Coimbra.",
    sceneAlt:
      "Um urso desenhado a caneta enrola o rio numa cana, apanha um peixe, come-o e atira o rio de volta.",
    motion: { pause: "Parar a animação", play: "Retomar a animação" },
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
    metaTitle: "Urso-Parvo Studio · João Leite, designer de produto",
    metaDescription:
      "Portefólio de João Leite, designer de produto em Coimbra. Casos de estudo de design de produto, pesquisa com utilizadores e design systems.",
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
