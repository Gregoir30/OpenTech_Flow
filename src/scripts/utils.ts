/** Numéro WhatsApp et adresse email publics (pas de secret côté client) */
export const WHATSAPP = '22890416117';
export const EMAIL = 'contact@gregoirservices.tg';

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Nettoie une saisie : supprime les caractères de contrôle, normalise les espaces, limite la longueur */
export function clean(value: string, max: number): string {
  return value
    .normalize('NFC')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
    .slice(0, max);
}

export const isEmail = (v: string) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i.test(v);

export const formatFCFA = (n: number) => `${Math.round(n).toLocaleString('fr-FR').replace(/[  ]/g, ' ')} FCFA`;

export function openWhatsApp(text: string) {
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  const win = window.open(url, '_blank', 'noopener');
  if (!win) window.location.href = url;
}

/** Suivi des conversions : événements poussés dans dataLayer, prêts pour Google Tag Manager */
type Params = Record<string, string | number | undefined>;
declare global { interface Window { dataLayer?: Array<Record<string, unknown>> } }
export function track(event: string, params: Params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
