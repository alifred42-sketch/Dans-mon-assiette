# Audit complet des photos de Cuisine Chic Ouf ! — 3 décembre 2026

Dépôt : `alifred42-sketch/Dans-mon-assiette`  
Branche : `travail-cuisine-chic-ouf-design` (aucune modification de `main`)  
Sources contrôlées : `data/carnet.json`, les 5 fichiers de recettes PDF, les recettes tendances et les 3 modules de fêtes, `lib/carnet.ts`, `public/recipe-images/`.

## Inventaire du catalogue réellement assemblé par l'application

- Recettes du catalogue principal : **1625**
- Fiches PDF supplémentaires non fusionnées avec un titre existant : **42**
- Recettes tendances et fêtes ajoutées par les modules TypeScript : **25**
- **Total des recettes assemblées : 1692**
- Associations d'images trouvées dans le code : **1222**
- Photos WebP locales générées déjà présentes : **68**
- Images externes Pexels à remplacer : **1031**
- Images externes Unsplash à remplacer : **67**
- Images externes Pixabay à remplacer : **0**
- Recettes sans photo associée : **526**
- Identifiants en double dans l'assemblage simulé : **0**

## Décision de production

1. Conserver les **68 photos générées locales** déjà dans le dépôt.
2. Remplacer toutes les images externes (Pexels, Unsplash, Pixabay) par des créations originales Cloudflare.
3. Créer une photo pour chaque recette sans image associée.
4. Procéder par lots de 10 maximum, avec des mises en scène distinctes et adaptées aux ingrédients.
5. Montrer chaque planche avec le nom du plat et attendre la validation avant intégration au catalogue.
6. À la fin, vérifier qu'aucune URL d'image externe ne reste dans les associations actives.

## Photos retrouvées transmises par l'utilisatrice le 3 décembre au matin

Le document de 7 pages contenait 12 visuels. Trois nouveaux visuels avaient été identifiés : **fiche 213 — brandade morue/cabillaud**, **wrap chèvre chaud-miel**, **poulet façon blanquette aux champignons et carottes**. Les autres correspondent principalement à des photos déjà conservées dans les lots 223–230 et 239–248. Le ZIP de récupération créé précédemment n'est pas présent parmi les fichiers accessibles dans cette session : ces trois nouvelles images restent donc à réimporter depuis l'archive avant leur intégration, sans les régénérer.

## Lot 279–288

Les 10 photos de sauces 279–288 ont bien été générées le 3 décembre et sont conservées dans leur artefact de contrôle. Elles ne sont pas intégrées au catalogue et restent en attente de validation. Elles ne sont donc pas comptées parmi les photos locales déjà présentes.

Le détail recette par recette est dans le CSV associé.
