# Tenir : le guide de crise qui marche sans Internet

Site statique 100 % hors-ligne (HTML, CSS, JS), thème terminal écran vert phosphore ou ambre.

## Contenu
1. **Scénarios réels** : 5 crises concrètes avec réflexes immédiats.
2. **Comment s'en sortir** : 13 fiches repliables (eau, énergie, nourriture, radio, monoxyde de carbone), filtres et recherche sans accents.
3. **Tester une crise** : simulateur où chaque crise pondère différemment eau, énergie, nourriture et communication, avec points faibles et conseil prioritaire.
4. **Kit de base** : checklist en 5 groupes, calculateur d'eau et de calories selon le foyer, progression sauvegardée.

## Nouveautés de cette version
- Barre des numéros d'urgence (112, 15, 18, 17, 114) toujours visible.
- Navigation clavier des onglets (flèches, Début, Fin), liens directs (`index.html#simulateur`), dernier onglet mémorisé.
- Préférences mémorisées : couleur d'écran, effet CRT (désactivé par défaut si l'appareil demande moins d'animations), curseurs du simulateur, scénario choisi.
- Accessibilité : lien d'évitement, focus visible, rôles ARIA, cibles tactiles de 44 px, contrastes, `prefers-reduced-motion`, mode contraste forcé.
- Bouton **Imprimer / PDF** : mise en page claire avec toutes les fiches dépliées.
- Contenu corrigé et complété : dosage de Javel précisé, consignes de sécurité pour le poêle fusée, nouvelle fiche CO.
- Mascotte originale en SVG dans l'en-tête : son expression change selon le score du simulateur (sourire, neutre, inquiet).
- Code : aucun `innerHTML` sur du contenu, checklist sans re-rendu (le focus n'est plus perdu), confirmation avant « tout décocher ».

## Version crise
- **[5] Urgence** : 11 situations (coupure de courant, eau, canicule, froid, CO, inondation, saignement, brûlure, arrêt cardiaque, étouffement, panne de réseau) avec « à faire dans l'ordre » et « à ne pas faire ».
- **[6] Mon plan** : fiche foyer imprimable (santé, contacts, points de rendez-vous, radio) et inventaire avec dates limites et alertes de péremption. Données stockées uniquement sur l'appareil.
- **Mode urgence** : texte plus grand, sans effets, économe en batterie, ouvre directement l'onglet Urgence.
- **Hors-ligne** : service worker et manifeste. Hébergé en HTTPS (GitHub Pages, par exemple), le site s'installe comme une application et reste disponible sans réseau après la première visite. Ouvert en double-cliquant sur `index.html`, il fonctionne aussi, sans installation.

## Ouvrir le site
Extraire l'archive puis ouvrir `index.html` dans un navigateur. Aucune connexion requise.

Ces informations sont générales et ne remplacent ni les consignes des autorités ni un avis médical.
