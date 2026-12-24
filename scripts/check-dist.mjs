/**
 * Contrôles automatiques du site compilé (dist/), sans dépendance externe.
 * Vérifie : liens et ressources internes, ancres, balises SEO, données structurées,
 * CSP, attributs alt, liens externes sécurisés, un seul h1 par page.
 * Usage : node scripts/check-dist.mjs
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const BASE = '/OpenTech_Flow/';
const errors = [];
const warn = (file, msg) => errors.push(`${file} : ${msg}`);

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
// Les fichiers de vérification Google Search Console (googleXXXX.html) ne sont pas des pages du site
const isVerificationFile = (f) => /(^|[\\/])google[0-9a-f]+\.html$/.test(f);
const pages = walk(DIST).filter((f) => f.endsWith('.html') && !isVerificationFile(f));
const ids = new Map(pages.map((f) => [f, new Set([...readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));

const resolve = (url) => {
  const path = decodeURI(url.split('#')[0].split('?')[0]).slice(BASE.length);
  const candidates = [join(DIST, path), join(DIST, path, 'index.html'), join(DIST, `${path}.html`)];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
};

for (const file of pages) {
  const rel = relative(DIST, file);
  const html = readFileSync(file, 'utf8');

  const pageTitle = html.match(/<title>([^<]*)<\/title>/)?.[1].replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&');
  if (!pageTitle || pageTitle.length < 10) warn(rel, 'title absent ou trop court');
  else if (Buffer.byteLength(pageTitle) > 70) warn(rel, `title de ${Buffer.byteLength(pageTitle)} octets (maximum : 70)`);
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1]
    .replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  if (!desc) warn(rel, 'meta description absente');
  // Longueur en octets UTF-8 : Bing compte chaque lettre accentuée pour deux caractères
  else if (desc.length < 50 || Buffer.byteLength(desc) > 160) warn(rel, `meta description de ${Buffer.byteLength(desc)} octets (attendu : 50 caractères à 160 octets)`);
  if (!/<link rel="canonical" href="https:\/\/[^"]+"/.test(html)) warn(rel, 'canonical absent');
  if (!/<html lang="fr"/.test(html)) warn(rel, 'attribut lang absent');
  if (!/http-equiv="content-security-policy"/i.test(html)) warn(rel, 'CSP absente');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) warn(rel, `${h1} balise(s) h1`);

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { warn(rel, 'JSON-LD invalide'); }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt(=|[\s>\/])/.test(m[0])) warn(rel, `image sans alt : ${m[0].slice(0, 80)}`);
  }
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    if (!/rel="[^"]*noopener/.test(m[0])) warn(rel, `lien externe sans noopener : ${m[0].slice(0, 80)}`);
  }
  for (const m of html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)) {
    for (const raw of m[1].split(',').map((s) => s.trim().split(' ')[0])) {
      if (raw.startsWith('#')) {
        if (raw.length > 1 && !ids.get(file).has(raw.slice(1))) warn(rel, `ancre introuvable : ${raw}`);
      } else if (raw.startsWith(BASE)) {
        const target = resolve(raw);
        if (!target) { warn(rel, `ressource introuvable : ${raw}`); continue; }
        const hash = raw.split('#')[1];
        if (hash && target.endsWith('.html') && !ids.get(target)?.has(hash)) warn(rel, `ancre introuvable : ${raw}`);
      } else if (raw.startsWith('/') && !raw.startsWith('//')) {
        warn(rel, `chemin absolu hors du sous-répertoire GitHub Pages : ${raw}`);
      }
    }
  }
}

for (const f of ['sitemap.xml', 'robots.txt', '404.html', 'llms.txt']) {
  if (!existsSync(join(DIST, f))) warn(f, 'fichier manquant');
}

if (errors.length) {
  console.error(`✗ ${errors.length} problème(s) :\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`✓ ${pages.length} pages vérifiées, aucun problème.`);
