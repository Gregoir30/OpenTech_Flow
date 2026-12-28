/** Pied de page : heure locale de Lomé, apparition du nom et affichage du bouton WhatsApp flottant. */
export function initFooter() {
  const clock = document.querySelector<HTMLElement>('[data-clock]');
  if (clock) {
    const format = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Lome', hour: '2-digit', minute: '2-digit' });
    const update = () => {
      clock.textContent = format.format(new Date());
      window.setTimeout(update, 60_000 - (Date.now() % 60_000));
    };
    update();
    clock.closest<HTMLElement>('[data-clock-wrap]')?.removeAttribute('hidden');
  }

  const name = document.querySelector<HTMLElement>('[data-footer-name]');
  const fab = document.querySelector<HTMLElement>('[data-fab]');
  const zones = document.querySelectorAll<HTMLElement>('.hero, .site-footer');

  if (!('IntersectionObserver' in window)) {
    name?.classList.add('is-visible');
    return;
  }

  // Réversible : les lettres redescendent quand le nom quitte l'écran
  if (name) {
    new IntersectionObserver(([entry]) => name.classList.toggle('is-visible', entry.isIntersecting), { threshold: 0.25 }).observe(name);
  }

  // Le bouton flottant s'efface sur le hero et le pied de page, qui ont leurs propres actions
  if (fab) {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      fab.classList.toggle('is-hidden', visible.size > 0);
    }, { threshold: 0.1 });
    zones.forEach((z) => io.observe(z));
  }
}
