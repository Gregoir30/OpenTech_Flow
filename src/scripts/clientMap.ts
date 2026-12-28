/** Cartes des clients : l'épinglage se joue à l'entrée dans l'écran et se rejoue après une sortie complète. */
export function initClientMap() {
  const board = document.querySelector<HTMLElement>('[data-clients]');
  if (!board) return;
  if (!('IntersectionObserver' in window)) {
    board.classList.add('is-in');
    return;
  }
  new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= 0.35) board.classList.add('is-in');
    else if (!entry.isIntersecting) board.classList.remove('is-in');
  }, { threshold: [0, 0.35] }).observe(board);
}
