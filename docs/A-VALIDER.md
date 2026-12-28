# Points à valider par Grégoir SABA

Les informations ci-dessous sont incertaines ou ont été rédigées pendant la refonte. Elles sont conservées en l'état ou formulées prudemment, en attendant une confirmation. Elles se modifient toutes dans `src/data/site.ts`, sauf mention contraire.

## Contenu à confirmer

| Élément | Situation actuelle | Action attendue |
| --- | --- | --- |
| Activité indépendante « depuis 2021 » | Reprise de l'ancien site | Confirmer l'année |
| Licence en sciences informatiques, option sécurité informatique | Intitulé des attestations, conservé ; le CV de décembre 2026 écrit « licence professionnelle en sécurité informatique » | Confirmer l'intitulé exact du diplôme |
| INNOVE CORP | Présenté à la fois comme employeur (parcours) et comme client (réalisations, clients) | Confirmer cette double présentation |
| Portrait (`src/assets/portrait-hero.png` et `portrait-face.png`) | Photo de face fournie par Grégoir, détourée et passée en noir et blanc ; 1080 px de haut | Facultatif : fournir l'original en 1600 px de haut ou plus |
| Images de trois réalisations (gestionnaire de projets, analyse Wireshark, serveur Linux) | Images d'illustration, signalées comme telles sur les études de cas | Fournir de vraies captures |
| Capture de la plateforme de vidéo à la demande | Le logo Netflix y est visible | Fournir une capture sans marque tierce |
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
| Délai de réponse « sous 24 h ouvrées » et garantie de 30 jours | Repris de l'ancien site | Confirmer que ces engagements sont tenables |
| CV PDF | Fichier Canva de novembre 2025, intitulé « Stagiaire en cybersécurité » | Remplacer par un CV à jour, au format texte (accessible) |

## Éléments retirés, à rétablir seulement avec preuve

- **Témoignages** (Jean K., Sarah M., Paul A.) : impossibles à vérifier, photos identiques ; retirés. Pour en ajouter, obtenir un avis écrit et l'autorisation de publier le nom et l'entreprise ;
- **compteurs** « 50+ projets, 4+ années, 10+ audits » : non justifiés ; retirés ;
- **références Twitter** (`@GregoirSABA`) : compte non vérifié ; retiré des métadonnées ;
- **vidéo d'arrière-plan du hero** (`hero.mp4`) : droits d'utilisation non vérifiés ; retirée pendant la refonte (voir `DESIGN.md`, section 2) ;
- **sortie simulée « Security Hardening Audit: PASSED »** dans la console : pouvait laisser croire à un audit réel ; retirée.

## Ressources à fournir

- le fichier vectoriel d'origine du logo, s'il existe : le symbole du site (`src/components/LogoMark.astro`) a été redessiné en SVG d'après un PNG de 500 px ;
- les codes de vérification Google Search Console et Bing Webmaster Tools (emplacement prévu dans `src/layouts/BaseLayout.astro`).
