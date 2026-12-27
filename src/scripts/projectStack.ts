import { onScroll } from './frame';

/** Même condition que la feuille de style de Projects.astro */
const PINNED = '(min-width: 1100px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';

/** Marque un temps d'arrêt sur chaque dossier, puis passe au suivant en douceur. */
function settle(value: number): number {
  const base = Math.floor(value);
  const t = Math.min(1, Math.max(0, (value - base - 0.2) / 0.6));
  return base + t * t * (3 - 2 * t);
}

/** Pile de dossiers : la position de défilement détermine le projet actif, dans les deux sens. */
export function initProjectStack() {
  const stack = document.querySelector<HTMLElement>('[data-stack]');
  if (!stack) return;
  const cards = [...stack.querySelectorAll<HTMLElement>('[data-stack-card]')];
  const entries = [...stack.querySelectorAll<HTMLElement>('[data-stack-entry]')];
  const count = stack.querySelector<HTMLElement>('[data-stack-count]');
  const pinned = window.matchMedia(PINNED);
  const last = cards.length - 1;
  if (last < 1) return;

  const travel = () => stack.offsetHeight - window.innerHeight;
  let active = -1;
  let previous = -1;

  const setActive = (index: number) => {
    if (index === active) return;
    active = index;
    cards.forEach((card, i) => card.classList.toggle('is-active', i === index));
    entries.forEach((entry, i) => {
      entry.classList.toggle('is-active', i === index);
      entry.classList.toggle('is-seen', i < index);
      const name = entry.querySelector('button');
      if (i === index) name?.setAttribute('aria-current', 'true');
      else name?.removeAttribute('aria-current');
    });
    if (count) count.textContent = String(index + 1).padStart(2, '0');
  };

  const update = () => {
    if (!pinned.matches) return;
    const progress = Math.min(1, Math.max(0, -stack.getBoundingClientRect().top / travel())) * last;
    if (progress === previous) return;
    previous = progress;
    const position = settle(progress);
    cards.forEach((card, i) => {
      const d = i - position;
      const far = Math.min(1, Math.abs(d));
      card.style.setProperty('--d', d.toFixed(4));
      card.style.setProperty('--near', Math.max(-1, Math.min(1, d)).toFixed(4));
      card.style.setProperty('--far', far.toFixed(4));
      card.style.setProperty('--opacity', (Math.abs(d) <= 1 ? 1 - far * 0.55 : Math.max(0, 0.45 * (2 - Math.abs(d)))).toFixed(4));
    });
    // Légère courbe : le décalage augmente avec la distance au projet actif
    entries.forEach((entry, i) => entry.style.setProperty('--x', `${Math.min(96, (i - position) ** 2 * 9).toFixed(1)}px`));
    setActive(Math.round(position));
  };

  const goTo = (index: number, behavior: ScrollBehavior) => {
    const top = stack.getBoundingClientRect().top + window.scrollY + (index / last) * travel();
    window.scrollTo({ top, behavior });
  };

  entries.forEach((entry, i) => entry.querySelector('button')?.addEventListener('click', () => goTo(i, 'smooth')));
  // Au clavier, le dossier qui reçoit le focus devient le dossier actif
  cards.forEach((card, i) => card.addEventListener('focusin', () => {
    if (pinned.matches && i !== active) goTo(i, 'instant');
  }));

  pinned.addEventListener('change', () => { previous = -1; update(); });
  onScroll(update);
}
