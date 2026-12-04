# Audit et modernisation du portfolio OpenTech Flow

Date : 4 décembre 2026
Périmètre : dépôt `Gregoir30/OpenTech_Flow`, version initiale `fd336e4`, branche de travail `refonte/conversion-seo-ux`.

Ce document réunit les livrables demandés : audit initial, synthèse des problèmes, architecture cible, rapports de tests, d'accessibilité, de sécurité et de performance, écarts aux référentiels.

> **Statut vis-à-vis des normes.** Le site est **aligné** sur les recommandations citées (ISO/IEC 25010, ISO 9241-210, OWASP, WCAG 2.2 AA). Il n'est **pas certifié** : aucune certification ISO ne s'applique à un site seul, et la conformité WCAG n'a été vérifiée que par des outils automatiques et des tests scriptés, sans audit manuel complet ni test avec des utilisateurs de lecteurs d'écran.

## 1. Audit initial

### Méthode

- lecture intégrale du code source (composants Astro, 3 657 lignes de CSS, 690 lignes de JavaScript) ;
- compilation et service local de la version initiale ;
- mesures Lighthouse 13 (mobile et ordinateur) et axe-core 4 (WCAG 2.2 AA) ;
- `npm audit` sur les dépendances de production ;
- test d'injection dans la console interactive.

Limite : l'environnement de test bloque les CDN externes (Google Fonts, jsDelivr). Les mesures de la version initiale **sous-estiment** donc son poids réel : les polices et la police d'icônes Bootstrap n'y sont pas comptées.

### Architecture constatée

| Élément | Constat |
| --- | --- |
| Génération | Astro 7, une seule page, déployée par GitHub Actions |
| Fichiers morts | `index.html` et `index.legacy.html` (100 Ko chacun), dossier `asset/` et `robots.txt`, `sitemap.xml` à la racine en double de `public/`, `prompt.md` vide, deux images de témoignage, image `netfix1.png` (faute de frappe) |
| Styles | Un fichier global de 3 657 lignes chargé hors du système de compilation, plus `hero-cyber.css` ; Tailwind installé mais inutilisé |
| Scripts | Un fichier `script.js` global de 690 lignes, fonctions globales appelées par `onclick` dans le HTML |
| Dépendances externes | Google Fonts (3 familles), police d'icônes Bootstrap Icons (jsDelivr), iframe Google Maps, vidéo de fond de 1,4 Mo |
| Contenu | Données des projets dupliquées entre le HTML et le JavaScript, avec des incohérences (INNOVE CORP pointe vers `innove-corp.netlify.app` dans la fenêtre et `innove-corp.com` sur la carte) |

### Mesures initiales

| Page d'accueil | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Mobile | 97 | 92 | 96 | 100 | 2,2 s | 0 |
| Ordinateur | 100 | 92 | 96 | 100 | 0,5 s | 0 |

axe-core : 12 violations graves sur chaque format (`aria-hidden-focus` ×2, `color-contrast` ×6, `label-content-name-mismatch` ×4).

## 2. Synthèse des problèmes identifiés

### Critiques

1. **Faille XSS dans la console** : la saisie était insérée avec `innerHTML`. Le test `<img src=x onerror=...>` exécutait du code (vérifié). Impact limité (l'utilisateur s'attaque lui-même), mais contraire à OWASP ;
2. **crédibilité** : témoignages invérifiables (deux avatars identiques), compteurs « 50+ projets, 4+ années, 10+ audits » non justifiés, affichés à « 0 » sans JavaScript ; parcours en contradiction avec l'attestation de service (formateur « Institut Informatique, depuis 2023 » au lieu de CSB EMGE, 2022 à 2026) ; « 4 accréditations validées » alors que deux formations sont en cours ;
3. **sortie trompeuse** : la commande `nmap` simulée affichait « Security Hardening Audit: PASSED ».

### Importants

