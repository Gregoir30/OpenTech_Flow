/**
 * Boucle requestAnimationFrame unique, partagée par toutes les séquences.
 * - onScroll : appelé au plus une fois par image, seulement si la page a défilé ou changé de taille ;
 * - onFrame : appelé à chaque image tant que l'abonnement est actif (à résilier hors écran).
 */
type Callback = (time: number) => void;

const scrollers = new Set<Callback>();
const framers = new Set<Callback>();
let request = 0;
let dirty = false;

function tick(time: number) {
  request = 0;
  if (dirty) {
    dirty = false;
    scrollers.forEach((cb) => cb(time));
  }
  framers.forEach((cb) => cb(time));
  if (framers.size) schedule();
}

function schedule() {
  if (!request) request = requestAnimationFrame(tick);
}

function markDirty() {
  dirty = true;
  schedule();
}

window.addEventListener('scroll', markDirty, { passive: true });
window.addEventListener('resize', markDirty, { passive: true });

export function onScroll(cb: Callback): () => void {
  scrollers.add(cb);
  markDirty();
  return () => scrollers.delete(cb);
}

export function onFrame(cb: Callback): () => void {
  framers.add(cb);
  schedule();
  return () => framers.delete(cb);
}
