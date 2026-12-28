# Points à valider par Grégoir SABA

Les informations ci-dessous sont incertaines ou ont été rédigées pendant la refonte. Elles sont conservées en l'état ou formulées prudemment, en attendant une confirmation. Elles se modifient toutes dans `src/data/site.ts`, sauf mention contraire.

## Contenu à confirmer

| Élément | Situation actuelle | Action attendue |
| --- | --- | --- |
| Activité indépendante « depuis 2021 » | Reprise de l'ancien site | Confirmer l'année |
| « Gestionnaire de projets » et « PHP Adventure » | Repris de l'ancien site ; code non retrouvé sur GitHub | Confirmer les fonctions et les technologies, ou fournir le code |
| Licence en sécurité informatique | Intitulé court, compatible avec les attestations et avec le CV | Facultatif : indiquer l'intitulé exact du diplôme |
| INNOVE CORP | Présenté comme employeur, y compris sur l'étude de cas et dans les références | Facultatif : signaler une prestation antérieure à mai 2026 |
| Portrait (`src/assets/portrait-hero.png` et `portrait-face.png`) | Photo de face fournie par Grégoir, détourée et passée en noir et blanc ; 1080 px de haut | Facultatif : fournir l'original en 1600 px de haut ou plus |
| Images de trois réalisations (gestionnaire de projets, analyse Wireshark, serveur Linux) | Images d'illustration, signalées comme telles sur les études de cas | Fournir de vraies captures |
| Capture de la plateforme de vidéo à la demande | Logo d'une marque tierce masqué | Facultatif : fournir une nouvelle capture |
| TopClean : description et technologies | Établies à partir du site public (Laravel, Livewire, Bootstrap, Google Tag Manager, formulaire de devis) | Confirmer le rôle de Grégoir et les technologies |
| Niveaux de compétence | Repris de l'ancien site, sans pourcentage | Ajuster si nécessaire |
| Docker, Nginx, Git, Wireshark et Burp Suite | Affichés dans le cadran des outils sans niveau, car aucun n'a été déclaré | Indiquer un niveau dans `SKILLS`, puis le relier dans `TOOLBOX` |
| INNOVE CORP : technologies | Ancien site : React, Tailwind, Netlify ; affiché : Laravel, Blade, Livewire | Confirmer |
| ETTIAM : technologies | Ancien site : HTML, CSS, JavaScript ; affiché : PHP, Bootstrap 5 | Confirmer |
| ETTIAM : adresse | Le site d'ETTIAM déclare `ettiam.com` comme adresse canonique mais ses liens pointent vers `ettiam.net` | Corriger sur le site d'ETTIAM |
| Business Connect | Description reprise de l'ancien site | Préciser le rôle de Grégoir et les fonctionnalités |
| Ahoeflix | Lien et capture de la page d'accueil présents ; statut (en ligne, en test) non précisé | Confirmer le statut |
| Projets personnels (boutique, portail universitaire, VOD, etc.) | Descriptions reprises de l'ancien site | Ajouter un lien vers le dépôt GitHub (`repoUrl`) si public |
| Texte « vision » de la section À propos | Rédigé pendant la refonte | Relire et adapter à vos mots |
| Réponse « sous 48 h ouvrées », appels sur rendez-vous et garantie de 30 jours | Délai porté de 24 à 48 h, par prudence avec un poste salarié | Confirmer que ces engagements sont tenables |

## Éléments retirés, à rétablir seulement avec preuve

- **Témoignages** (Jean K., Sarah M., Paul A.) : impossibles à vérifier, photos identiques ; retirés. Pour en ajouter, obtenir un avis écrit et l'autorisation de publier le nom et l'entreprise ;
- **compteurs** « 50+ projets, 4+ années, 10+ audits » : non justifiés ; retirés ;
- **références Twitter** (`@GregoirSABA`) : compte non vérifié ; retiré des métadonnées ;
- **vidéo d'arrière-plan du hero** (`hero.mp4`) : droits d'utilisation non vérifiés ; retirée pendant la refonte (voir `DESIGN.md`, section 2) ;
- **sortie simulée « Security Hardening Audit: PASSED »** dans la console : pouvait laisser croire à un audit réel ; retirée.

## Ressources à fournir

- le fichier vectoriel d'origine du logo, s'il existe : le symbole du site (`src/components/LogoMark.astro`) a été redessiné en SVG d'après un PNG de 500 px ;
- les codes de vérification Google Search Console et Bing Webmaster Tools (emplacement prévu dans `src/layouts/BaseLayout.astro`).