- contenus cachés aux lecteurs d'écran mais encore focalisables (menu mobile, fenêtre de projet) ;
- contrastes insuffisants (numéros d'étapes à 1,01:1) ;
- noms accessibles différents du texte visible (cartes de contact) ;
- fenêtre de projet avec textes provisoires (« Nom du Projet ») et bouton « Démo en direct » menant à WhatsApp ;
- aucune politique de sécurité du contenu, ressources tierces sans contrôle d'intégrité ;
- 3 vulnérabilités dans les dépendances (1 modérée, 2 élevées) ;
- métadonnées incohérentes : `og:image` déclarée en 1 200 × 630 alors que l'image fait 1 080 × 1 079, compte Twitter non vérifié, balises `article:author` sur une page qui n'est pas un article ;
- pas de page 404, pas de page de confidentialité alors que le site collecte des coordonnées ;
- une seule page : aucune réalisation n'était indexable individuellement.

### Mineurs

- délais contradictoires entre l'estimateur et la FAQ ;
- curseur personnalisé, effet 3D, vidéo de fond et rotations décoratives : coût en performance sans valeur d'usage ;
- liens de navigation interne visibles mais nombreux (11 entrées) ;
- noms de fichiers avec espaces et accents.

## 3. Architecture cible (mise en œuvre)

```
Données (src/data/site.ts)
   │  source unique : offres, parcours, réalisations, FAQ, coordonnées
   ├──► Composants Astro (rendu statique à la compilation)
   │       sections de l'accueil, cartes, en-tête, pied de page
   ├──► Pages générées : accueil, 12 études de cas, confidentialité, 404, sitemap
   └──► Données structurées Schema.org (Person, ProfessionalService, OfferCatalog,
        ItemList, FAQPage, CreativeWork, BreadcrumbList)

Design system (src/styles/tokens.css)  ──► couleurs, typographie, espacements, rayons
Scripts (src/scripts/*.ts)             ──► modules indépendants, initialisés par main.ts
Images (src/assets)                    ──► AVIF et WebP en plusieurs tailles, générés par Astro
```

Principes retenus :

- **amélioration progressive** : tout le contenu est lisible sans JavaScript ; les scripts n'ajoutent que l'interactivité ;
- **aucune dépendance d'exécution tierce** : police auto-hébergée (Plus Jakarta Sans, `@fontsource`), icônes SVG intégrées (Lucide, licence ISC), pas d'iframe ;
- **composants natifs accessibles** : `<details>` pour la FAQ, boutons `aria-pressed` pour les filtres, `<fieldset>` et boutons radio pour l'estimateur et le formulaire, `<output>` pour les résultats ;
- **une page par étude de cas** : contexte, problème, solution, fonctionnalités, architecture, technologies, capture, lien.

### Choix de conception

- direction artistique sobre et institutionnelle, palette tirée du logo (encre, cyan, violet) ;
- thème clair par défaut, thème sombre selon le système ou au choix de l'utilisateur ;
- animations limitées à une apparition discrète au défilement, désactivées si l'utilisateur demande moins de mouvement ;
- fonctionnalités conservées : console interactive (sécurisée), estimateur de budget (logique testée), thème clair/sombre, filtres des réalisations, bouton WhatsApp, téléchargement du CV, retour en haut ;
- fonctionnalités retirées, avec justification : vidéo de fond (1,4 Mo, décorative), curseur personnalisé et effets 3D (inutilisables au tactile, coût en performance), animation de texte, carte Google intégrée (remplacée par un lien : vie privée, CSP, performance), fenêtre de projet (remplacée par des pages indexables), témoignages et compteurs (invérifiables).

## 4. Rapport de tests fonctionnels

Tests exécutés avec Playwright (Chrome) sur le site compilé : **35 sur 35 réussis**.

| Domaine | Vérifications |
| --- | --- |
| Clavier | le premier élément focalisé est le lien d'évitement |
| Thème | bascule clair/sombre, persistance après rechargement, respect du réglage système |
| Réalisations | filtre « Projets clients » (3 projets), « Tous » (12), état `aria-pressed` |
| Estimateur | site mobile + paiement + express = 375 000 FCFA, 13 à 16 jours ; ouverture WhatsApp avec le résumé ; préremplissage du formulaire |
| Formulaire | refus des champs vides et d'un email invalide, messages d'erreur liés aux champs, saisie encodée dans l'URL WhatsApp, message de statut annoncé |
| Services | le bouton « Demander un devis » présélectionne le type de demande |
| Console | saisie HTML non interprétée (test XSS), commandes `whoami` et `clear` |
| FAQ | ouverture d'une question |
| Navigation | études de cas, retour vers l'ancre de l'accueil, page 404 |
| Mobile | menu : ouverture, fermeture par Échap et au clic sur un lien |
| Responsive | aucun débordement horizontal à 320, 375, 768, 1 024, 1 440 et 1 920 px |
| Robustesse | aucune erreur JavaScript ni violation CSP ; contenu visible sans JavaScript |

Tests automatisés intégrés au dépôt (`npm test`, exécutés en intégration continue) :

- 4 tests unitaires du calcul de l'estimateur ;
- contrôle des 15 pages compilées : liens et ressources internes, ancres, sous-répertoire GitHub Pages, `title`, `description`, `canonical`, `lang`, CSP, un seul `h1`, JSON-LD valide, attributs `alt`, `rel="noopener"`.

## 5. Bilan d'accessibilité

| Outil | Version initiale | Version modernisée |
| --- | --- | --- |
| axe-core, WCAG 2.2 AA, accueil (thème clair, mobile et ordinateur) | 12 violations | 0 |
| axe-core, accueil en thème sombre | non mesuré | 0 |
| axe-core, études de cas et confidentialité | sans objet | 0 |
| Lighthouse Accessibilité | 92 | 100 |

Mesures en place : lien d'évitement ; hiérarchie de titres cohérente (un `h1` par page) ; repères `header`, `nav`, `main`, `footer` ; focus visible sur tous les éléments interactifs ; cibles tactiles d’au moins 24 px (40 à 48 px pour les commandes principales) ; formulaires avec étiquettes, indications obligatoire/facultatif, erreurs reliées par `aria-describedby` et annoncées ; contrastes vérifiés dans les deux thèmes ; liens ouvrant un nouvel onglet signalés ; respect de `prefers-reduced-motion`.

Reste à faire : test manuel avec NVDA et VoiceOver, test de zoom à 400 %, revue par des utilisateurs.

## 6. Rapport de sécurité

| Risque (référence) | Mesure |
| --- | --- |
| XSS (OWASP A03) | saisies jamais injectées en HTML (`textContent`, nœuds DOM) ; données encodées avec `encodeURIComponent` ; CSP stricte `script-src 'self'` + empreintes |
| Composants vulnérables (A06) | dépendances mises à jour (0 vulnérabilité à `npm audit`) ; `npm audit` bloquant en CI ; Dependabot hebdomadaire ; Tailwind retiré |
| Intégrité des ressources (A08) | aucune ressource tierce chargée : plus de CDN ni d'iframe |
| Liens externes | `rel="noopener"` sur tous les liens `target="_blank"` (contrôlé par `npm test`) ; politique `Referrer-Policy: strict-origin-when-cross-origin` |
| Données personnelles (Privacy by Design) | aucun stockage serveur ; seul le thème est mémorisé localement ; page de confidentialité ; pas de traceur actif |
| Secrets | aucun secret dans le code : numéro et email sont publics par nature |
| Validation des entrées | longueurs maximales, suppression des caractères de contrôle, contrôle du format email, nettoyage du téléphone |
| Gestion des erreurs | messages d'erreur clairs, solution de repli si la fenêtre WhatsApp est bloquée, aucune trace technique affichée |

CSP appliquée :

```
default-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'none';
object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests;
script-src 'self' 'sha256-…'; style-src 'self'
```

Limites dues à GitHub Pages (pas d'en-têtes HTTP personnalisés) : `frame-ancestors` (protection contre le détournement de clic), `Strict-Transport-Security` et `X-Content-Type-Options` ne peuvent pas être définis. HTTPS est imposé par GitHub Pages. Pour les obtenir, il faudrait placer un CDN (par exemple Cloudflare) devant le site ou changer d'hébergeur : décision à prendre, non appliquée.

## 7. Performances et Core Web Vitals

Lighthouse 13, site compilé servi localement, réseau et processeur simulés par Lighthouse :

| Page | Format | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS | TBT | Poids |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Accueil | Mobile | 98 | 100 | 100 | 100 | 1,7 s | 0 | 100 ms | 197 Ko |
| Accueil | Ordinateur | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 262 Ko |
| Étude de cas | Mobile | 100 | 100 | 100 | 100 | 1,6 s | 0 | 20 ms | 189 Ko |
| Étude de cas | Ordinateur | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 153 Ko |

Objectifs du cahier des charges (≥ 90, ≥ 95, ≥ 95, ≥ 95 ; LCP ≤ 2,5 s ; CLS ≤ 0,1) : **atteints en mesure de laboratoire**. Les scores varient de quelques points d'une exécution à l'autre.

**INP** : non mesurable en laboratoire. Le TBT (indicateur de substitution) est faible et le JavaScript total pèse 9 Ko. La valeur réelle sera visible dans Search Console (rapport Core Web Vitals) après quelques semaines de trafic.

Optimisations : images AVIF et WebP en plusieurs tailles avec `srcset`, image principale prioritaire, chargement différé des autres ; une seule police variable auto-hébergée ; CSS et JavaScript minifiés et découpés par page ; suppression de la vidéo et des bibliothèques externes.

## 8. Référencement

- `title`, `description` et `canonical` propres à chaque page ;
- Open Graph avec une image 1 200 × 630 dédiée ;
- 12 pages d'études de cas indexables, fil d'Ariane structuré ;
- sitemap généré automatiquement depuis les données, `robots.txt` simplifié ;
- données structurées : Person, ProfessionalService (coordonnées, zone, prix de départ), OfferCatalog, ItemList, FAQPage, CreativeWork, BreadcrumbList ;
- `llms.txt` : résumé destiné aux moteurs de réponse par IA.

À faire hors code : déclarer le site dans Google Search Console et Bing Webmaster Tools, soumettre le sitemap, créer ou compléter la fiche Google Business Profile.

## 9. Écarts par rapport aux référentiels

| Référentiel | Alignement | Écarts restants |
| --- | --- | --- |
| ISO/IEC 25010:2023 | maintenabilité (données centralisées, modules, tests), fiabilité (tests, CI), sécurité, compatibilité, efficacité | pas de mesure de couverture de tests ; tests de bout en bout exécutés hors CI |
| ISO 9241-210:2019 | parcours pensé pour les prospects, formulaires guidés | aucun test avec de vrais utilisateurs |
| ISO/IEC 27001 et 27002:2022 | mesures techniques pertinentes pour un site statique (8.25 à 8.28 : développement sécurisé, tests, code sûr) | pas de système de management de la sécurité : hors périmètre d'un site vitrine |
| OWASP Top 10 et ASVS | XSS, composants vulnérables, intégrité, validation des entrées | en-têtes HTTP impossibles sur GitHub Pages ; pas de test d'intrusion indépendant |
| WCAG 2.2 AA | 0 violation automatique, critères clavier, contrastes, formulaires | audit manuel et lecteurs d'écran à réaliser ; CV PDF non accessible (image) |
| Core Web Vitals | objectifs atteints en laboratoire | données de terrain à suivre après mise en ligne |
| Contenu | informations vérifiables uniquement | points listés dans `docs/A-VALIDER.md` |
