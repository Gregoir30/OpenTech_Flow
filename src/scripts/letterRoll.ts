import { onScroll } from './frame';
import { prefersReducedMotion } from './utils';

const AUTO_DELAY = 2500;
const ROLL_DURATION = 1000; // 700 ms par lettre et 35 ms de décalage entre deux lettres

/** Hero : roulement des lettres entre les deux mots, puis sortie au défilement. */
export function initLetterRoll() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const words = [...hero.querySelectorAll<HTMLElement>('[data-word]')];
  const buttons = [...hero.querySelectorAll<HTMLButtonElement>('[data-switch-to]')];
  const timers = new Map<HTMLElement, number>();
  let auto = 0;

  const show = (id: string) => {
    const next = words.find((w) => w.dataset.word === id);
    const current = words.find((w) => w.classList.contains('is-current'));
    if (!next || next === current) return;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.switchTo === id)));
    window.clearTimeout(timers.get(next));
    next.classList.remove('is-leaving');
    next.classList.add('is-current');
    if (!current) return;
    current.classList.remove('is-current');
    current.classList.add('is-leaving');
    timers.set(current, window.setTimeout(() => current.classList.remove('is-leaving'), ROLL_DURATION));
  };

  buttons.forEach((b) => b.addEventListener('click', () => {
    window.clearTimeout(auto);
    show(b.dataset.switchTo!);
  }));

  if (prefersReducedMotion()) return;

  // Un seul changement automatique, sauf si le visiteur a déjà choisi ou quitté le hero
  const plan = () => {
    auto = window.setTimeout(() => {
      if (window.scrollY < window.innerHeight * 0.5) show(words[1]?.dataset.word ?? '');
    }, AUTO_DELAY);
  };
  if (document.readyState === 'complete') plan();
  else window.addEventListener('load', plan, { once: true });

  // Sortie : le mot monte plus vite que la page, le portrait suit à 0,85 fois sa vitesse
  let last = -1;
  onScroll(() => {
    const exit = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
    if (exit === last) return;
    last = exit;
    hero.style.setProperty('--exit', exit.toFixed(4));
  });
}
