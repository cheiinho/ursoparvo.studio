import type { Lang } from "@/lib/i18n";

/**
 * What each specialist word means, in one or two sentences. The text of a case calls a word
 * with `[[id|visible text]]`, once, where it first appears. See `marks.ts`.
 */
type Entry = Record<Lang, string>;

export const GLOSSARY = {
  "ux-research": {
    pt: "Estudo das pessoas que usam um produto: o que precisam, o que fazem e onde têm dificuldades.",
    en: "Studying the people who use a product: what they need, what they do and where they struggle.",
  },
  "product-design": {
    pt: "Definir como um produto digital funciona e como se apresenta, do problema ao ecrã.",
    en: "Defining how a digital product works and looks, from the problem to the screen.",
  },
  "service-design": {
    pt: "Desenhar um serviço completo, incluindo o que acontece fora do ecrã.",
    en: "Designing a whole service, including what happens away from the screen.",
  },
  "ui-design": {
    pt: "Desenho dos ecrãs: disposição, texto, cor, botões e estados.",
    en: "Designing the screens: layout, text, colour, buttons and states.",
  },
  "design-system": {
    pt: "Conjunto de componentes e regras que várias equipas usam para fazer ecrãs coerentes.",
    en: "A set of components and rules that several teams use to make consistent screens.",
  },
  "contextual-inquiry": {
    pt: "Observar e entrevistar pessoas no local onde trabalham, enquanto fazem a tarefa.",
    en: "Observing and interviewing people where they work, while they do the task.",
  },
  "heuristic-evaluation": {
    pt: "Revisão de uma interface por especialistas, com base numa lista de princípios de usabilidade.",
    en: "A review of an interface by specialists, against a list of usability principles.",
  },
  persona: {
    pt: "Perfil que resume um grupo de utilizadores com necessidades semelhantes.",
    en: "A profile that sums up a group of users with similar needs.",
  },
  "mental-model": {
    pt: "A ideia que uma pessoa tem de como uma coisa funciona, antes de a usar.",
    en: "The idea a person has of how something works, before using it.",
  },
  "edge-case": {
    pt: "Situação pouco frequente que o produto também tem de resolver.",
    en: "A less common situation that the product also has to deal with.",
  },
  "high-fidelity": {
    pt: "Protótipo com aspecto e comportamento próximos do produto final.",
    en: "A prototype that looks and behaves much like the final product.",
  },
  wireframe: {
    pt: "Desenho simples de um ecrã, só com a estrutura e sem a marca.",
    en: "A simple drawing of a screen, showing the structure without the brand.",
  },
  tile: {
    pt: "Um bloco da galeria: uma imagem ou um vídeo, com texto opcional.",
    en: "One block of the gallery: an image or a video, with optional text.",
  },
  overline: {
    pt: "Linha curta por cima do título, que indica o tema.",
    en: "A short line above the headline that gives the topic.",
  },
  "focal-point": {
    pt: "A parte da imagem que tem de continuar visível quando ela é cortada.",
    en: "The part of an image that must stay visible when it is cropped.",
  },
  cms: {
    pt: "Programa onde as equipas criam e publicam as páginas de um site.",
    en: "Software that teams use to create and publish the pages of a site.",
  },
  "contact-centre": {
    pt: "Serviço que atende clientes por telefone, chat ou email.",
    en: "A service that deals with customers by phone, chat or email.",
  },
  queue: {
    pt: "Grupo de contactos do mesmo tipo, à espera de quem os atenda.",
    en: "A group of contacts of the same kind, waiting to be answered.",
  },
  reforecast: {
    pt: "Nova previsão, feita durante o dia, que substitui a anterior.",
    en: "A new forecast, made during the day, that replaces the previous one.",
  },
  baseline: {
    pt: "Valor original que serve de comparação.",
    en: "The original value used for comparison.",
  },
  "feature-flag": {
    pt: "Opção que permite ligar uma função só para alguns clientes.",
    en: "A setting that turns a feature on for some customers only.",
  },
  "back-office": {
    pt: "Ferramenta interna onde o operador gere preços, produtos e ecrãs.",
    en: "The internal tool where the operator manages prices, products and screens.",
  },
  wcag: {
    pt: "Normas internacionais de acessibilidade na web. O nível AA é o mais usado como requisito.",
    en: "International web accessibility guidelines. Level AA is the one most often required.",
  },
  "mb-way": {
    pt: "Aplicação portuguesa para pagar com o telemóvel.",
    en: "A Portuguese app for paying by phone.",
  },
  commit: {
    pt: "Uma alteração guardada no código.",
    en: "A change saved in the code.",
  },
  "ev-research": {
    pt: "Vem de entrevistas, observação ou análise feitas no projecto.",
    en: "Comes from interviews, observation or analysis done in the project.",
  },
  "ev-measured": {
    pt: "Foi contado ou medido, e o método está explicado na página.",
    en: "It was counted or measured, and the method is explained on the page.",
  },
  "ev-requirement": {
    pt: "Está escrito nos requisitos do projecto.",
    en: "It is written in the project requirements.",
  },
  "ev-context": {
    pt: "Informação conhecida no projecto, mas não medida na pesquisa.",
    en: "Known within the project, but not measured in the research.",
  },
  "ev-inference": {
    pt: "Conclusão tirada a partir da informação disponível.",
    en: "A conclusion drawn from the information available.",
  },
  "ev-reconstruction": {
    pt: "Ecrã refeito para este site a partir do trabalho original.",
    en: "A screen rebuilt for this site from the original work.",
  },
  "ev-exploration": {
    pt: "Proposta que não foi testada nem usada no produto.",
    en: "A proposal that was not tested or used in the product.",
  },
} as const satisfies Record<string, Entry>;

export type TermId = keyof typeof GLOSSARY;
