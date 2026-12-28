import { onScroll } from './frame';

const DESKTOP = '(min-width: 1100px)';

export function initNav() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!header || !nav) return;
  initMenu(header, nav);
  initActiveLink(header, nav);
  document.querySelector('[data-back-top]')?.addEventListener('click', () => {
    header.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true });
  });
}

/** Menu mobile plein écran : focus piégé, fermeture avec Échap, focus rendu au bouton. */
function initMenu(header: HTMLElement, nav: HTMLElement) {
  const toggle = header.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const label = header.querySelector<HTMLElement>('[data-nav-label]');
  if (!toggle) return;
  const outside = document.querySelectorAll<HTMLElement>('main, .site-footer, .fab, .skip-link');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('menu-open', open);
    outside.forEach((el) => { el.inert = open; });
    if (label) label.textContent = open ? 'Fermer' : 'Menu';
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  nav.addEventListener('click', (e) => {
    if (isOpen() && (e.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') {
      setOpen(false);
      toggle.focus();
    } else if (e.key === 'Tab') {
      const items = [...header.querySelectorAll<HTMLElement>('a[href], button')].filter((el) => el.getClientRects().length);
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    }
  });
  window.matchMedia(DESKTOP).addEventListener('change', (m) => { if (m.matches && isOpen()) setOpen(false); });
}

/** Lien actif selon la section visible ; la pilule noire glisse vers lui. */
function initActiveLink(header: HTMLElement, nav: HTMLElement) {
  const list = nav.querySelector<HTMLElement>('.nav__list');
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('.nav__link')];
  const byPosition = (a: Node, b: Node) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  const onHome = links.every((a) => a.getAttribute('href')?.startsWith('#'));
  const targets = onHome
    ? links
      .map((link) => ({ link, section: document.querySelector<HTMLElement>(link.hash) }))
      .filter((t): t is { link: HTMLAnchorElement; section: HTMLElement } => t.section !== null)
      .sort((a, b) => byPosition(a.section, b.section))
    : [];

  let active = links.find((a) => a.hasAttribute('aria-current'));

  const movePill = () => {
    if (!list || !active) return;
    list.style.setProperty('--pill-x', `${active.offsetLeft}px`);
    list.style.setProperty('--pill-w', String(active.offsetWidth));
    if (active.offsetWidth && !list.classList.contains('has-pill')) {
      // Première position sans animation
      requestAnimationFrame(() => list.classList.add('has-pill'));
    }
  };

  const setActive = (link: HTMLAnchorElement) => {
    if (link === active) return;
    active?.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    active = link;
    movePill();
  };

  onScroll(() => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    if (!targets.length) return;
    const line = window.innerHeight * 0.45;
    const passed = targets.filter((t) => t.section.getBoundingClientRect().top <= line);
    setActive((passed[passed.length - 1] ?? targets[0]).link);
  });

  movePill();
  document.fonts?.ready.then(movePill);
  window.addEventListener('resize', movePill, { passive: true });
}
