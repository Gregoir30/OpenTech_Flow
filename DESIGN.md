
# DESIGN.md : refonte du portfolio OpenTech Flow

## 1. Mission

Tu es directeur artistique et développeur front-end senior. Tu refonds l'interface du portfolio de Grégoir SABA (OpenTech Flow, Lomé) dans le dépôt `Gregoir30/OpenTech_Flow`. La référence est une vidéo de concept de portfolio défilant ; ce document en décrit la grammaire visuelle et l'adapte au contenu réel du site.

L'objectif : un visiteur comprend en cinq secondes qui est Grégoir et ce qu'il fait, parcourt ses réalisations comme un récit, puis demande un devis.

Règles de priorité en cas de conflit :

1. exactitude du contenu ;
2. accessibilité et lisibilité ;
3. performance sur un téléphone Android d'entrée de gamme en 3G ou 4G ;
4. fidélité visuelle à la référence.

La référence inspire la composition et le mouvement. Ne reprends ni ses textes, ni son portrait, ni ses logos, ni ses chiffres, qui sont fictifs.

## 2. Direction artistique

**Idée directrice** : une page presque monochrome, calme et très aérée, où la typographie géante et le portrait portent toute l'intensité. La couleur vient seulement des projets, des logos d'outils et de quelques points d'état.

Principes à respecter :

- un seul élément fort par écran ;
- titres sur deux lignes, la première en encre, la seconde en gris ;
- formes en pilule pour tout ce qui se clique, coins très arrondis pour les cartes ;
- petits libellés en monospace, capitales espacées, pour les métadonnées ;
- ombres larges et diffuses, bordures presque invisibles ;
- mouvement lié au défilement, réversible, jamais décoratif sans raison.

À proscrire :

- dégradés violets ou cyan en fond, verre dépoli généralisé, halos lumineux ;
- grilles de cartes identiques avec icône, titre et texte ;
- curseur personnalisé, particules, défilement détourné (scroll-jacking) ;
- emojis dans l'interface ;
- vidéo d'arrière-plan : supprimer `public/asset/video/hero.mp4`, `heroVideo.ts` et leur code (droits d'utilisation non vérifiés).

## 3. Jetons de design

Remplacer les valeurs dans `src/styles/tokens.css` ; conserver les noms de variables existants et ajouter ceux qui manquent.

### Couleurs

| Variable            | Clair       | Sombre      | Usage                                                      |
| ------------------- | ----------- | ----------- | ---------------------------------------------------------- |
| `--bg`            | `#FBF9FD` | `#0B0A0F` | fond de page                                               |
| `--surface`       | `#FFFFFF` | `#15141B` | cartes, pilules claires                                    |
| `--surface-2`     | `#F1EEF5` | `#1E1C26` | fonds secondaires                                          |
| `--border`        | `#E6E2EB` | `#2A2833` | filets                                                     |
| `--border-strong` | `#C9C4D1` | `#403D4B` | contours de champs                                         |
| `--text`          | `#0B0A0F` | `#F6F4F9` | texte principal                                            |
| `--text-2`        | `#55525C` | `#C2BECB` | texte courant secondaire                                   |
| `--text-3`        | `#6B6873` | `#9A96A4` | libellés, légendes                                       |
| `--title-muted`   | `#85828C` | `#7D7987` | seconde ligne des grands titres uniquement (24 px et plus) |
| `--display`       | `#46434A` | `#D9D5E0` | mot géant du hero                                         |
| `--ink-card`      | `#0B0A0F` | `#1E1C26` | cartes projet, pied de page, pilule active                 |
| `--on-ink`        | `#FBF9FD` | `#F6F4F9` | texte sur `--ink-card`                                   |
| `--brand`         | `#00BCD4` | `#00BCD4` | barre de progression, point actif                          |
| `--brand-text`    | `#0E7490` | `#22D3EE` | liens dans le texte                                        |
| `--success`       | `#15803D` | `#4ADE80` | point de disponibilité                                    |

