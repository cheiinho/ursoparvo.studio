import type { Estimate } from "./case";
import { dataset } from "./intraday/dataset";

/**
 * Sums for what the projects never measured. Every input is an assumption made for this
 * site, unless its label says where it comes from. None of them is a result of a project.
 */
export const ASSUMED = {
  carpool: { people: 4, months: [6, 12] },
  desks: { desks: 80, noShow: 10 },
  gallery: { countries: 79, ownDays: 5, sharedDays: 60, adoptDays: 1 },
  intraday: { minutes: 5, occupancy: 85 },
  kiosk: { products: 3, choose: 10, pay: 20, deliver: 8 },
} as const;

const { carpool, desks, gallery, intraday, kiosk } = ASSUMED;

const hour = dataset.quarters.filter(
  ({ time }) => time >= dataset.affected.start && time < dataset.affected.end,
);
const extraContacts = hour.reduce((sum, q) => sum + (q.actual ?? 0) - q.previous, 0);
const apart = kiosk.products * (kiosk.choose + kiosk.pay + kiosk.deliver);
const together = kiosk.products * (kiosk.choose + kiosk.deliver) + kiosk.pay;

export const RESULTS = {
  carpool: carpool.months.map((months) => months * carpool.people),
  desks: (desks.desks * desks.noShow) / 100,
  gallery: {
    own: gallery.countries * gallery.ownDays,
    shared: gallery.sharedDays + gallery.countries * gallery.adoptDays,
  },
  intraday: {
    extraContacts,
    people: Math.ceil((extraContacts * intraday.minutes) / 60 / (intraday.occupancy / 100)),
  },
  kiosk: { apart, together, saved: apart - together },
};

const PT = {
  tag: "Estimativa",
  note: "Conta feita para esta página, a partir de hipóteses. Não é um resultado do projecto.",
  assumptionsLabel: "Hipóteses",
};
const EN = {
  tag: "Estimate",
  note: "Worked out for this page, from assumptions. It is not a result of the project.",
  assumptionsLabel: "Assumptions",
};

type CaseName = keyof typeof ASSUMED;

export const ESTIMATES: Record<CaseName, { pt: Estimate; en: Estimate }> = {
  carpool: {
    pt: {
      ...PT,
      title: "Quanto trabalho pedia a plataforma?",
      assumptions: [
        { label: "Equipa", value: `${carpool.people} pessoas` },
        { label: "Duração, o prazo do caso", value: `${carpool.months.join(" a ")} meses` },
      ],
      value: `${RESULTS.carpool.join(" a ")} meses`,
      result: "de trabalho de uma pessoa, para continuar com os mesmos carros.",
    },
    en: {
      ...EN,
      title: "How much work would the platform take?",
      assumptions: [
        { label: "Team", value: `${carpool.people} people` },
        { label: "Duration, the time frame in the case", value: `${carpool.months.join(" to ")} months` },
      ],
      value: `${RESULTS.carpool.join(" to ")} months`,
      result: "of one person's work, to end up with the same cars.",
    },
  },
  desks: {
    pt: {
      ...PT,
      title: "Quantos lugares ficam vazios num piso cheio?",
      assumptions: [
        { label: "Secretárias no piso, todas reservadas", value: `${desks.desks}` },
        { label: "Reservas sem entrada", value: `${desks.noShow}%` },
      ],
      value: `${RESULTS.desks} lugares`,
      result: "por dia, que se podiam oferecer a quem encontrou o piso cheio.",
    },
    en: {
      ...EN,
      title: "How many desks stay empty on a full floor?",
      assumptions: [
        { label: "Desks on the floor, all booked", value: `${desks.desks}` },
        { label: "Bookings with no check-in", value: `${desks.noShow}%` },
      ],
      value: `${RESULTS.desks} desks`,
      result: "a day, which could go to people who found the floor full.",
    },
  },
  gallery: {
    pt: {
      ...PT,
      title: "Quanto trabalho evita uma só galeria?",
      assumptions: [
        { label: "Países, o número do caso", value: `${gallery.countries}` },
        { label: "Uma galeria própria, por país", value: `${gallery.ownDays} dias` },
        { label: "A galeria comum, uma vez", value: `${gallery.sharedDays} dias` },
        { label: "Adoptar a comum, por país", value: `${gallery.adoptDays} dia` },
      ],
      value: `${RESULTS.gallery.shared} dias`,
      result: `de trabalho, em vez de ${RESULTS.gallery.own}, se todos os países a adoptassem.`,
    },
    en: {
      ...EN,
      title: "How much work does a single gallery avoid?",
      assumptions: [
        { label: "Countries, the figure in the case", value: `${gallery.countries}` },
        { label: "A gallery of their own, per country", value: `${gallery.ownDays} days` },
        { label: "The shared gallery, once", value: `${gallery.sharedDays} days` },
        { label: "Adopting the shared one, per country", value: `${gallery.adoptDays} day` },
      ],
      value: `${RESULTS.gallery.shared} days`,
      result: `of work, instead of ${RESULTS.gallery.own}, if every country adopted it.`,
    },
  },
  intraday: {
    pt: {
      ...PT,
      title: "Quantas pessoas pede a hora que mudou?",
      assumptions: [
        { label: "Contactos a mais, no exemplo desta página", value: `${extraContacts}` },
        { label: "Duração de cada contacto", value: `${intraday.minutes} minutos` },
        { label: "Tempo ocupado de cada pessoa", value: `${intraday.occupancy}%` },
      ],
      value: `${RESULTS.intraday.people} pessoas`,
      result: "a mais, entre as 10:00 e as 11:00. É o que o planeador tem de decidir depois do aviso.",
    },
    en: {
      ...EN,
      title: "How many people does the changed hour need?",
      assumptions: [
        { label: "Extra contacts, in the example on this page", value: `${extraContacts}` },
        { label: "Length of each contact", value: `${intraday.minutes} minutes` },
        { label: "Busy time of each person", value: `${intraday.occupancy}%` },
      ],
      value: `${RESULTS.intraday.people} people`,
      result: "more, between 10:00 and 11:00. That is what the planner has to decide after the notice.",
    },
  },
  kiosk: {
    pt: {
      ...PT,
      title: "Quanto tempo poupa um só pagamento?",
      assumptions: [
        { label: "Produtos na compra", value: `${kiosk.products}` },
        { label: "Escolher cada um", value: `${kiosk.choose} segundos` },
        { label: "Cada pagamento", value: `${kiosk.pay} segundos` },
        { label: "Entregar cada um", value: `${kiosk.deliver} segundos` },
      ],
      value: `${RESULTS.kiosk.saved} segundos`,
      result: `por compra: ${together} com o cesto, em vez de ${apart} a pagar um a um.`,
    },
    en: {
      ...EN,
      title: "How much time does a single payment save?",
      assumptions: [
        { label: "Products bought", value: `${kiosk.products}` },
        { label: "Choosing each one", value: `${kiosk.choose} seconds` },
        { label: "Each payment", value: `${kiosk.pay} seconds` },
        { label: "Delivering each one", value: `${kiosk.deliver} seconds` },
      ],
      value: `${RESULTS.kiosk.saved} seconds`,
      result: `per purchase: ${together} with the basket, instead of ${apart} paying one by one.`,
    },
  },
};
