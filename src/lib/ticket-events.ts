export const ticketEvents = {
  posadacasaluma: {
    name: "Posada Casa Luma", admission: 20000, fee: 2500, capacity: 200,
    date: "12 diciembre 2026 · 7 PM", fullDate: "Sábado 12 de diciembre de 2026",
    time: "7:00 PM", timezone: "Ciudad de México", venue: "Casa Luma",
    address: "Tonalá 145, Roma Norte, Ciudad de México",
    lineup: "DJ Rash / DJ Yabusshi", experience: "Piñata, sorpresas, música y baile",
    accent: "#d6b65f",
  },
  festivalsimbiosis: {
    name: "Festival Simbiosis", admission: 15000, fee: 2500, capacity: 200,
    date: "18 diciembre 2026 · 9 PM", fullDate: "Viernes 18 de diciembre de 2026",
    time: "9:00 PM", timezone: "Ciudad de México", venue: "Casa Luma",
    address: "Tonalá 145, Roma Norte, Ciudad de México",
    lineup: "The Second Nature / Fiquet / Zord-On", experience: "Rock, post folk y jazz fusión",
    accent: "#81f4f2",
  },
} as const;

export type TicketEvent = keyof typeof ticketEvents;
export const ticketPaymentLinks: Record<TicketEvent, string> = {
  posadacasaluma: "https://buy.stripe.com/dRm4grgVE56l76HaKw83C00",
  festivalsimbiosis: "https://buy.stripe.com/9B600beNw0Q52Qrf0M83C01",
};
export const ticketPaymentLinkIds: Record<TicketEvent, string> = {
  posadacasaluma: "plink_1UhXyj1hsgx8g6DfJsDPIZ6u",
  festivalsimbiosis: "plink_1UhXys1hsgx8g6DfX7oyK5SR",
};

export function isTicketEvent(value: unknown): value is TicketEvent {
  return typeof value === "string" && Object.hasOwn(ticketEvents, value);
}
