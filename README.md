# OpenTech Flow

Site vitrine d'OpenTech Flow, l'activité de Grégoir SABA (développement web et mobile, cybersécurité, réseaux) à Lomé, Togo.

- Production : https://gregoir30.github.io/OpenTech_Flow/
- Technologie : [Astro](https://astro.build) 7, site entièrement statique
- Hébergement : GitHub Pages, sous-répertoire `/OpenTech_Flow/`

## Démarrage

Prérequis : Node.js 22.12 ou plus récent.

```bash
npm ci            # installe les dépendances
npm run dev       # serveur local : http://localhost:4321/OpenTech_Flow/
npm test          # tests unitaires, compilation et contrôles du site compilé
npm run build     # compile dans dist/
npm run preview   # prévisualise dist/
```

## Structure

```
src/
  data/site.ts             contenu du site : coordonnées, offres, parcours, réalisations, FAQ
  data/westAfrica.ts       carte de l'Afrique de l'Ouest en points (Natural Earth, domaine public)
  layouts/BaseLayout.astro  balises SEO, Open Graph, données structurées communes, thème
  components/
    Header, Footer, Breadcrumb, Icon, LogoMark, CareerFlow, ProjectCard, ProjectFolder, ProjectGrid
    sections/              une section de la page d'accueil par fichier
  pages/
    index.astro            accueil
    realisations/index     toutes les réalisations, avec filtres
    realisations/[slug]    une étude de cas générée par réalisation
    confidentialite.astro  politique de confidentialité
    404.astro              page d'erreur et tunnel de vente, servie par GitHub Pages
    sitemap.xml.ts         sitemap généré depuis les données
  scripts/                 modules TypeScript (thème, menu, filtres, estimateur, contact, console)
  styles/                  tokens.css (couleurs, typographie), fonts.css, base.css, components.css
  assets/                  images optimisées à la compilation (AVIF, WebP, plusieurs tailles)
public/                    fichiers copiés tels quels : CV, logo, image de partage, robots.txt, llms.txt
scripts/check-dist.mjs     contrôles automatiques du site compilé
tests/                     tests unitaires (node:test)
docs/                      rapport d'audit et points à valider
```

## Modifier le contenu

Tout le texte factuel se trouve dans `src/data/site.ts`. Les composants et les données structurées (Schema.org) s'y alimentent : une modification n'est à faire qu'une fois.

**Ajouter une réalisation**

1. Placer la capture d'écran dans `src/assets/projects/` (PNG ou JPG, 1 200 px de large au minimum, nom sans espace ni accent).
2. Ajouter une entrée au tableau `PROJECTS` de `src/data/site.ts`, avec un `slug` unique.
3. Lancer `npm test` : la page `/realisations/<slug>/`, le sitemap et la liste structurée sont générés automatiquement.

Ne renseigner `results` qu'avec des résultats constatés et vérifiables.

**Modifier un prix ou une offre** : tableau `SERVICES`. L'estimateur de budget et les données structurées utilisent les mêmes valeurs.

**Modifier les coordonnées** : objet `CONTACT`, puis les constantes `WHATSAPP` et `EMAIL` de `src/scripts/utils.ts`, et `public/llms.txt`.

## Conventions

- Couleurs, tailles et espacements : uniquement via les variables de `src/styles/tokens.css` ;
- icônes : composant `<Icon name="..." />` (SVG intégré, aucune police d'icônes) ;
- liens internes : toujours via `withBase()` pour respecter le sous-répertoire GitHub Pages ;
- liens externes ouverts dans un nouvel onglet : `rel="noopener"` obligatoire (vérifié par `npm test`) ;
- aucun style ni script en ligne dans le HTML : la politique de sécurité du contenu (CSP) les bloquerait ;
- aucune clé d'API ni donnée secrète dans le code : tout le site est public.

## Sécurité

- CSP injectée en `<meta>` par Astro (`astro.config.mjs`), avec empreintes des scripts internes ;
- aucune ressource tierce chargée à l'ouverture (polices auto-hébergées, icônes intégrées) ; la carte Google Maps ne se charge qu'à la demande du visiteur ;
- formulaire sans serveur : le message est préparé dans WhatsApp ou la messagerie de l'utilisateur ; les saisies sont nettoyées, limitées en longueur et encodées dans l'URL ;
- console de démonstration : saisie traitée uniquement comme du texte ;
- `npm audit` et Dependabot surveillent les dépendances.

GitHub Pages ne permet pas d'en-têtes HTTP personnalisés : `frame-ancestors`, HSTS et `X-Content-Type-Options` ne peuvent pas être définis. Voir `docs/AUDIT.md`.

## Déploiement

Le workflow `.github/workflows/deploy.yml` exécute les tests à chaque pull request et à chaque push sur `main`, puis compile et publie sur GitHub Pages si les tests réussissent.

## Mesure d'audience (facultatif)

Les clics importants (devis, WhatsApp, téléphone, email, études de cas) sont poussés dans `window.dataLayer`. Pour les exploiter avec Google Tag Manager, il faut ajouter le conteneur et élargir la CSP aux domaines Google concernés, puis mettre à jour la page de confidentialité.

## Documentation

- `docs/AUDIT.md` : audit initial, architecture, tests, accessibilité, sécurité, performances et écarts aux référentiels ;
- `docs/A-VALIDER.md` : informations à confirmer par Grégoir SABA.