Le cyan de la marque reste un signal : il ne couvre jamais plus de 2 % de l'écran. Le violet `#7B2D8B` se limite au logo et à un point de la carte des clients.

### Typographie

- titres et texte : `Inter Tight Variable` (`@fontsource-variable/inter-tight`), auto-hébergée ;
- libellés : `JetBrains Mono Variable` (`@fontsource-variable/jetbrains-mono`), auto-hébergée ;
- retirer Plus Jakarta Sans une fois la migration terminée.

| Rôle         | Taille                                       | Graisse | Interlettrage | Interligne |
| ------------- | -------------------------------------------- | ------- | ------------- | ---------- |
| Mot géant    | ajusté à la largeur, voir section 5.1      | 800     | -0.055em      | 0.9        |
| H2            | `clamp(2rem, 1.3rem + 3vw, 3.75rem)`       | 600     | -0.045em      | 1.02       |
| H3            | `clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)` | 600     | -0.03em       | 1.15       |
| Chapeau       | `clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)`  | 450     | -0.01em       | 1.5        |
| Texte         | `1rem`                                     | 400     | 0             | 1.6        |
| Libellé mono | `0.75rem`, capitales                       | 500     | 0.12em        | 1.4        |

La référence emploie des libellés minuscules et très pâles ; ne la suis pas sur ce point. Aucun texte sous 12 px.

### Formes, ombres et espace

- rayons : `10px` (champ), `18px` (image), `28px` (carte), `999px` (pilule) ;
- ombre de carte : `0 1px 2px rgb(11 10 15 / 0.05), 0 24px 60px -20px rgb(11 10 15 / 0.22)` ;
- conteneur : `1240px`, marges latérales `clamp(1.25rem, 4vw, 3rem)` ;
- espace entre sections : `clamp(6rem, 4rem + 8vw, 11rem)`.

### Mouvement

- courbe principale : `cubic-bezier(0.22, 1, 0.36, 1)` ;
- durées : 160 ms (survol), 420 ms (pilule, carte), 700 ms (lettres, révélations) ;
- animer uniquement `transform`, `opacity` et `stroke-dashoffset` ; le flou est réservé au desktop et plafonné à 4 px.

## 4. Éléments permanents

**Barre de progression** : filet de 2 px en haut de l'écran, couleur `--brand`, longueur liée au défilement de la page.

**En-tête desktop** (transparent, fixe) :

- à gauche : logo et « Grégoir SABA » ;
- au centre : Accueil, Réalisations, Parcours, Outils, Tarifs, Contact ; une pilule noire glisse vers la section visible en 420 ms et le texte passe alors en clair ;
- à droite : bouton de thème, puis pilule noire « Demander un devis » avec un point vert.

Quand la page défile, le groupe central reçoit un fond `--surface` à 85 % pour rester lisible au-dessus du contenu.

**En-tête mobile** : logo et nom dans une pilule claire à gauche, pilule noire « Menu » à droite. Le menu s'ouvre en plein écran avec des liens de 32 px, piège le focus, se ferme avec Échap et rend le focus au bouton.

## 5. Page d'accueil

Ordre des sections et ancres. Toutes les ancres actuelles doivent continuer de fonctionner.

| N° | Section                 | Ancre                     | Source dans `site.ts`                |
| --- | ----------------------- | ------------------------- | -------------------------------------- |
| 1   | Hero                    | `#accueil`              | `SITE`, `CONTACT`                  |
| 2   | Réalisations           | `#realisations`         | `PROJECTS` avec `featured`         |
| 3   | Services                | `#services`             | `SERVICES`                           |
| 4   | Parcours                | `#a-propos`             | `EXPERIENCE`, `EDUCATION`          |
| 5   | Outils                  | `#competences`          | `SKILLS`, `TOOLS`                  |
| 6   | Clients                 | `#clients`              | `CLIENT_PROJECTS`                    |
| 7   | Méthode et tarifs      | `#methode`, `#tarifs` | `PROCESS`, `PAYMENT`, `DELIVERY` |
| 8   | FAQ                     | `#faq`                  | `FAQ`                                |
| 9   | Contact et pied de page | `#contact`              | `CONTACT`, `HOURS`                 |

