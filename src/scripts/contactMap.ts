/** Carte Google Maps : chargée uniquement à la demande du visiteur, pour ne rien transmettre à Google avant. */
export function initContactMap() {
  const box = document.querySelector<HTMLElement>('[data-map]');
  const button = box?.querySelector<HTMLButtonElement>('[data-map-load]');
  if (!box || !button) return;
  button.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = box.dataset.map!;
    frame.title = box.dataset.mapTitle!;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    box.replaceChildren(frame);
    frame.focus();
  }, { once: true });
}
