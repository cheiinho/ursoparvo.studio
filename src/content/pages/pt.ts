import type { InfoPages } from "./types";

export const pagesPt: InfoPages = {
  site: {
    title: "Este site",
    metaDescription:
      "Como foi escrito e feito o site do Urso-Parvo Studio: regras de escrita, componentes, acessibilidade e créditos.",
    intro:
      "Como o site foi escrito, construído e testado, e de quem são os materiais que usa.",
    sections: [
      {
        title: "Como se escreve aqui",
        items: [
          {
            term: "Um destino, um nome",
            detail:
              "O convite ao contacto tinha quatro nomes. Ficou um: Contacte-me.",
          },
          {
            term: "Primeiro o que mudou",
            detail:
              "Um aviso dizia: «Anomalia detectada. Reprevisão em curso nas filas afectadas.» Agora diz a fila, a hora e a diferença: «A actualizar a previsão de Suporte. Entre as 10:00 e as 11:00, os contactos ficaram cerca de 30% acima do previsto.»",
          },
          {
            term: "Não dizer mais do que se sabe",
            detail:
              "No caso Galeria global, diz-se que o componente foi desenhado para 79 países. Não se diz em quantos é usado, porque não se sabe.",
          },
        ],
      },
      {
        title: "Componentes",
        items: [
          {
            term: "Galeria",
            detail:
              "Mostra de 3 a 8 tiles. Estados: três colunas, lista, aberta em grande, vídeo parado, com avisos.",
          },
          {
            term: "Etiqueta de evidência",
            detail:
              "Diz de onde vem cada parte dos casos feitos para clientes: dados medidos, evidência de pesquisa, requisito, contexto do projecto, interface reconstruída, exploração de design ou estimativa.",
          },
          {
            term: "Como estava e Exploração",
            detail:
              "Põe o ecrã encontrado ao lado da recomendação. O encontrado não se corrige: é evidência.",
          },
        ],
      },
      {
        title: "Acessibilidade",
        paragraphs: [
          "O objectivo é o nível AA das WCAG 2.2. O site ainda não declara conformidade.",
        ],
        items: [
          {
            term: "O que se testou",
            detail:
              "Todas as páginas, nas duas línguas, em tema claro e escuro, a 320 e a 1440 px, com teclado e com a ferramenta axe, no Chromium.",
          },
          {
            term: "Animações",
            detail:
              "A animação da página inicial tem um botão para parar. Para quem pede menos movimento no sistema, começa parada.",
          },
          {
            term: "O que falta testar",
            detail: "Leitores de ecrã, como o VoiceOver e o NVDA, e outros browsers.",
          },
          {
            term: "O que se sabe que falha",
            detail:
              "No caso Quiosque, o ecrã da máquina aparece reduzido para caber na página. No telemóvel, a letra fica pequena para ler. No caso elo, a página inicial do produto aparece como imagem, e o texto dela não se pode ampliar à parte.",
          },
        ],
      },
      {
        title: "Créditos",
        items: [
          { term: "Letra", detail: "Apfel Grotezk, do Collletttivo, e Inter nas interfaces dos casos. Ambas com licença SIL Open Font." },
          { term: "Fotografia", detail: "Unsplash, nos casos Carpool e elo." },
          {
            term: "Imagens geradas por IA",
            detail: "As imagens e os vídeos da Galeria global.",
          },
          { term: "Tecnologia", detail: "Next.js e React, com alojamento na Vercel." },
        ],
      },
    ],
    contact: "Encontrou um obstáculo? Escreva para",
    reviewed: "Página revista em 30 de Dezembro de 2026.",
  },
  privacy: {
    title: "Privacidade",
    metaDescription:
      "Que dados recebe o Urso-Parvo Studio quando lhe escreve e o que o site guarda no browser.",
    intro: "O site não tem formulários. O contacto faz-se por email.",
    sections: [
      {
        title: "Se escrever um email",
        items: [
          { term: "Quem recebe", detail: "João Pedro Leite, Urso-Parvo Studio, Coimbra." },
          { term: "Que dados", detail: "O seu endereço e o que escrever na mensagem." },
          { term: "Para quê", detail: "Para responder. A mensagem não passa pelo site." },
          { term: "Onde está o site", detail: "Alojado na Vercel." },
        ],
      },
      {
        title: "No seu browser",
        paragraphs: [
          "O site não usa cookies nem estatísticas de visita. Guarda no browser o tema claro ou escuro, se o escolher, e, por um instante, o ponto da página em que estava ao mudar de língua.",
        ],
      },
      {
        title: "Os seus direitos",
        paragraphs: [
          "Pode pedir para ver, corrigir ou apagar os seus dados. Pode também apresentar queixa à CNPD, a Comissão Nacional de Protecção de Dados.",
        ],
      },
    ],
    contact: "Para qualquer pedido, escreva para",
    reviewed: "Página revista em 25 de Dezembro de 2026.",
  },
};