### 5.1 Hero : le mot derrière le portrait

**Composition desktop** (100 svh, minimum 640 px) :

- arrière-plan : un mot géant en capitales, dans le tiers supérieur, sur 88 à 96 % de la largeur ;
- premier plan : portrait détouré en noir et blanc, centré, ancré en bas, haut de 78 % de l'écran ; la tête recouvre les lettres centrales ;
- en bas à gauche : l'accroche, la disponibilité, le sélecteur, puis les actions ;
- en bas à droite : trois chiffres empilés avec libellé mono, puis « Défiler » ;
- autour du buste : deux petites pilules flottantes, « Laravel et Flutter » et « Basé à Lomé ».

**Les deux mots** : `DÉVELOPPE` et `SÉCURISE`. Ils résument la double compétence de Grégoir. Le sélecteur en pilule propose « Je développe » et « Je sécurise » ; une pastille noire glisse vers l'option active.

**Accroche** :

- ligne 1, encre : « Je développe vos outils. » ;
- ligne 2, grise : « Je sécurise vos données. »

**Balise H1** : l'accroche, complétée d'un texte visuellement masqué « Grégoir SABA, développeur web et mobile à Lomé ». Le mot géant est décoratif, donc `aria-hidden="true"`.

**Actions** : « Demander un devis gratuit » (pilule noire) et « Voir les réalisations » (lien). Conserver leurs attributs `data-track`.

**Chiffres** : calculés depuis les données, jamais saisis à la main. Nombre de réalisations (`PROJECTS.length`), nombre de sites clients (`CLIENT_PROJECTS.length`), nombre de domaines (`SERVICES.length`).

**Roulement des lettres** au changement de mot :

1. chaque lettre est dans un masque `overflow: hidden`, avec une marge haute suffisante pour ne pas couper l'accent du É ;
2. les lettres sortantes montent de 0 à -110 %, avec 35 ms de décalage de gauche à droite ;
3. les lettres entrantes montent de 110 % à 0 dans le même ordre ;
4. la séquence complète dure 1 seconde environ ;
5. chaque mot a sa propre taille, calculée pour remplir la largeur ; elle est fixée avant l'entrée, sans saut visible.

Le mot change une seule fois automatiquement, 2,5 s après le chargement, puis seulement à la demande. Au survol, la lettre sous le pointeur passe de `--display` à `--text`, avec un retour en 400 ms.

**Sortie au défilement** : le mot monte plus vite que le portrait et s'efface jusqu'à 0 ; le portrait suit à 0,85 fois la vitesse.

**Mobile** : accroche centrée en haut, mot géant juste au-dessus de la tête, portrait sur toute la largeur en bas, sélecteur posé sur le buste, bouton de devis visible sans défiler. Masquer les trois chiffres.

### 5.2 Réalisations : la pile de dossiers

**Titre** : « Des projets livrés, » puis « documentés de bout en bout. »

**Desktop** : section haute de `nombre de projets × 75vh`, avec un contenu en `position: sticky`.

Colonne gauche (45 %), la carte active :

- forme de dossier : un onglet dépasse en haut à gauche et porte la catégorie en mono ;
- fond `--ink-card`, rayon 28 px, capture du site en 16/10 avec un rayon de 18 px ;
- une étiquette blanche sur l'image affiche un fait vérifié : le type de projet ou, pour Ahoeflix, « Flooz, T-Money, Orange Money » ;
- dessous : technologies en mono, titre, résumé et pilule blanche « Lire l'étude de cas » ;
- carte active à l'échelle 1 ; voisines à 0,9, opacité 0,45, rotation de 1,5 degré, visibles en haut et en bas.

