/** Fonction pure, testée dans tests/estimate.test.ts */
/** Calcul : (prix de base + options) x coefficient d'urgence ; délai réduit de 25 % en express (minimum 3 jours) */
export function computeEstimate(base: number, baseDays: number, addons: { price: number; days: number }[], mult: number) {
  const price = Math.round((base + addons.reduce((s, a) => s + a.price, 0)) * mult);
  let days = baseDays + addons.reduce((s, a) => s + a.days, 0);
  if (mult > 1) days = Math.max(3, Math.round(days * 0.75));
  return { price, days, daysMax: days + 3 };
}
