# Format des contenus

L'application sépare le code (app/) du contenu (content/).
Ajouter une recette ou un produit = ajouter un fichier JSON, sans toucher au code.

## Recettes : content/recipes/
- Une recette = un fichier JSON nommé par son id (ex: risotto-cremeux.json)
- Schéma : content/recipes/_schema.json
- Exemple commenté : content/recipes/exemple-risotto.json
- Rédaction par l'agent Chef, équilibre validé par le Nutritionniste

## Produits : content/produits/
- Une carte produit = un fichier JSON (marché du jour)
- Schéma : content/produits/_schema.json
- 5 catégories : vegetal, fromage, viande, poisson, herbe

## Cours : content/lessons/ (à venir)
- titre, durée, contenu (paragraphes), quiz (question, choix, bonne réponse, explication)

## Règles transverses
- themes : identifiants des univers du profil
- saisons : "toutes" ou liste parmi printemps, ete, automne, hiver
- cout : 1 à 3 par personne
- photos dans assets/ (libre de droits)
