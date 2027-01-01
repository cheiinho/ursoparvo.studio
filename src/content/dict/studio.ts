/**
 * Who is behind the studio. The one place where companies João Leite has
 * worked with are named, on the author's approval of 25 December 2026. The case
 * studies of client work stay anonymous: never link a client named here to a case.
 * The exception is elo, the author's own product, which has its case under its own name.
 */

export const studioPt = {
  title: "Sobre",
  bioLink: "Ler a biografia",
  about: [
    "Sou o João Leite, product designer em Coimbra. Faço UX research, desenho interfaces e crio identidades visuais.",
    "Trabalhei com o BMW Group, a Mercedes-Benz.io, a Segurança Social e a Talkdesk. Também faço o elo, uma página de marcações para quem trabalha por conta própria.",
    "Estou disponível para projectos e para integrar equipas de produto. Pode escrever-me por email.",
  ],
};

export const studioEn = {
  title: "About",
  bioLink: "Read the biography",
  about: [
    "I’m João Leite, a product designer in Coimbra, Portugal. I do UX research, design interfaces and create visual identities.",
    "I have worked with BMW Group, Mercedes-Benz.io, Portugal’s Social Security and Talkdesk. I also make elo, a booking page for people who work for themselves.",
    "I am available for projects and to join product teams. You can write to me by email.",
  ],
};

/**
 * The biography page, in the third person by the author's choice. Same rule as
 * above: the companies are named together, without saying what was done for each,
 * and only elo links to its case from the text.
 */
type Linked = { text: string; to: "elo" };

export type Painting = { src: string; width: number; height: number; alt: string } & PaintingFacts;

/** What the legend says of each painting. The names stay in Portuguese in both languages. */
type PaintingFacts = { name: string; year: string; technique: string };

export type Profile = {
  title: string;
  detail: string;
  metaDescription: string;
  /** From two on, they run in a continuous strip. The same ones, in the same order, in both languages. */
  paintings: {
    label: string;
    legend: { title: string; picture: string; name: string; year: string; technique: string };
    items: readonly Painting[];
  };
  /** Each paragraph is text with the odd link in it. */
  paragraphs: readonly (readonly (string | Linked)[])[];
  work: { title: string; note: string };
  contacts: { title: string };
};

export const profilePt: Profile = {
  title: "João Leite.",
  detail: "Product designer em Coimbra.",
  metaDescription:
    "Biografia de João Leite, product designer em Coimbra: product design, UX research, identidade visual, fotografia e pintura.",
  paintings: {
    label: "Pinturas",
    legend: {
      title: "Legenda das imagens",
      picture: "Imagem",
      name: "Nome",
      year: "Ano",
      technique: "Técnica",
    },
    items: [
      {
        src: "/images/about/orfeonista.webp",
        width: 1728,
        height: 2302,
        alt: "Orfeonista de perfil, com o rosto em ocre e branco sobre fundo negro, laço e peitilho claro.",
        name: "Orfeonista",
        year: "2015",
        technique: "Óleo",
      },
      {
        src: "/images/about/me-tio.webp",
        width: 900,
        height: 1261,
        alt: "Homem de bigode branco, de olhos fechados e camisola verde, sobre fundo verde e ocre.",
        name: "Mê tio",
        year: "2025",
        technique: "Óleo",
      },
      {
        src: "/images/about/bacalhau-a-bras.webp",
        width: 900,
        height: 1314,
        alt: "Figura de casaco escuro a cozinhar numa frigideira, com o mar agitado por trás.",
        name: "Bacalhau à Brás",
        year: "2026",
        technique: "Óleo",
      },
      {
        src: "/images/about/ceifeira.webp",
        width: 900,
        height: 1261,
        alt: "Ceifeira de chapéu e lenço, com um molho de trigo e uma foice, num campo dourado.",
        name: "Ceifeira",
        year: "2025",
        technique: "Óleo",
      },
    ],
  },
  paragraphs: [
    [
      "João Leite é product designer e designer gráfico em Coimbra, onde tem o Urso-Parvo Studio. O seu trabalho passa pelo produto digital, pela UX research e pela identidade visual.",
    ],
    [
      "Fez grande parte do percurso em software que as pessoas usam porque o trabalho ou a vida a isso obrigam, com o BMW Group, a Mercedes-Benz.io, a Talkdesk e a Segurança Social. É também o criador do ",
      { text: "elo", to: "elo" },
      ", uma plataforma de marcações sem comissões para quem trabalha por conta própria, que desenhou, construiu e continua a gerir.",
    ],
    [
      "Em identidade visual, projectou a marca do Politécnico de Coimbra, entre as de muitas outras instituições. Para os 135 anos do Orfeon Académico de Coimbra, o mais antigo coro do país em actividade, fez o cartaz à mão: é o orfeonista que se vê nesta página.",
    ],
    [
      "A fotografia é a outra metade do seu trabalho. Fotografa sobretudo na rua, e também em festas populares, atraído pelos dias comuns e pelos lugares com muita memória. As fotografias estão em joaoleite.com.",
    ],
    [
      "Pinta, cozinha e gosta de rugby e de boxe. Tem ainda pelo FC Porto um amor frenético que, por agora, não é mais do que um hobby.",
    ],
  ],
  work: { title: "Trabalho", note: "Os casos feitos para clientes são anónimos." },
  contacts: { title: "Contactos" },
};

