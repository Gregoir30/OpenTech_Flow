import type { COBEOptions, Globe } from 'cobe';
import { LOME, projector, toPoint } from '../utils/globe';
import { onFrame } from './frame';

const RAD = Math.PI / 180;
const RADIUS = 300 / 620; // rayon du globe, en part de la largeur (identique au dessin fixe)
const TURN = 5000; // un tour complet
const SWAY = 10000; // puis un balancement autour de Lomé
const SWAY_ANGLE = 24;

const LIGHT = { dark: 0, baseColor: [0.84, 0.81, 0.91], glowColor: [0.2, 0.18, 0.26], mapBrightness: 6, diffuse: 1.2 } satisfies Partial<COBEOptions>;
const DARK = { dark: 1, baseColor: [1.7, 1.6, 2.1], glowColor: [0.55, 0.5, 0.68], mapBrightness: 2, diffuse: 1.2 } satisfies Partial<COBEOptions>;

/** Angle de rotation (en degrés) : le départ et l'arrivée de chaque phase se font à vitesse nulle. */
function angleAt(elapsed: number): number {
  const t = elapsed % (TURN + SWAY);
  if (t < TURN) return 180 * (1 - Math.cos((Math.PI * t) / TURN));
  const u = (t - TURN) / SWAY;
  return SWAY_ANGLE * Math.sin(2 * Math.PI * u) * Math.sin(Math.PI * u);
}

function look(): Partial<COBEOptions> {
  const dark = document.documentElement.dataset.theme === 'dark';
  const location: [number, number] = [LOME.lat, LOME.lon];
  return {
    ...(dark ? DARK : LIGHT),
    markers: [
      { location, size: 0.12, color: dark ? [0.1, 0.09, 0.13] : [1, 1, 1] },
      { location, size: 0.075, color: dark ? [0.79, 0.61, 0.83] : [0.48, 0.18, 0.55] },
    ],
  };
}

const hasWebGL = () => {
  const probe = document.createElement('canvas');
  return Boolean(probe.getContext('webgl2') ?? probe.getContext('webgl'));
};

/**
 * Globe en 3D (COBE, WebGL) : il tourne tant qu'il est à l'écran, se fait glisser, et entraîne l'étiquette et les fils de Lomé.
 * Sans WebGL, sans JavaScript ou sans animation, le dessin fixe reste affiché.
 */
export function initGlobe() {
  const root = document.querySelector<HTMLElement>('[data-globe]');
  const canvas = root?.querySelector('canvas');
  if (!root || !canvas || !('IntersectionObserver' in window)) return;

  const label = root.querySelector<HTMLElement>('[data-globe-label]');
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const threads = [...document.querySelectorAll<SVGPathElement>('[data-thread]')].map((path) => {
    const d = path.getAttribute('d')!;
    const [, start, x, y] = d.match(/^(.*) (\S+) (\S+)$/)!;
    return { path, d, start, x: Number(x), y: Number(y) };
  });
  const lome = toPoint(LOME.lon, LOME.lat);
  // Inclinaison qui place Lomé un peu sous le centre du disque, comme dans projector()
  const theta = LOME.lat * RAD + Math.asin(0.1);

  let globe: Globe | null = null;
  let loading = false;
  let size = 0;
  let threadWidth = 0;
  let elapsed = 0;
  let last = 0;
  let drag = 0; // rotation ajoutée par le visiteur
  let held: number | null = null;
  let moved = 0;
  let visible = false;
  let paused = false;
  let stop: (() => void) | null = null;

  const measure = () => {
    size = root.clientWidth;
    threadWidth = threads[0]?.path.ownerSVGElement?.clientWidth ?? 0;
  };

  const draw = (extra: Partial<COBEOptions> = {}) => {
    if (!globe) return;
    const center = LOME.lon - angleAt(elapsed) - drag;
    globe.update({ phi: (-90 - center) * RAD, ...extra });

    const p = projector(center)(lome);
    const x = p.x * RADIUS * size;
    const y = p.y * RADIUS * size;
    const shown = String(Math.min(1, Math.max(0, p.depth * 4)));
    label?.style.setProperty('transform', `translate(-50%, 0) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`);
    label?.style.setProperty('opacity', shown);
    // Position de repos de Lomé : au centre, à 30 / 620 sous le milieu du globe
    if (threadWidth > 0) threads.forEach((t) => {
      t.path.setAttribute('d', `${t.start} ${(t.x + (x / threadWidth) * 100).toFixed(1)} ${(t.y + y - (size * 30) / 620).toFixed(1)}`);
      t.path.style.setProperty('opacity', shown);
    });
  };

  const step = (time: number) => {
    const delta = last ? Math.min(time - last, 50) : 0;
    last = time;
    if (held === null) {
      if (!paused) elapsed += delta;
      drag *= paused ? 1 : 0.985 ** (delta / 16);
    }
    draw();
  };

  const update = () => {
    const live = motion.matches && globe !== null;
    root.classList.toggle('is-live', live);
    const run = live && visible && (!paused || held !== null);
    if (run && !stop) { last = 0; stop = onFrame(step); }
    if (!run && stop) { stop(); stop = null; }
    if (!live) threads.forEach((t) => { t.path.setAttribute('d', t.d); t.path.style.removeProperty('opacity'); });
    else if (visible && !run) draw();
  };

  // La bibliothèque ne se charge qu'à l'approche de la section
  const load = async () => {
    if (globe || loading || !motion.matches || !hasWebGL()) return;
    loading = true;
    try {
      const { default: createGlobe } = await import('cobe');
      measure();
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: size,
        height: size,
        phi: 0,
        theta,
        scale: RADIUS / 0.4, // COBE donne au globe 40 % de la largeur
        mapSamples: 9000,
        markerColor: [0.48, 0.18, 0.55],
        markerElevation: 0,
        ...LIGHT,
        ...look(),
      });
      draw(look());
      update();
      new ResizeObserver(() => { measure(); if (size) draw({ width: size, height: size }); }).observe(root);
    } catch {
      loading = false; // le dessin fixe reste en place
    }
  };

  canvas.addEventListener('pointerdown', (e) => {
    held = e.clientX;
    moved = 0;
    canvas.setPointerCapture(e.pointerId);
    update();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (held === null) return;
    moved += Math.abs(e.clientX - held);
    drag += ((e.clientX - held) / size) * 180;
    held = e.clientX;
  });
  const release = () => {
    held = null;
    drag = ((((drag + 180) % 360) + 360) % 360) - 180;
    update();
  };
  canvas.addEventListener('pointerup', () => {
    if (moved < 5) paused = !paused; // simple clic : arrêter ou relancer
    release();
  });
  canvas.addEventListener('pointercancel', release);

  motion.addEventListener('change', () => { update(); if (visible) load(); });
  new MutationObserver(() => draw(look())).observe(document.documentElement, { attributeFilter: ['data-theme'] });

  const near = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { near.disconnect(); load(); }
  }, { rootMargin: '600px 0px' });
  near.observe(root);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible && !paused) { elapsed = 0; drag = 0; }
    update();
  }).observe(root);
}
