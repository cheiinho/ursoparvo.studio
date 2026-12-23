import type { InfoPages } from "./types";

export const pagesPt: InfoPages = {
  site: {
    title: "Este site",
    metaDescription:
      "Como foi escrito e feito o site do Urso-Parvo Studio: regras de escrita, componentes, acessibilidade e créditos.",
    intro:
      "Os casos mostram trabalho feito para outros. Esta página mostra como foi feito o que está a ver.",
    sections: [
      {
        title: "Como se escreve aqui",
        items: [
          {
            term: "Um destino, um nome",
            detail:
              "O convite ao contacto tinha quatro nomes. Ficou um: Falar sobre um projecto.",
          },
          {
            term: "Primeiro o que mudou",
            detail:
              "Um aviso dizia: «Anomalia detectada. Reprevisão em curso nas filas afectadas.» Agora diz a fila, a hora e a diferença: «A actualizar a previsão de Suporte. Entre as 10:00 e as 11:00, os contactos ficaram cerca de 30% acima do previsto.»",
          },
          {
            term: "Não dizer mais do que se sabe",
            detail:
              "«Um único componente para todos os mercados» passou a «Uma galeria, desenhada para 79 países». Foi desenhada para todos. Quantos a usam, não se sabe.",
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
              "Diz de onde vem cada parte de um caso: dados medidos, evidência de pesquisa, requisito, contexto do projecto, interface reconstruída, exploração de design, ilustrativo ou estimativa.",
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
            term: "O que falta testar",
            detail: "Leitores de ecrã, como o VoiceOver e o NVDA, e outros browsers.",
          },
          {
            term: "O que se sabe que falha",
            detail:
              "No caso Quiosque, o ecrã da máquina aparece reduzido para caber na página. Alguns botões ficam pequenos para o dedo, sobretudo no telemóvel.",
          },
        ],
      },
      {
        title: "Créditos",
        items: [
          { term: "Letra", detail: "Inter, com licença SIL Open Font." },
          { term: "Fotografia", detail: "Unsplash, no caso Carpool." },
          {
            term: "Imagens geradas por IA",
            detail: "As imagens e os vídeos da Galeria global. O carro é fictício.",
          },
          { term: "Tecnologia", detail: "Next.js e React, com alojamento na Vercel." },
        ],
      },
    ],
    contact: "Encontrou um obstáculo? Escreva para",
    reviewed: "Página revista em 23 de Dezembro de 2026.",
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
          "O site não usa cookies nem estatísticas de visita. Guarda no browser uma só coisa: o tema claro ou escuro, se o escolher.",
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
    reviewed: "Página revista em 23 de Dezembro de 2026.",
  },
};