export const profileEn: Profile = {
  title: "João Leite.",
  detail: "Product designer in Coimbra, Portugal.",
  metaDescription:
    "Biography of João Leite, a product designer in Coimbra, Portugal: product design, UX research, visual identity, photography and painting.",
  paintings: {
    label: "Paintings",
    legend: {
      title: "About the pictures",
      picture: "Picture",
      name: "Name",
      year: "Year",
      technique: "Technique",
    },
    items: [
      {
        src: "/images/about/orfeonista.webp",
        width: 1728,
        height: 2302,
        alt: "A chorister in profile, the face in ochre and white against a black background, with a bow tie and a pale shirt front.",
        name: "Orfeonista",
        year: "2015",
        technique: "Oil",
      },
      {
        src: "/images/about/me-tio.webp",
        width: 900,
        height: 1261,
        alt: "A man with a white moustache, eyes closed, in a green jumper against a green and ochre background.",
        name: "Mê tio",
        year: "2025",
        technique: "Oil",
      },
      {
        src: "/images/about/bacalhau-a-bras.webp",
        width: 900,
        height: 1314,
        alt: "A figure in a dark coat cooking in a frying pan, with a rough sea behind.",
        name: "Bacalhau à Brás",
        year: "2026",
        technique: "Oil",
      },
      {
        src: "/images/about/ceifeira.webp",
        width: 900,
        height: 1261,
        alt: "A woman harvesting, in a hat and headscarf, with a sheaf of wheat and a sickle in a golden field.",
        name: "Ceifeira",
        year: "2025",
        technique: "Oil",
      },
    ],
  },
  paragraphs: [
    [
      "João Leite is a product and visual designer based in Coimbra, Portugal, where he runs Urso-Parvo Studio. His work covers digital products, UX research and visual identity.",
    ],
    [
      "Much of his career has been spent on software that people use because their job or their circumstances require it, with BMW Group, Mercedes-Benz.io, Talkdesk and Portugal’s Social Security. He is also the creator of ",
      { text: "elo", to: "elo" },
      ", a commission-free booking platform for people who work for themselves, which he designed, built and continues to run.",
    ],
    [
      "In visual identity, he designed the brand of the Polytechnic of Coimbra, among those of many other institutions. For the 135th anniversary of the Orfeon Académico de Coimbra, the oldest active choir in Portugal, he made the poster by hand: it is the chorister on this page.",
    ],
    [
      "Photography is the other half of his work. He photographs mainly in the street, and at local festivals too, drawn to ordinary days and to places with a long memory. The photographs are at joaoleite.com.",
    ],
    [
      "He paints, cooks, and likes rugby and boxing. He also has a frantic love for FC Porto which, for now, is no more than a hobby.",
    ],
  ],
  work: { title: "Work", note: "The cases made for clients are anonymous." },
  contacts: { title: "Contacts" },
};
