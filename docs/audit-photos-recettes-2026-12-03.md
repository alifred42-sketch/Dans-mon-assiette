# Audit des images recettes — 3 décembre 2026

Branche contrôlée : `travail-cuisine-chic-ouf-design`  
Dépôt : `alifred42-sketch/Dans-mon-assiette`  
Catalogue : `data/carnet.json`  
Association des images : `lib/carnet.ts`  
Dossier local : `public/recipe-images/`

## Résultat de l'inventaire

- Recettes dans le catalogue : **1625**
- Images locales présentes dans le dépôt : **12**
- Images externes Pexels à remplacer : **0**
- Images externes Unsplash à remplacer : **0**
- Images externes Pixabay à remplacer : **0**
- Autres références externes à contrôler : **644**
- Recettes sans image associée : **969**

**Règle de destination :** aucune image externe ne doit subsister dans l'application finale. Les images locales déjà générées sont conservées et ne doivent pas être régénérées.

## Actions immédiates

1. Conserver les 12 images locales déjà présentes.
2. Corriger les crédits des images locales qui portent encore une ancienne URL/crédit Pexels ou Unsplash, sans toucher au fichier image.
3. Remplacer les images externes par des créations originales, par lots de 10 maximum, avec contrôle visuel avant intégration.
4. Créer les images manquantes, toujours à partir des ingrédients réels de chaque recette.
5. Contrôler à la fin qu'aucune URL d'image Pexels, Unsplash ou Pixabay ne subsiste.

## Précision sur le périmètre

Cet inventaire porte sur les **1 625 recettes du catalogue complet**, et pas uniquement sur les 288 premières fiches du chantier photo. Les lignes du CSV donnent le statut individuel de chaque recette.

Les photos 279–288 ont été générées dans un lot de contrôle séparé le 3 décembre. Elles ne sont pas ajoutées au catalogue et restent en attente de validation ; elles ne sont donc pas comptées parmi les 12 images locales déjà intégrées.