Colonne droite, l'index des projets :

- les noms suivent une légère courbe : le décalage horizontal augmente avec la distance au projet actif ;
- projet actif : pilule noire avec flèche et « Lire » ; projets vus : coche ; projets à venir : gris ;
- un clic fait défiler jusqu'au projet ;
- un compteur mono `02 / 05` se place en bas à gauche.

**Mobile** : cartes empilées en `position: sticky`, chacune se posant sur la précédente en laissant dépasser 8 px. Sans index ; une flèche ronde remplace le bouton texte.

**Suite** : pilule « Voir toutes les réalisations » vers une nouvelle page `/realisations/`, qui reprend la grille complète et les filtres actuels. Ajouter cette page au sitemap.

### 5.3 Services : la liste éditoriale

Section propre au site, absente de la référence ; elle en reprend le langage. Une liste de cinq lignes séparées par des filets, sans carte : numéro mono, nom du service en H3, résumé, prix de départ à droite. Au clic, la ligne s'ouvre et montre les livrables et les technologies (`<details>` ou bouton avec `aria-expanded`).

### 5.4 Parcours : le schéma connecté

**Titre** : « Mon parcours, » puis « et ce que j'y ai construit. »

**Desktop** : section épinglée, une étape par expérience.

- à gauche : quatre petites cartes (Rôle, Organisation, Période, Mission) avec libellé mono ;
- quatre courbes SVG partent des cartes et convergent vers le portrait rond, entouré d'un anneau en pointillés qui tourne lentement ;
- une ligne droite relie le portrait au logo de l'organisation, à droite ;
- en bas : filet de progression et compteur `01 / 03`.

Au changement d'étape, les courbes se redessinent en 600 ms, les textes se remplacent en fondu et l'ancien logo monte pendant que le nouveau arrive.

Si un logo manque (DTC, E.M.G.E), afficher un monogramme sobre ; ne pas inventer de logo.

**Mobile** : rangée d'onglets avec les logos, portrait relié au logo par des pointillés, cartes en colonne sur un filet vertical. Le changement se fait au toucher, sans épinglage.

**Après le schéma** : formation et certifications en liste compacte (`EDUCATION`), texte de vision actuel, bouton du CV et lien LinkedIn.

### 5.5 Outils : le cadran

**Titre** : « Ma boîte à outils, » puis « du code au serveur. »

**Seize outils**, tous présents dans les données du site : Laravel, PHP, MySQL, JavaScript, React, Next.js, Node.js, Flutter, Firebase, Tailwind CSS, Docker, Nginx, Git, Linux, Wireshark et Burp Suite.

