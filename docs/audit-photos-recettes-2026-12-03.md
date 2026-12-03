# Audit complet des photos de Cuisine Chic Ouf ! — 3 décembre 2026

Dépôt : `alifred42-sketch/Dans-mon-assiette`  
Branche : `travail-cuisine-chic-ouf-design` (aucune modification de `main`)  
Sources contrôlées : catalogue principal, fichiers PDF ajoutés, modules tendances/fêtes, `lib/carnet.ts` et dossier `public/recipe-images/`.

## Inventaire de l'application assemblée

- Recettes du catalogue principal : **1 625**
- Fiches PDF supplémentaires non fusionnées avec une recette existante : **42**
- Recettes tendances et fêtes ajoutées par les modules TypeScript : **25**
- **Total réellement assemblé par l'application : 1 692 recettes**
- Lignes d'images déclarées dans le code : **1 222**
- Parmi elles, 56 sont remplacées par une photo générée plus récente dans le second bloc de surcharge. Le nombre d'associations actives uniques est donc **1 166**.
- Photos générées locales déjà présentes : **68**
- Images externes Pexels encore actives : **1 031**
- Images externes Unsplash encore actives : **67**
- **Total d'images externes à remplacer : 1 098**
- Recettes sans photo associée : **526**

Le CSV associé détaille les 1 692 recettes, leur identifiant, leur source et leur état photo.

## Travail déjà sécurisé

- Les **68 créations locales** sont conservées.
- Les 10 premières photos générées et intégrées avaient encore d'anciens crédits Pexels/Unsplash dans les métadonnées. Ces crédits ont été corrigés dans `lib/carnet.ts` : elles sont désormais indiquées comme créations Cloudflare.
- Les 56 anciennes références externes remplacées par le bloc `generatedRecipeImages` ne sont pas comptées comme images externes actives.
- Aucun changement n'a été poussé sur `main`.

## Photos transmises par l'utilisatrice le 3 décembre au matin

Le document de 7 pages contenait 12 visuels. Trois nouvelles images avaient été identifiées : **fiche 213 — brandade morue/cabillaud**, **wrap chèvre chaud-miel**, **poulet façon blanquette aux champignons et carottes**. Les autres correspondent principalement à des photos déjà conservées dans les lots 223–230 et 239–248. Le ZIP de récupération créé précédemment n'est pas présent parmi les fichiers accessibles dans cette session : ces trois nouvelles images restent à réimporter depuis l'archive avant leur intégration, sans les régénérer.

## Lot 279–288

Les 10 photos de sauces 279–288 ont été générées le 3 décembre et sont conservées dans leur artefact de contrôle. Elles ne sont pas intégrées au catalogue et restent en attente de validation.

## Règle de production

Remplacer les images externes et créer celles qui manquent par lots de 10 maximum. Chaque photo doit respecter la recette réelle et avoir sa propre mise en scène, avec validation visuelle avant intégration. L'objectif final est qu'aucune photo Pexels, Unsplash ou autre banque externe ne reste dans l'application.
