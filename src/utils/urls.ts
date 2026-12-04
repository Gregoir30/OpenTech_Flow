/**
 * Préfixe un chemin interne avec le sous-répertoire de déploiement (GitHub Pages : /OpenTech_Flow/).
 * withBase('') renvoie la racine du site. Les URL absolues, mailto:, tel: et ancres sont renvoyées telles quelles.
 */
export function withBase(path = ''): string {
  if (/^(https?:|mailto:|tel:|\/\/|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}
