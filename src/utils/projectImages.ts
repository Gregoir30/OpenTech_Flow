import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*.{png,jpg,jpeg,webp}', { eager: true });

/** Renvoie l'image d'un projet à partir de son nom de fichier (ex. "ettiam.png") */
export function projectImage(file: string): ImageMetadata {
  const entry = Object.entries(files).find(([path]) => path.endsWith(`/${file}`));
  if (!entry) throw new Error(`Image de projet introuvable : ${file}`);
  return entry[1].default;
}
