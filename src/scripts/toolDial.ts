import { onFrame } from './frame';

const MOTION = '(prefers-reduced-motion: no-preference)';
const DESKTOP = '(min-width: 1100px)';
/** Décalages (en pixels) qui rendent la position des logos légèrement irrégulière */
const JITTER = [[0, 6], [12, -8], [-6, 10], [8, -4], [-4, 8], [6, 6], [-10, -6], [8, 8], [0, -8], [-8, 6], [10, -8], [-6, 4], [4, -6], [-8, -8], [6, 10], [-10, -4]];
const OUTER = 10; // logos sur l'anneau extérieur (mobile)

/** Cadran des outils : ellipse d'aiguilles orientées vers le pointeur (desktop), deux anneaux (mobile). */
export function initToolDial() {
  const dial = document.querySelector<HTMLElement>('[data-dial]');
  if (!dial || !('IntersectionObserver' in window)) return;
  const tools = [...dial.querySelectorAll<HTMLElement>('[data-tool]')];
  const needles = [...dial.querySelectorAll<SVGGElement>('[data-needle]')];
  const name = document.querySelector<HTMLElement>('[data-dial-name]');
  const meta = document.querySelector<HTMLElement>('[data-dial-meta]');
  const pause = document.querySelector<HTMLButtonElement>('[data-dial-pause]');
  const motion = window.matchMedia(MOTION);
  const desktop = window.matchMedia(DESKTOP);
  const total = tools.length;

  // Position et angle de repos de chaque aiguille ; angle courant pour l'inertie
  const state = tools.map((_, i) => ({ x: 0, y: 0, rest: (i / total) * 360 - 90, angle: (i / total) * 360 - 90 }));
  let pointer: { x: number; y: number } | null = null;
  let stop: (() => void) | null = null;
  let visible = false;

  const draw = (i: number) => needles[i].setAttribute('transform', `translate(${state[i].x.toFixed(1)} ${state[i].y.toFixed(1)}) rotate(${state[i].angle.toFixed(2)})`);

  const layout = () => {
    const { width, height } = dial.getBoundingClientRect();
    tools.forEach((tool, i) => {
      const t = ((i / total) * 360 - 90) * (Math.PI / 180);
      const [jx, jy] = JITTER[i % JITTER.length];
      tool.style.setProperty('--x', `${(Math.cos(t) * (width / 2 - 56) + jx).toFixed(1)}px`);
      tool.style.setProperty('--y', `${(Math.sin(t) * (height / 2 - 52) + jy).toFixed(1)}px`);
      tool.style.setProperty('--a', `${i < OUTER ? (i / OUTER) * 360 : ((i - OUTER) / (total - OUTER)) * 360 + 15}deg`);
      tool.style.setProperty('--delay', `${i * 50}ms`);
      needles[i].style.setProperty('--delay', `${i * 50}ms`);
      state[i].x = width / 2 + Math.cos(t) * width * 0.32;
      state[i].y = height / 2 + Math.sin(t) * (height / 2 - 172); // l'aiguille s'arrête avant le nom du logo
      // Au repos, l'aiguille prolonge le rayon de l'ellipse
      state[i].rest = Math.atan2(Math.sin(t) * height, Math.cos(t) * width) * (180 / Math.PI);
      if (!stop) state[i].angle = state[i].rest;
      draw(i);
    });
  };

  const step = () => {
    let moving = false;
    state.forEach((s, i) => {
      const target = pointer ? Math.atan2(pointer.y - s.y, pointer.x - s.x) * (180 / Math.PI) : s.rest;
      const delta = ((((target - s.angle) % 360) + 540) % 360) - 180;
      if (Math.abs(delta) < 0.1) return;
      s.angle += delta * 0.1;
      moving = true;
      draw(i);
    });
    if (!moving) halt();
  };
  const halt = () => { stop?.(); stop = null; };
  const wake = () => { if (!stop && visible && motion.matches && desktop.matches) stop = onFrame(step); };

  dial.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const box = dial.getBoundingClientRect();
    pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
    wake();
  });
  dial.addEventListener('pointerleave', () => { pointer = null; wake(); });

  tools.forEach((tool) => tool.querySelector('button')?.addEventListener('click', () => {
    tools.forEach((other) => {
      other.classList.toggle('is-selected', other === tool);
      other.querySelector('button')?.setAttribute('aria-pressed', String(other === tool));
    });
    if (name) name.textContent = tool.querySelector('[data-tool-name]')?.textContent ?? '';
    if (meta) meta.textContent = tool.querySelector('[data-tool-meta]')?.textContent ?? '';
  }));

  pause?.addEventListener('click', () => {
    pause.classList.toggle('is-paused', dial.classList.toggle('is-paused'));
  });

  layout();
  new ResizeObserver(layout).observe(dial);
  // Réversible : l'entrée se rejoue quand le cadran a quitté l'écran
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (entry.intersectionRatio >= 0.3) dial.classList.add('is-in');
    else if (!visible) { dial.classList.remove('is-in'); halt(); }
  }, { threshold: [0, 0.3] }).observe(dial);
}
