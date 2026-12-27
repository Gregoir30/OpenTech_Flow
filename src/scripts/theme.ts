export function initTheme() {
  const root = document.documentElement;
  // Un bouton dans l'en-tête (desktop), un autre dans le menu mobile
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  const sync = () => {
    const dark = root.dataset.theme === 'dark';
    buttons.forEach((btn) => btn.setAttribute('aria-label', dark ? 'Activer le thème clair' : 'Activer le thème sombre'));
  };
  sync();
  buttons.forEach((btn) => btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch { /* stockage indisponible */ }
    sync();
  }));
}