**Desktop** : au centre, « 16 outils. Un seul interlocuteur. » Autour, une ellipse de seize aiguilles noires terminées par un point. À l'entrée dans l'écran, les aiguilles apparaissent dans le sens horaire (50 ms d'écart) et chaque logo surgit en même temps, à une position légèrement irrégulière. Les aiguilles s'orientent ensuite vers le pointeur, avec inertie.

**Mobile** : deux anneaux de logos en rotation lente, le nombre 16 au centre ; l'outil sélectionné est cerclé et décrit dans une carte noire (domaine, nom, niveau déclaré). Prévoir un bouton pause.

**Accessibilité** : les seize outils existent aussi dans une vraie liste HTML. Les niveaux de `SKILLS` restent consultables dans un bloc dépliable ; afficher le niveau en mots plutôt qu'en pourcentage.

### 5.6 Clients : les cartes épinglées

La référence montre des témoignages. Le site n'en possède aucun de vérifiable : **ne rédige aucune citation et n'utilise aucune photo de personne fictive**.

**Titre** : « Des organisations d'ici, » puis « des outils en ligne. »

- fond : globe en volume, terres en points, entièrement visible entre les cartes, avec un point plus grand et un libellé mono sur Lomé ; il fait un tour complet, puis se balance autour de Lomé, et se laisse tourner à la main ; un clic l'arrête ou le relance ; version fixe sans animation ;
- quatre cartes de type instantané : visuel du projet, nom du client, secteur, besoin en une phrase, lien vers le site ;
- chaque carte entre en grand au centre, inclinée de 3 à 5 degrés, puis rejoint sa place, reliée à Lomé par un fil en pointillés qui suit la rotation et s'efface quand la ville passe derrière ;
- fil et épingle prennent une couleur propre à chaque client.

L'animation se déclenche à l'entrée dans l'écran, sans épingler la section. Sur mobile, les cartes forment un carrousel natif (`scroll-snap`).

Prévoir un champ facultatif `testimonial` (texte, nom, fonction, accord écrit) : la carte n'affichera une citation que s'il est rempli.

### 5.7 Méthode, tarifs et FAQ

Ces sections restent statiques, pour laisser respirer la page après les séquences animées.

- méthode : sept étapes sur une ligne fine horizontale, verticale sur mobile ;
- tarifs : conserver l'estimateur et sa logique (`estimate.ts`, `estimator.ts`) ; seuls les styles changent ;
- FAQ : accordéon à filets, une colonne, 720 px de large au maximum ;
- section « Pourquoi » : fusionner ses arguments dans Services et Parcours, sans perte d'information ;
- console de démonstration : la déplacer en bas de la section Outils, repliée par défaut.

### 5.8 Contact et pied de page

**Contact** : portrait rond avec point vert, titre centré « Un projet à construire ? » puis « Rendons-le concret. » Deux pilules, « Écrire sur WhatsApp » et « Envoyer un e-mail » ; dessous, le délai de réponse et les horaires. Le formulaire actuel reste disponible à la suite, avec son fonctionnement inchangé.

**Pied de page** : fond `--ink-card` sur toute la largeur.

- adresse e-mail en grand, puis « Lomé, Togo » et l'heure locale (`Africa/Lome`) ;
- trois colonnes : Réalisations, Ailleurs (GitHub, LinkedIn), Contact (WhatsApp, CV, confidentialité, retour en haut) ;
- tout en bas, `GRÉGOIR SABA` sur toute la largeur, dont les lettres montent une à une à l'apparition.

## 6. Pages secondaires

Les études de cas `/realisations/[slug]/` reçoivent les mêmes jetons :

- grand titre sur deux lignes, avec le nom puis le type de projet en gris ;
- capture en pleine largeur dans une carte noire ;
- contexte, problème et solution en colonne de lecture ; technologies et liens dans une colonne latérale fixe ;
- lien vers le projet suivant sous forme de dossier.

Appliquer aussi les jetons aux pages 404 et confidentialité.

## 7. Ressources

**Portrait** : c'est la pièce maîtresse du hero. L'idéal est une nouvelle photo : buste de face ou de trois quarts, regard légèrement levé, fond uni, vêtement sombre sans marque visible, 1600 px de haut au minimum.

En attendant, détourer `src/assets/profile.jpg` : cadrer de la tête au haut de la poitrine, au-dessus de l'inscription du t-shirt, retirer tout l'arrière-plan, passer en noir et blanc. Ne modifier ni le visage ni la morphologie. Exporter en WebP et AVIF avec transparence, moins de 120 Ko sur mobile. Si le détourage des cheveux n'est pas net, le signaler au lieu de livrer un contour abîmé.

**Logos** : fichiers SVG locaux, dans leurs couleurs officielles. Un outil sans logo disponible reçoit un monogramme.

**Captures de projets** : utiliser celles de `src/assets/projects/`, sans les placer dans de fausses photos de bureau.

## 8. Contraintes techniques

- conserver Astro 7, le site statique, TypeScript et le sous-répertoire `/OpenTech_Flow/` (`withBase()` pour tous les liens internes) ;
- `src/data/site.ts` reste la source unique du contenu ;
- la politique CSP interdit les styles et scripts en ligne : pas d'attribut `style=""` dans le HTML ; décaler les lettres par des classes ou `:nth-child`, et poser les valeurs dynamiques en JavaScript avec `element.style.setProperty()` ;
- aucune ressource tierce : ni CDN, ni police distante, ni service externe ; seules exceptions, la carte Google Maps et la mesure d'audience, chargées avec l'accord du visiteur ;
- pas de bibliothèque d'animation : `position: sticky`, `IntersectionObserver`, une seule boucle `requestAnimationFrame` partagée et active seulement quand une séquence est visible ;
- un module par séquence dans `src/scripts/` (`letterRoll.ts`, `projectStack.ts`, `careerFlow.ts`, `toolDial.ts`, `clientMap.ts`), chargé depuis `main.ts` ;
- conserver le référencement : données structurées, titres, descriptions, URL, sitemap et `llms.txt` ;
- conserver les événements `data-track`.

## 9. Accessibilité

- niveau WCAG 2.2 AA ; contraste de 4,5:1 pour le texte, 3:1 pour les grands titres ;
- avec `prefers-reduced-motion: reduce` : aucun épinglage, roulement ni rotation ; tout le contenu s'affiche en listes ordinaires ;
- sans JavaScript, chaque projet, expérience et outil reste lisible ;
- le contenu des séquences est dans le HTML dès le départ, dans l'ordre logique de lecture ;
- sélecteur du hero : groupe de boutons avec `aria-pressed` ;
- cibles tactiles de 44 px au minimum, focus visible de 2 px sur tous les fonds ;
- tout mouvement continu de plus de 5 secondes dispose d'un bouton pause.

## 10. Performance

- LCP inférieur à 2,5 s, CLS inférieur à 0,05, INP inférieur à 200 ms sur mobile ;
- JavaScript total inférieur à 40 Ko compressés ;
- portrait préchargé ; images sous la ligne de flottaison en chargement différé ;
- polices : sous-ensemble latin, `font-display: swap`, deux fichiers au maximum au premier affichage.

## 11. Méthode de travail

Travaille sur une branche `refonte-design`, avec un commit par étape :

1. jetons, polices, en-tête, barre de progression et pied de page ;
2. hero avec le portrait détouré ;
3. réalisations et page `/realisations/` ;
4. services et parcours ;
5. outils et clients ;
6. méthode, tarifs, FAQ et contact ;
7. pages secondaires, thème sombre et version sans animation ;
8. tests, mesures et corrections.

Après l'étape 2, arrête-toi et montre des captures en 1440 × 900 et 390 × 844 avant de poursuivre. Construis d'abord la version statique de chaque section ; ajoute le mouvement ensuite.

Ne publie rien en production sans l'accord de Grégoir. Si une information manque, consulte `docs/A-VALIDER.md`, puis demande ; n'invente jamais un chiffre, un résultat, un client ou un avis.

## 12. Critères d'acceptation

- [ ] `npm test` passe sans erreur ;
- [ ] aucune violation CSP ni erreur dans la console ;
- [ ] rendu vérifié en 360, 390, 768, 1024, 1440 et 1920 px, sans défilement horizontal ;
- [ ] les accents de DÉVELOPPE, SÉCURISE et GRÉGOIR ne sont jamais coupés ;
- [ ] la tête recouvre le mot du hero, mais celui-ci reste lisible ;
- [ ] le défilement inverse rejoue chaque séquence proprement ;
- [ ] navigation complète au clavier, y compris l'index des projets et le menu mobile ;
- [ ] version sans animation et version sans JavaScript complètes ;
- [ ] thèmes clair et sombre vérifiés sur chaque section ;
- [ ] Lighthouse mobile : 90 ou plus en performance, 100 en accessibilité et en SEO ;
- [ ] toutes les anciennes ancres et URL fonctionnent ;
- [ ] aucun texte, chiffre ou visuel fictif dans le site.
