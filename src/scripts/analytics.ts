/** Conteneur Google Tag Manager de Grégoir ; il transmet les mesures à sa propriété Google Analytics. */
const CONTAINER = 'GTM-NTHD3T4S';
const STORAGE_KEY = 'analyticsConsent';
type Choice = 'granted' | 'denied';

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } }

function saved(): Choice | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

/** Charge la mesure d'audience, uniquement après l'accord du visiteur. */
function start() {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  // Google attend l'objet `arguments` lui-même, et non un tableau
  window.gtag = function gtag() { window.dataLayer!.push(arguments); };
  // Publicité et données personnelles : toujours refusées, même après accord
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  window.gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
  window.gtag('js', new Date());
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${CONTAINER}`;
  document.head.append(script);
}

function forgetCookies() {
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((name) => /^_ga/.test(name)).forEach((name) => {
    ['', `; domain=${location.hostname}`, `; domain=.${location.hostname}`].forEach((domain) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    });
  });
}

export function initAnalytics() {
  const banner = document.querySelector<HTMLElement>('[data-consent]');
  if (saved() === 'granted') start();
  if (!banner) return;

  const choose = (choice: Choice) => {
    try { localStorage.setItem(STORAGE_KEY, choice); } catch { /* stockage indisponible : le choix vaut pour cette page */ }
    banner.hidden = true;
    if (choice === 'granted') start();
    else {
      forgetCookies();
      if (window.gtag) location.reload(); // la mesure en cours s'arrête réellement
    }
  };
  banner.querySelectorAll<HTMLButtonElement>('[data-consent-choice]').forEach((button) =>
    button.addEventListener('click', () => choose(button.dataset.consentChoice as Choice)));

  document.querySelectorAll<HTMLButtonElement>('[data-consent-open]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => {
      banner.hidden = false;
      banner.querySelector('button')?.focus();
    });
  });
  if (!saved()) banner.hidden = false;
}
