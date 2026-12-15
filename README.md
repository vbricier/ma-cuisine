# Ma Cuisine — Application

Application web installable (PWA) qui charge automatiquement les recettes depuis `content/recipes/` du dépôt.

## Utiliser l'app
1. Dans le dépôt GitHub : **Settings → Pages**
2. Source : **Deploy from a branch** → branche **gh-pages** → dossier **/(root)**
3. Après 1-2 min, l'app est disponible sur `https://vbricier.github.io/ma-cuisine/`
4. Sur téléphone : ouvrir le lien puis « Ajouter à l'écran d'accueil » pour l'installer comme une app

## Contenu
- Ajouter une recette = ajouter un fichier JSON dans `content/recipes/` (branche main)
- L'app la charge automatiquement, sans déploiement supplémentaire

## Données personnelles
Profil, carnet, frigo et scores sont stockés localement sur l'appareil (localStorage). Rien n'est envoyé.
