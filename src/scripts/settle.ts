/**
 * Accueil : les sections sous la ligne de flottaison attendent leur mise en page (content-visibility,
 * voir index.astro). Elles sont ensuite mises en page une par une, en tâches courtes.
 * Un lien d'ancre les termine toutes d'abord : la position d'arrivée reste exacte.
 */
const sections = () => [...document.querySelectorAll<HTMLElement>('main > section, .site-footer')];

function settle(section: HTMLElement) {
  if (section.classList.contains('is-settled')) return;
  section.classList.add('is-settled');
  void section.offsetHeight; // mise en page immédiate, dans cette tâche seulement
}

export function initSettle(): (() => void)[] {
  const all = () => sections().forEach((s) => s.classList.add('is-settled'));
  if (location.hash.length > 1) all();
  // En phase de capture : avant que le navigateur ne calcule la destination
  document.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a[href*="#"], [data-stack-entry] button')) all();
  }, true);
  document.addEventListener('keydown', all, { once: true });
  return sections().map((s) => () => settle(s));
}
