// @ts-check
import { defineConfig } from 'astro/config';

// Site publié sur GitHub Pages dans le sous-répertoire /OpenTech_Flow/
export default defineConfig({
  site: 'https://gregoir30.github.io',
  base: '/OpenTech_Flow',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never' },
  compressHTML: true,
  // Aucun fichier inliné en data: (compatible avec la CSP font-src 'self')
  vite: { build: { assetsInlineLimit: 0 } },
  security: {
    // Politique de sécurité du contenu injectée en <meta> (GitHub Pages ne permet pas d'en-têtes HTTP personnalisés).
    // Les scripts et styles internes sont autorisés par empreinte (hash) générée par Astro.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "frame-src 'none'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'upgrade-insecure-requests',
      ],
    },
  },
});
