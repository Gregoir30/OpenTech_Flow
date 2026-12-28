import src from '../assets/portrait-hero.png';

/** Réglages communs à l'image du hero et à son préchargement : ils doivent rester identiques. */
export const PORTRAIT = {
  src,
  widths: [480, 640, 800, 1080],
  sizes: '(max-width: 899px) 157vw, 62vw',
  quality: 60,
};
