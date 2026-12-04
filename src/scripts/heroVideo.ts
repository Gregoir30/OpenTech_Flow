import { prefersReducedMotion } from './utils';

/**
 * Vidéo d'arrière-plan du hero : lecture seulement si l'utilisateur n'a pas demandé
 * de réduire les animations, et toujours avec un bouton pause/lecture (WCAG 2.2.2).
 */
export function initHeroVideo() {
  const video = document.querySelector<HTMLVideoElement>('[data-hero-video]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-hero-toggle]');
  if (!video || !toggle) return;
  const iconPause = toggle.querySelector<HTMLElement>('[data-icon-pause]')!;
  const iconPlay = toggle.querySelector<HTMLElement>('[data-icon-play]')!;

  const sync = () => {
    const playing = !video.paused;
    iconPause.hidden = !playing;
    iconPlay.hidden = playing;
    toggle.setAttribute('aria-label', playing ? "Mettre en pause la vidéo d'arrière-plan" : "Lire la vidéo d'arrière-plan");
  };

  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  toggle.addEventListener('click', () => (video.paused ? video.play().catch(() => {}) : video.pause()));
  toggle.hidden = false;

  if (!prefersReducedMotion()) video.play().catch(() => sync());
  sync();
}
