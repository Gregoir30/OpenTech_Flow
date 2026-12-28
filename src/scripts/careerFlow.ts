import { onScroll } from './frame';

/** Même condition que la feuille de style de CareerFlow.astro */
const PINNED = '(min-width: 1100px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)';

/** Parcours : une étape par expérience, choisie par le défilement (desktop) ou par les onglets (mobile). */
export function initCareerFlow() {
  const flow = document.querySelector<HTMLElement>('[data-flow]');
  if (!flow) return;
  const steps = [...flow.querySelectorAll<HTMLElement>('[data-flow-step]')];
  const tabs = [...flow.querySelectorAll<HTMLButtonElement>('[data-flow-tab]')];
  const lines = [...flow.querySelectorAll<SVGPathElement>('[data-flow-line]')];
  const count = flow.querySelector<HTMLElement>('[data-flow-count]');
  const pinned = window.matchMedia(PINNED);
  let active = 0;
  let previous = -1;

  const setActive = (index: number) => {
    if (index === active) return;
    active = index;
    steps.forEach((step, i) => {
      step.classList.toggle('is-active', i === index);
      step.classList.toggle('is-past', i < index);
    });
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
    if (count) count.textContent = String(index + 1).padStart(2, '0');
    // Les courbes se redessinent vers la nouvelle étape
    if (pinned.matches) {
      lines.forEach((line) => line.animate(
        [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
        { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      ));
    }
  };

  tabs.forEach((tab, i) => tab.addEventListener('click', () => setActive(i)));

  onScroll(() => {
    if (!pinned.matches) return;
    const travel = flow.offsetHeight - window.innerHeight;
    const progress = Math.min(1, Math.max(0, -flow.getBoundingClientRect().top / travel));
    if (progress === previous) return;
    previous = progress;
    flow.style.setProperty('--flow', progress.toFixed(4));
    setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
  });
}
