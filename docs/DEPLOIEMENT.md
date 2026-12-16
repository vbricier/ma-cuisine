# Deploiement de Ma Cuisine (pipeline v9+)

## Architecture deployee (branche gh-pages)
- `index.html` : charge React 18.3.1 et ReactDOM depuis jsDelivr (repli unpkg), puis `app-vN.js` (JavaScript pur precompile). **Plus de Babel dans le navigateur** (abandonne : compilation silencieuse en echec sur vieux iOS).
- `app-vN.js` : code JSX (`app.js`) compile en `React.createElement(...)`.
- `app.js` : source JSX (reference pour les modifications).
- `content-bundle.json` : tout le contenu (recettes/cours/produits) en 1 requete, construit par le GitHub Action `.github/workflows/bundle.yml` a chaque push sur main.
- Chargeur : cache localStorage (`ma-cuisine-cache-recettes` etc.), recettes de secours (`RECETTES_SECOURS`) affichees apres 10 s, tracage `window.__etat` affiche dans le bandeau de chargement au bout de 15 s.

## Procedure de mise a jour
1. Modifier `app.js` (source JSX) sur gh-pages.
2. Compiler : `node tools/compile-jsx.js app.js app-vN.js` puis `node --check app-vN.js`.
3. Test comportemental : harnais mini-React (rendre l'App complete avec stubs localStorage/fetch/document).
4. Pousser `app.js` + `app-vN.js` et mettre a jour `index.html` (LIBS : `["app", "app-vN.js", "app-vN.js"]` + marqueur "Ma Cuisine… vN" a l'ecran de chargement, pour distinguer les versions en cache).

## Regles de compatibilite iOS
- Pas de `?.` ni `??` (iOS < 13.4) : utiliser `(a && a.b)`, `(a || 1)`.
- JSX equilibre : chaque balise ouverte doit etre fermee (verifier avec un comptage programmatique, pas seulement une relecture LLM).
- Object spread `{...x}` OK (iOS 11.3+), async/await OK (iOS 11+).
