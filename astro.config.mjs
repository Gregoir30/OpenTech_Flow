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
        "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
        "font-src 'self'",
        "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
        "frame-src https://www.google.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'upgrade-insecure-requests',
      ],
      // Balise de style vide, puis règle vide « :root{} », que la bibliothèque COBE (globe) ajoute à la page
      scriptDirective: { resources: ["'self'", 'https://www.googletagmanager.com'] },
      styleDirective: { hashes: ['sha256-47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=', 'sha256-h3GYPBFE6Av6zUWOZYeC83lN95g5tnhsj1pyM3woz/c='] },
    },
  },
});
