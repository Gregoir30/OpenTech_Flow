import type { APIRoute } from 'astro';
import { PROJECTS, SITE } from '../data/site';

/** Sitemap généré à la compilation à partir des données du site */
export const GET: APIRoute = () => {
  const urls = [
    { loc: SITE.url, priority: '1.0' },
    { loc: `${SITE.url}realisations/`, priority: '0.9' },
    ...PROJECTS.map((p) => ({ loc: `${SITE.url}realisations/${p.slug}/`, priority: p.category === 'client' ? '0.8' : '0.6' })),
    { loc: `${SITE.url}confidentialite/`, priority: '0.2' },
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${SITE.lastUpdate}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
