import type { InfoPages } from "./types";

export const pagesPt: InfoPages = {
  site: {
    title: "Este site",
    detail: "Acessibilidade e créditos.",
    metaDescription:
      "Acessibilidade do site do Urso-Parvo Studio: o que se testou, o que falha e o que falta. Créditos da letra e das imagens.",
    sections: [
      {
        title: "Acessibilidade",
        detail: "O objectivo é o nível AA das WCAG 2.2.",
        items: [
          {
            term: "O que se testou",
            detail:
              "Todas as páginas, com teclado e com a ferramenta axe, nas duas línguas, em tema claro e escuro, a 320, 390 e 1440 px, no Chromium. O site ainda não declara conformidade.",
          },
          {
            term: "O que falha",
            detail:
              "No caso Quiosque, o ecrã da máquina é maior do que um telemóvel e aparece reduzido. As etiquetas mais pequenas ficam com cerca de 10 píxeis.",
          },
          {
            term: "O que falta testar",
            detail:
              "Leitores de ecrã, como o VoiceOver e o NVDA, e outros browsers.",
          },
        ],
      },
      {
        title: "Créditos",
        detail: "De onde vêm a letra e as imagens.",
        items: [
          { term: "Letra", detail: "Apfel Grotezk, do Collletttivo, e Inter nas interfaces dos casos. Ambas com licença SIL Open Font." },
          { term: "Fotografia", detail: "Unsplash, no caso elo." },
          {
            term: "Imagens geradas por IA",
            detail: "As imagens e os vídeos da Galeria global.",
          },
          { term: "Tecnologia", detail: "Next.js e React, com alojamento na Vercel." },
        ],
      },
    ],
    contact: "Encontrou um obstáculo? Escreva para",
    reviewed: "Página revista em 31 de Dezembro de 2026.",
  },
  privacy: {
    title: "Privacidade",
    detail: "Sem formulários. O contacto faz-se por email.",
    metaDescription:
      "Que dados recebe o Urso-Parvo Studio quando lhe escreve e o que o site guarda no browser.",
    sections: [
      {
        title: "O seu email",
        detail: "A mensagem não passa pelo site.",
        items: [
          { term: "Quem recebe", detail: "João Leite, Urso-Parvo Studio, Coimbra." },
          { term: "Que dados", detail: "O seu endereço e o que escrever na mensagem." },
          { term: "Para quê", detail: "Para responder." },
          { term: "Onde está o site", detail: "Alojado na Vercel." },
        ],
      },
      {
        title: "O seu browser",
        detail: "Sem cookies nem estatísticas de visita.",
        paragraphs: [
          "O site guarda no browser o tema claro ou escuro, se o escolher, e, por um instante, o ponto da página em que estava ao mudar de língua.",
        ],
      },
      {
        title: "Os seus direitos",
        detail: "Os dados continuam a ser seus.",
        paragraphs: [
          "Pode pedir para ver, corrigir ou apagar os seus dados. Pode também apresentar queixa à CNPD, a Comissão Nacional de Protecção de Dados.",
        ],
      },
    ],
    contact: "Para qualquer pedido, escreva para",
    reviewed: "Página revista em 31 de Dezembro de 2026.",
  },
};
