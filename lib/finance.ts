/** Mensualité indicative d’un crédit auto classique : taux annuel fixe indicatif, 60 mois, sans apport ni assurance. */
export const FINANCE = { rate: 0.069, months: 60, min: 3000 }

export function monthly(price: number, months = FINANCE.months, rate = FINANCE.rate) {
  if (price < FINANCE.min) return 0
  const r = rate / 12
  return Math.round((price * r) / (1 - Math.pow(1 + r, -months)))
}
