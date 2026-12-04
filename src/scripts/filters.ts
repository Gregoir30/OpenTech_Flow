import { track } from './utils';

export function initFilters() {
  const group = document.querySelector<HTMLElement>('[data-filters]');
  const cards = document.querySelectorAll<HTMLElement>('[data-projects] [data-category]');
  const status = document.querySelector<HTMLElement>('[data-filter-status]');
  if (!group) return;
  group.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-filter]');
    if (!btn) return;
    const filter = btn.dataset.filter!;
    group.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    let shown = 0;
    cards.forEach((c) => {
      const visible = filter === 'all' || c.dataset.category === filter;
      c.hidden = !visible;
      if (visible) { shown++; c.classList.add('is-visible'); }
    });
    if (status) status.textContent = `${shown} réalisation${shown > 1 ? 's' : ''} affichée${shown > 1 ? 's' : ''}`;
    track('portfolio_filter', { filter });
  });
}
