import type { InfoPages } from "./types";

export const pagesPt: InfoPages = {
  site: {
    title: "Este site",
    detail: "Como foi escrito, feito e testado.",
    metaDescription:
      "Como foi escrito e feito o site do Urso-Parvo Studio: o que mudou, regras de escrita, componentes, testes e créditos.",
    sections: [
      {
        title: "O que mudou",
        detail: "Os seis casos seguem agora a mesma página.",
        items: [
          {
            term: "Resumo primeiro",
            detail:
              "Cada caso abre com o título, uma imagem e quatro linhas: problema, papel, o que se fez e resultado. O método, as contas e as excepções estão em blocos que se abrem.",
          },
          {
            term: "Páginas mais curtas",
            detail: "Num telemóvel, cinco dos casos ficaram entre 17% e 36% mais curtos.",
          },
          {
            term: "Uma letra, seis tamanhos",
            detail: "O texto do site usa uma só família, em dois pesos. Um teste automático recusa um sétimo tamanho.",
          },
        ],
      },
      {
        title: "Escrita",
        detail: "Frases curtas, e só o que se pode provar.",
        items: [
          {
            term: "Um destino, um nome",
            detail:
              "O convite ao contacto tinha quatro nomes. Ficou um: Contacte-me.",
          },
          {
            term: "Dizer o que aconteceu",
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
        detail: "Três peças desenhadas para os casos.",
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
        title: "Testes",
        detail: "O que se verificou, o que falha e o que falta.",
        items: [
          {
            term: "Acessibilidade",
            detail:
              "O objectivo é o nível AA das WCAG 2.2, e o site ainda não declara conformidade. Todas as páginas foram verificadas com teclado e com a ferramenta axe, nas duas línguas, em tema claro e escuro, a 320, 390 e 1440 px, no Chromium.",
          },
          {
            term: "Animações",
            detail:
              "A animação da página inicial tem um botão para parar. Para quem pede menos movimento no sistema, começa parada.",
          },
          {
            term: "Velocidade",
            detail:
              "No Lighthouse, a simular um telemóvel, a imagem ou o texto principal da página inicial e dos casos aparece em 2,5 segundos ou menos.",
          },
          {
            term: "O que falha",
            detail:
              "No caso Quiosque, o ecrã da máquina é maior do que um telemóvel e aparece reduzido. As etiquetas mais pequenas ficam com cerca de 10 píxeis.",
          },
          {
            term: "O que falta testar",
            detail: "Leitores de ecrã, como o VoiceOver e o NVDA, outros browsers e a velocidade num telemóvel real.",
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
