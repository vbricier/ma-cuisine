window.__etat = "code de l app execute";

// ============================================================
// Données de démonstration (à terme : content/recipes/ en JSON)
// ============================================================

let RECETTES = [];
let COURS = [];
let PRODUITS = {
  vegetal: [], fromage: [], viande: [], poisson: [], herbe: [],
  oeuf: [{
    id: "oeufs", nom: "L'œuf", emoji: "🥚", categorie: "oeuf", mots: ["œuf", "oeuf"],
    provenance: "Domestiqué il y a 8000 ans en Inde et en Chine, l'œuf de poule est devenu un aliment universel",
    saison: "Toute l'année, mais les poules pondent moins en hiver",
    cuisson: "3 minutes pour un mollet, 9 minutes pour un dur, ou 2-3 minutes à la poêle à feu moyen",
    accords: "Le pain, le beurre, le fromage, les asperges, le jambon, la mayonnaise",
    info: "La fraîcheur d'un œuf se teste à l'eau : il coule à plat quand il est vieux, il se tient debout quand il est frais.",
  }],
};

const EMOJIS = {
  "risotto-cremeux": "🍄", "poulet-roti": "🍗", "madeleines": "🐚", "ramen-maison": "🍜",
  "oeuf-parfait": "🥚", "boeuf-bourguignon": "🍲", "hachis-parmentier": "🥔",
  "soupe-a-loignon": "🧅", "quiche-lorraine": "🥧", "croque-monsieur-bistro": "🥪",
  "moules-marinières": "🦪", "tartiflette": "🧀", "salade-chevre-chaud": "🥗",
  "oeufs-mimosa": "🥚", "tarte-tatin": "🍎", "tarte-citron-meringuee": "🍋",
  "fondant-chocolat": "🍫", "creme-brulee": "🍮", "choux-creme": "🍥",
  "tarte-pommes": "🥧", "mousse-chocolat": "🍫", "carbonara": "🍝",
  "pizza-margherita": "🍕", "lasagnes-bolognaise": "🥘", "cacio-e-pepe": "🧀",
  "pates-pesto": "🌿", "tiramisu": "🍰", "pad-thai": "🍤", "curry-coco-poulet": "🍛",
  "boeuf-gingembre": "🥩", "gyoza-poulet": "🥟", "riz-cantonais": "🍚",
  "nouilles-sautees-vegetables": "🥡", "curry-lentilles-corail": "🍲",
  "burger-vegetarien": "🍔", "lasagnes-legumes": "🍝", "tarte-salee-tomate-moutarde": "🥧",
  "chili-vegetarien": "🌶️", "veloute-potimarron": "🎃", "falafels-maison": "🧆",
  "pates-ricotta-courgette": "🍋", "blanquette-veau": "🍲", "cassoulet": "🥘",
  "souffle-fromage": "🧁", "steak-poivre": "🥩", "gratin-dauphinois": "🥔",
  "saumon-unilaterale": "🐟", "poulet-basquaise": "🍗", "clafoutis-cerises": "🍒",
  "cheeseburger-bistro": "🍔", "poke-bowl-saumon": "🥗", "houmous-maison": "🧆",
  "galette-complete": "🥞", "tarte-fine-tomate-chevre": "🍕",
  "pot-au-feu": "🫕", "raclette-four": "🫕", "salade-nicoise": "🥗",
  "oeufs-brouilles-cremeux": "🍳", "gigot-agneau-romarin": "🐑", "ratatouille": "🍆",
  "pain-campagne": "🍞", "brioche-maison": "🥐", "far-breton": "🍮",
  "financiers-amande": "🍪", "osso-buco-milanais": "🍖", "gnocchi-sauce-tomate": "🥟",
  "panzanella": "🥗", "vitello-tonnato": "🍖", "makis-saumon": "🍣",
  "bo-bun-boeuf": "🍜", "tempura-legumes": "🍤", "poulet-karaage": "🍗",
  "fish-chips-maison": "🍟", "chouquette-creme-patisserie": "🍩"
};

// Listes intégrées : plus besoin de l'API GitHub (fiable même hors ligne du CDN d'API)
const RECETTES_IDS = ["aligot-aubrac-lozere","aligot-aveyronnais","aligot-aveyronnais-2","banh-mi-porc-grille","bibimbap-correen-equilibre","bibimbap-royal","blanquette-veau","bo-bun-boeuf","boeuf-bourguignon","boeuf-gingembre","boeuf-loc-lac-epice","boeuf-loc-lac-rapide","boeuf-loc-lac-rapide-2","brioche-maison","buche-noel-chocolat-noisette","buche-noel-chocolat-noisette-2","buche-noel-classique","buche-noel-classique-2","burger-vegetarien","cacio-e-pepe","carbonara","carottes-glacees-miel-sesame","cassoulet","chapon-roti-herbes-fines","cheeseburger-bistro","chili-vegetarien","chouquette-creme-patisserie","choux-creme","clafoutis-cerises","confit-canard-pommes-sarladaises","confit-de-canard-crispy","confit-de-canard-croustillant","coq-au-vin-rouge","coq-au-vin-tradition","coq-au-vin-traditionnel","creme-brulee","croque-monsieur-bistro","curry-coco-poulet","curry-lentilles-corail","curry-pois-chiches-coco","curry-pois-chiches-coco-2","curry-pois-chiches-epinards","dahl-cremeux-lentilles","dahl-cremeux-lentilles-coco","dahl-cremeux-lentilles-corail","dinde-aux-marrons","dinde-aux-marrons-festive","dinde-aux-marrons-reveillon","eclairs-chocolat-parfaits","eclairs-chocolat-parfaits-2","eclairs-chocolat-parfaits-3","falafels-maison","far-breton","financiers-amande","fish-chips-maison","focaccia-genovese-herbes","foie-gras-mi-cuit","foie-gras-mi-cuit-mais-facile","foie-gras-mi-cuit-maison","foie-gras-mi-cuit-maison-2","fondant-chocolat","galette-complete","galette-rois-framboise","galette-rois-frangipane-maison","gigot-agneau-romarin","gnocchi-sauce-tomate","gratin-dauphinois","gratin-dauphinois-revisite-aux-cepes","gratin-dauphinois-traditionnel","gyoza-poulet","hachis-parmentier","houmous-maison","huitres-chaudes-creme-epinards","huitres-chaudes-gratinees","katsu-curry-maison","katsu-curry-maisone","katsu-curry-poulet","kouign-amann-breton","kouign-amann-tradition","lasagnes-bolognaise","lasagnes-legumes","makis-saumon","moules-marinières","mousse-chocolat","nouilles-sautees-vegetables","nouilles-soba-poulet-teriyaki","oeufs-brouilles-cremeux","oeufs-mimosa","okonomiyaki-facile","okonomiyaki-legumes","okonomiyaki-legumes-2","okonomiyaki-maison","omelette-aux-fines-herbes-et-fromage-de-chevre","omelette-confiture-fraises","omelette-espagnole-pommes-de-terre-poivrons","osso-buco-milanais","pad-thai","pain-campagne","panna-cotta-vanille-framboise","panna-cotta-vanille-framboise-2","panzanella","paris-brest-classique","paris-brest-classique-2","paris-brest-classique-3","paris-brest-maison","pates-pesto","pates-ricotta-courgette","pizza-margherita","poke-bowl-saumon","pot-au-feu","poulet-basquaise","poulet-karaage","poulet-mijote-cidre-creme","poulet-mijote-cidre-epices","poulet-mijote-citron-confit","poulet-rotis-miel-citron-glaces","quesadilla-3-fromages","quesadilla-poulet-fromage","quiche-lorraine","raclette-four","ratatouille","risotto-champignons-creme-truffee","risotto-champignons-truffe-express","risotto-milanais-safran","risotto-milanais-safran-2","risotto-milanais-safran-3","risotto-milanais-safran-4","risotto-potimarron-cremeux","risotto-potimarron-noisette","riz-cantonais","riz-saute-thai-legumes","salade-chevre-chaud","salade-chutney-tomate","salade-escalope-chutney-tomate","salade-escalope-chutney-tomate-2","salade-nicoise","saltimbocca-veau-prosciutto","saltimbocca-veau-prosciutto-2","saltimbocca-veau-prosciutto-3","samoussas-legers-vegetariens","samoussas-legumes-croustillants","samoussas-poulet-curcuma","sauce-rapide-echalote-vin-rouge","saumon-glace-teriyaki-chou-noir","saumon-lentilles-citron-confit","saumon-unilaterale","saute-de-legumes-au-tofu-et-sauce-soja","saute-de-porc-aux-pommes-et-cidre","souffle-fromage","soupe-a-loignon","soupe-minute-marmelade-orange","steak-poivre","tarte-citron-meringuee","tarte-epinards-feta-pate-brisee","tarte-epinards-feta-pate-brisee-2","tarte-fine-tomate-chevre","tarte-pommes","tarte-salee-tomate-moutarde","tarte-tatin","tartiflette","tempura-legumes","tiramisu","toast-citrons-confits","toast-citrons-confits-marmelade","truffes-chocolat-coco","truffes-chocolat-noisette","truffes-chocolat-noix-coco","veloute-potimarron","vitello-tonnato","ramen-miso-crevettes","yakitori-poulet-maison","onigiri-saumon-menthe","gyudon-boeuf-oignons","miso-soupe-tofu-wakame","udon-boeuf-sauce-soja","tamago-sando","katsu-sando","pho-boeuf-simplifie","nems-porc-croustillants","mapo-tofu-sichuan","poulet-general-tso","riz-saute-ananas-crevettes","soupe-wonton-porc","poulet-cacahuete-thai","tacos-poulet-croustillant","kebab-maison-poulet","smash-burger-oignon","frites-patate-douce-paprika","panini-caprese","veloute-betterave-chevre","risotto-citron-petits-pois","tartine-chevre-miel-figues","chou-fleur-roti-cumin","cookies-chocolat-noisette","brownie-chocolat-noix","financiers-pistache","hot-dog-gourmet","crumble-pomme-amandes"];
const COURS_IDS = ["cours-couteaux","cours-cuissons","cours-epices","cours-fromages","cours-noel","cours-oeufs","cours-patisserie","cours-poissons","cours-riz-pates","cours-sucre","cours-vinaigrettes","cours-sauces","cours-legumes"];
const PRODUITS_IDS = ["ail","oignon","oeufs","creme","carotte","pomme-de-terre","citron","champignons","parmesan","coriandre","epinards","gingembre","thym","poivron","persil","tomate","riz","lardons","saumon","crevettes","basilic","betterave","cabillaud","camembert","cantal","ciboulette","echalote","filet-mignon","gigot-agneau","laurier","menthe","poireau","romarin","sardine","vanille","noisette","amande","fraise","cerise","courgette","aubergine","petits-pois","chataigne","potimarron","chou-fleur","fenouil","moules","huitres","thon","poulet","boeuf","canard","chocolat-noir","chou-noir"];

const RAW = "https://raw.githubusercontent.com/vbricier/ma-cuisine/main/content/";

function avecDelai(promesse, ms) {
  return Promise.race([
    promesse,
    new Promise((_, rejette) => setTimeout(() => rejette(new Error("delai depasse")), ms)),
  ]);
}

let BUNDLE = null;
async function chargerBundle() {
  if (BUNDLE !== null) return;
  BUNDLE = await avecDelai(fetch("content-bundle.json", { cache: "no-cache" }).then(r => r.json()), 15000).catch(() => ({}));
  if (!BUNDLE || typeof BUNDLE !== "object") BUNDLE = {};
}
function chargerFichier(dossier, id) {
  if (BUNDLE && BUNDLE[dossier] && BUNDLE[dossier][id]) return Promise.resolve(BUNDLE[dossier][id]);
  return avecDelai(fetch(RAW + dossier + "/" + id + ".json").then(r => r.json()), 8000).catch(() => null);
}

async function chargerRecettes() {
  await chargerBundle();
  const recettes = await Promise.all(RECETTES_IDS.map(id => chargerFichier("recipes", id)));
  const ok = recettes.filter(Boolean);
  if (!ok.length) throw new Error("aucune recette chargee");
  return ok.map(r => ({
    ...r,
    image: EMOJIS[r.id] || r.emoji || "🍽️",
    ingredients: (r.ingredients || []).map(i => (typeof i === "string" ? i : i.quantite + " de " + i.nom)),
  }));
}

async function chargerCours() {
  await chargerBundle();
  const cours = await Promise.all(COURS_IDS.map(id => chargerFichier("lessons", id)));
  return cours.filter(Boolean).map(c => ({ ...c, image: c.emoji || "📘" }));
}

async function chargerProduits() {
  await chargerBundle();
  const produits = await Promise.all(PRODUITS_IDS.map(id => chargerFichier("produits", id)));
  const parCat = { vegetal: [], fromage: [], viande: [], poisson: [], herbe: [], oeuf: [] };
  produits.filter(Boolean).forEach(p => { if (parCat[p.categorie]) parCat[p.categorie].push(p); });
  return parCat;
}

function saveCache(nom, donnees) {
  try { localStorage.setItem("ma-cuisine-cache-" + nom, JSON.stringify(donnees)); } catch (e) {}
}
function loadCache(nom) {
  try { return JSON.parse(localStorage.getItem("ma-cuisine-cache-" + nom) || "null"); } catch (e) { return null; }
}

const RECETTES_SECOURS = [
  {
    id: "boeuf-bourguignon", titre: "Bœuf bourguignon", categorie: "Bistronomie",
    themes: ["francaise", "bistronomie"], saisons: ["automne", "hiver"],
    difficulte: 3, temps: "3 h", image: "🍲", portions: 6, cout: 2,
    ingredients: ["1,2 kg de paleron", "200 g de lardons", "4 carottes", "2 oignons", "75 cl de vin rouge", "1 bouquet garni"],
    etapes: ["Saisir la viande par fournées.", "Suer oignons et carottes, farine.", "Déglacer au vin, ajouter bouillon et viande.", "Four 150 °C, 2 h 15."],
    conseil: "Ne salez qu'à la fin : le vin réduit et concentre le sel.",
    anecdote: "Un plat de paysans devenu classique : le vin attendrit les morceaux les moins nobles.",
    equilibre: "Servez avec des pommes de terre vapeur et une salade verte.",
  },
];

COURS = [
  {
    id: "cours-sauces",
    titre: "Les 5 sauces mères",
    image: "🥣",
    duree: "4 min",
    contenu: [
      "La cuisine française classique repose sur 5 sauces mères, inventées et codifiées par Carême au XIXe siècle, puis complétées par Escoffier.",
      "1. La béchamel : lait, roux blanc. Elle donne la sauce Mornay (avec fromage).",
      "2. La sauce veloutée : fond blanc + roux. Elle donne la sauce suprême (avec crème).",
      "3. L'espagnole : fond brun + roux brun. Base du jus de viande et de la sauce bordelaise.",
      "4. La sauce tomate : tomate, carotte, oignon, bouquet garni.",
      "5. La hollandaise (ajoutée par Escoffier) : beurre et jaunes d'œufs émulsionnés, citron.",
      "Toutes les petites sauces de la cuisine française dérivent de ces 5 là. Maitriser une sauce mère, c'est avoir accès à des dizaines de déclinaisons.",
    ],
    quiz: [
      {
        question: "Qui a ajouté la sauce hollandaise à la liste des sauces mères ?",
        choix: ["Carême", "Escoffier", "Bocuse", "Vatel"],
        reponse: 1,
        explication: "Carême en avait codifié 4 ; Escoffier a ajouté la hollandaise et la tomate pour arriver à la liste moderne.",
      },
      {
        question: "Que contient un roux ?",
        choix: ["Farine et eau", "Farine et beurre", "Farine et lait", "Œufs et farine"],
        reponse: 1,
        explication: "Le roux est un mélange de farine et de beurre cuit ensemble : c'est lui qui épaissit béchamel et veloutés.",
      },
      {
        question: "La sauce Mornay est une béchamel enrichie de...",
        choix: ["Champignons", "Vin blanc", "Fromage", "Moutarde"],
        reponse: 2,
        explication: "La sauce Mornay ajoute gruyère ou parmesan à la béchamel : c'est la sauce des croque-monsieur et des gratins.",
      },
      {
        question: "La hollandaise est une émulsion de...",
        choix: ["Huile et moutarde", "Beurre et jaunes d'œufs", "Crème et citron", "Lait et farine"],
        reponse: 1,
        explication: "Le beurre clarifié est émulsionné dans les jaunes à basse température, puis acidulé au citron.",
      },
      {
        question: "Quelle sauce mère sert de base à la sauce bordelaise ?",
        choix: ["La béchamel", "La tomate", "L'espagnole", "La veloutée"],
        reponse: 2,
        explication: "La bordelaise est une espagnole réduite au vin rouge et moelle d'os, parfumée à l'échalote.",
      },
    ],
  },
  {
    id: "cours-saisons",
    titre: "Manger de saison",
    image: "🥕",
    duree: "3 min",
    contenu: [
      "Un légume de saison a plus de goût, plus de nutriments et coûte moins cher : logique, il pousse près de chez vous au bon moment.",
      "Printemps : asperges, radis, petits pois, fraises.",
      "Été : tomates, courgettes, aubergines, poivrons, melons.",
      "Automne : champignons, potimarron, choux, figues, raisin.",
      "Hiver : poireaux, endives, citrons, châtaignes.",
      "La cuisine française classique est construite sur ce rythme : le potage de poireaux d'hiver, la ratatouille d'été. Cuisiner de saison, c'est suivre l'intuition de générations de cuisiniers.",
    ],
    quiz: [
      {
        question: "Quel légume est typique de l'hiver ?",
        choix: ["La courgette", "Le poireau", "Les petits pois", "La tomate"],
        reponse: 1,
        explication: "Le poireau est roi de novembre à mars : c'est la base du potage par excellence, le potage Parmentier.",
      },
      {
        question: "Pourquoi un produit de saison a-t-il plus de goût ?",
        choix: [
          "Il est cueilli à maturité au bon moment",
          "Il contient plus de sucre ajouté",
          "Il est toujours importé",
          "Il est plus gros",
        ],
        reponse: 0,
        explication: "Cueilli à maturité naturelle, il a pu développer ses arômes, contrairement aux fruits cueillis verts pour supporter le transport.",
      },
      {
        question: "La ratatouille se cuisine plutôt...",
        choix: ["En hiver", "En été", "Toute l'année", "Au printemps"],
        reponse: 1,
        explication: "Tomates, courgettes, aubergines, poivrons : tous les légumes de la ratatouille mûrissent en été en Provence.",
      },
      {
        question: "Quel fruit est de saison au printemps ?",
        choix: ["La figue", "La fraise", "Le raisin", "La clémentine"],
        reponse: 1,
        explication: "Les fraises (de vrai printemps) arrivent d'avril à juin, avec les asperges et les radis.",
      },
      {
        question: "Le potimarron se récolte...",
        choix: ["Au printemps", "En été", "En automne", "Toute l'année"],
        reponse: 2,
        explication: "Les courges d'hiver comme le potimarron se récoltent en automne et se conservent des mois.",
      },
    ],
  },
];

// ============================================================
// Carte d'identité des produits (5 par jour : végétal, fromage, viande, poisson, herbe)
// ============================================================

PRODUITS = {
  vegetal: [
    {
      nom: "Le potimarron",
      emoji: "🎃",
      provenance: "Originaire du Japon, adopté par les potagers français ; star des marchés d'automne",
      saison: "Automne & hiver",
      cuisson: "Au four en 2 h à 180 °C coupé en deux, ou en soupe après 20 min de cocotte",
      accords: "Sa texture sucrée fond avec le châtaigne, la sauge, la crème et le parmesan",
      info: "Son nom vient de « potiron » + « bonbon » : c'est le seul potiron dont la peau se mange, pas besoin de l'éplucher !",
    },
    {
      nom: "La tomate ancienne",
      emoji: "🍅",
      provenance: "Originaire des Andes, arrivée en Europe au XVIe siècle via l'Espagne",
      saison: "Été",
      cuisson: "Crue pour garder tout son goût, ou confite 2 h au four à 120 °C",
      accords: "Le basilic, le mozzarella di bufala, l'huile d'olive et une pincée de fleur de sel",
      info: "Une tomate cueillie verte ne mûrit jamais vraiment : elle ne produit plus d'arômes après la récolte. D'où le goût des tomates d'hiver... d'oiseau.",
    },
    {
      nom: "L'asperge verte",
      emoji: "🌱",
      provenance: "Vallée du Rhône et Landes, récolte exclusivement d'avril à juin",
      saison: "Printemps",
      cuisson: "3 à 5 min dans l'eau bouillante, ou rôtie 8 min au four avec huile d'olive",
      accords: "L'œuf (mollet ou mayonnaise), le jambon blanc, la sauce hollandaise",
      info: "L'asperge verte pousse à l'air libre (pas sous terre comme la blanche), c'est la photosynthèse qui la colore et lui donne son goût plus marqué.",
    },
  ],
  fromage: [
    {
      nom: "Le comté 24 mois",
      emoji: "🧀",
      provenance: "Jura, fruits de 4000 fermes, meules de 40 kg affinées dans des « fruitières »",
      saison: "Toute l'année, meilleur en hiver quand il accompagne les plats montagnards",
      cuisson: "Râpé sur une tartiflette, ou simplement à température ambiante 1 h avant dégustation",
      accords: "Le vin jaune du Jura, les noix, le pain de campagne, le miel d'acacia",
      info: "Une meule de comté nécessite environ 500 litres de lait. Chaque meule a un goût unique : c'est le « terroir » de chaque fruitière qui s'exprime.",
    },
    {
      nom: "Le chèvre frais",
      emoji: "🐐",
      provenance: "Vallée de la Loire, berceau historique de l'élevage caprin en France",
      saison: "Printemps & été, quand les chèvres pâturent",
      cuisson: "Rôti 10 min au four sur une tartine, ou en cheesecake salé",
      accords: "Le miel, la betterave, le poivre noir concassé, une baguette tiède",
      info: "Le chèvre frais se digère plus facilement que le fromage de vache : ses graisses sont plus fines. C'est aussi le fromage le moins calorique.",
    },
  ],
  viande: [
    {
      nom: "Le filet de boeuf",
      emoji: "🥩",
      provenance: "Race charolaise ou limousine, élevages du Massif Central",
      saison: "Toute l'année, pièce de fêtes par excellence",
      cuisson: "Saisir 2 min par face à feu très vif puis 8 min à 180 °C : rosé parfait à 55 °C à coeur",
      accords: "La sauce bordelaise, les pommes purée, les cèpes, le poivre vert",
      info: "Le filet est le muscle qui ne travaille presque jamais : c'est pour ça qu'il est si tendre... et si cher. Un boeuf de 700 kg n'en offre que 2 kg.",
    },
    {
      nom: "Le magret de canard",
      emoji: "🦆",
      provenance: "Sud-Ouest, gavage du canard de Barbarie pour le foie gras",
      saison: "Automne & hiver, pleine saison du canard",
      cuisson: "Côté gras 8 min à feu doux (jeter le gras au fur et à mesure), côté chair 3 min, puis 10 min de repos",
      accords: "Le miel, les figues, l'orange, le vinaigre de framboise",
      info: "« Magret » signifie « maigre » en gascon : c'est le muscle de poitrine du canard gavé. Bonne nouvelle, une seule cuisson réussie et tu as 3 cl de graisse de canard pour la suite.",
    },
  ],
  poisson: [
    {
      nom: "La dorade royale",
      emoji: "🐟",
      provenance: "Méditerranée et Atlantique, pêche ligne ou élevage en mer",
      saison: "Toute l'année, idéale de mai à septembre",
      cuisson: "Entière au four 25 min à 200 °C avec fenouil et rondelles de citron",
      accords: "Le fenouil, le citron confit, l'huile d'olive, la tapenade",
      info: "La dorade royale doit son nom à la bande dorée qui orne son front. Elle change de sexe au cours de sa vie : mâle les premières années, femelle ensuite.",
    },
    {
      nom: "Le saumon",
      emoji: "🍣",
      provenance: "Écosse, Norvège ou Alaska ; sauvage de mars à novembre",
      saison: "Toute l'année, préférence pour le sauvage de mai à juillet",
      cuisson: "Pavé de 2 cm : 4 min côté peau à feu vif, 2 min de l'autre, peau croustillante",
      accords: "L'aneth, le citron vert, la sauce soja, la crème acidulée",
      info: "Le saumon est un athlète : il naît en rivière, part en mer et revient frayer dans SA rivière natale, parfois à des milliers de kilomètres, sans jamais se tromper d'adresse.",
    },
  ],
  herbe: [
    {
      nom: "La sauge",
      emoji: "🌿",
      provenance: "Méditerranée, cultivée dans les potagers depuis le Moyen Âge",
      saison: "Toute l'année, plus parfumée avant la floraison",
      cuisson: "Quelques feuilles ciselées en fin de cuisson, ou des feuilles entières frites 10 secondes en garniture",
      accords: "Le porc, le veau, le potiron, le beurre noisette",
      info: "Son nom latin « salvia » vient de « salvare », sauver : au Moyen Âge on la considérait comme une panacée. La cuisson longue la rend amère, toujours en fin de recette.",
    },
    {
      nom: "L'estragon",
      emoji: "🍃",
      provenance: "Sibérie et Asie centrale, naturalisé en France depuis le XVIe siècle",
      saison: "Printemps & été",
      cuisson: "Toujours cru ou en fin de cuisson : la chaleur détruit son parfum anisé",
      accords: "Le poulet, l'œuf mayonnaise, la sauce béarnaise, la moutarde",
      info: "L'estragon est l'âme de la sauce béarnaise... et l'un des rares aromates qui ne se sèche pas bien : il perd son parfum en séchant. Frais ou congelé, point.",
    },
  ],
  oeuf: [
    {
      nom: "L'œuf",
      emoji: "🥚",
      provenance: "Domestiqué il y a 8000 ans en Inde et en Chine, l'œuf de poule est devenu un aliment universel",
      saison: "Toute l'année, mais les poules pondent moins en hiver",
      cuisson: "3 minutes pour un mollet, 9 minutes pour un dur, ou 2-3 minutes à la poêle à feu moyen",
      accords: "Le pain, le beurre, le fromage, les asperges, le jambon, la mayonnaise",
      info: "La fraîcheur d'un œuf se teste à l'eau : il coule à plat quand il est vieux, il se tient debout quand il est frais.",
    },
  ],
};

const CATEGORIES_PRODUIT = [
  { id: "vegetal", label: "Végétal", emoji: "🥕" },
  { id: "fromage", label: "Fromage", emoji: "🧀" },
  { id: "viande", label: "Viande", emoji: "🥩" },
  { id: "poisson", label: "Poisson", emoji: "🐟" },
  { id: "herbe", label: "Herbe", emoji: "🌿" },
  { id: "oeuf", label: "Œufs", emoji: "🥚" },
];

// Sélection du jour : 1 produit par catégorie, tournante selon la date
function produitsDuJour() {
  const jour = new Date().getDate();
  return CATEGORIES_PRODUIT.map(({ id }) => (PRODUITS[id] || []).length ? PRODUITS[id][jour % PRODUITS[id].length] : null).filter(Boolean).map((p, i) => ({
    ...p,
    cat: CATEGORIES_PRODUIT[i],
  }));
}

// ============================================================
// Utilitaires
// ============================================================

function saveProfil(p) {
  try { localStorage.setItem("ma-cuisine-profil", JSON.stringify(p)); } catch (e) {}
}
function loadProfil() {
  try { return JSON.parse(localStorage.getItem("ma-cuisine-profil") || "null"); } catch (e) { return null; }
}
function saveQuizScore(id, score) {
  try {
    const s = JSON.parse(localStorage.getItem("ma-cuisine-quiz") || "{}");
    s[id] = score; localStorage.setItem("ma-cuisine-quiz", JSON.stringify(s));
  } catch (e) {}
}
function loadQuizScore(id) {
  try { return JSON.parse(localStorage.getItem("ma-cuisine-quiz") || "{}")[id] || null; } catch (e) { return null; }
}

const THEMES = [
  { id: "francaise", label: "🇫🇷 Gastronomie française" },
  { id: "bistronomie", label: "🍽️ Bistronomie" },
  { id: "patisserie", label: "🧁 Pâtisserie & desserts" },
  { id: "asiatique", label: "🍜 Asie : woks & bouillons" },
  { id: "japonaise", label: "🍣 Cuisine japonaise" },
  { id: "italienne", label: "🍝 Cuisine italienne" },
  { id: "novatrice", label: "✨ Idées novatrices" },
  { id: "vegetarien", label: "🌱 Végétarien" },
  { id: "confitures", label: "🍯 Conserves & confitures" },
  { id: "streetfood", label: "🥙 Street food" },
  { id: "fetes", label: "🎄 Fêtes de fin d'année" },
];
const BUDGETS = ["Petit budget (€)", "Budget moyen (€€)", "Confort (€€€)"];
const SAISONS = { printemps: "🌸", ete: "☀️", automne: "🍂", hiver: "❄️" };
function saisonActuelle() {
  const m = new Date().getMonth();
  if (m >= 2 && m <= 4) return "printemps";
  if (m >= 5 && m <= 7) return "ete";
  if (m >= 8 && m <= 10) return "automne";
  return "hiver";
}
function deSaison(r, s) {
  if (r.saisons === "toutes") return true;
  if (!Array.isArray(r.saisons)) return false;
  const norm = x => x === "toutes" ? "toutes" : String(x || "").replace("é", "e");
  return r.saisons.some(x => norm(x) === s);
}

// Carnet personnel : recettes sauvegardées + notes de l'utilisateur
// ---------- Pedagogie : produits en jeu, idees de plats, pour la suite ----------
function nomIngredient(i) { return typeof i === "string" ? i : (i && i.nom) || ""; }
function normaliserTxt(s) {
  return String(s || "").toLowerCase()
    .replace(/[éèê]/g, "e").replace(/[àâ]/g, "a")
    .replace(/[ô]/g, "o").replace(/[îï]/g, "i")
    .replace(/[ûù]/g, "u").replace(/[ç]/g, "c");
}
function tousProduits() {
  return CATEGORIES_PRODUIT.map(function (c) {
    return (PRODUITS[c.id] || []).map(function (p) { return Object.assign({}, p, { cat: c }); });
  }).reduce(function (a, b) { return a.concat(b); }, []).filter(function (p) { return p && p.nom; });
}
function produitsEnJeu(r) {
  const texte = normaliserTxt((r.ingredients || []).map(nomIngredient).join(" | "));
  return tousProduits().filter(function (p) {
    return (p.mots || []).some(function (m) { return texte.indexOf(normaliserTxt(m)) !== -1; });
  });
}
function recettesAvecProduit(p) {
  const mots = (p.mots || []).map(normaliserTxt);
  if (!mots.length) return [];
  return RECETTES.filter(function (r) {
    return (r.ingredients || []).some(function (i) {
      return mots.some(function (m) { return normaliserTxt(nomIngredient(i)).indexOf(m) !== -1; });
    });
  });
}
function pourLaSuite(r) {
  const prem = normaliserTxt(r.titre).split(" ")[0].replace(/[^a-z0-9]/g, "");
  const connus = {};
  (r.ingredients || []).forEach(function (i) {
    connus[normaliserTxt(nomIngredient(i)).split("(")[0].trim()] = true;
  });
  return RECETTES
    .filter(function (x) { return x.id !== r.id && !(prem.length >= 4 && normaliserTxt(x.titre).indexOf(prem) !== -1); })
    .map(function (x) {
      const partages = (x.ingredients || []).filter(function (i) { return connus[normaliserTxt(nomIngredient(i)).split("(")[0].trim()]; });
      let s = partages.length * 3;
      s += (x.themes || []).filter(function (th) { return (r.themes || []).indexOf(th) !== -1; }).length * 2;
      if (x.difficulte === r.difficulte || x.difficulte === r.difficulte + 1) s += 1;
      return { x: x, s: s, partages: partages.length };
    })
    .filter(function (o) { return o.s >= 2; })
    .sort(function (a, b) { return b.s - a.s; })
    .slice(0, 3);
}

// Photos des plats (redimensionnées, stockées sur le téléphone)
function loadPhotos() {
  try { return JSON.parse(localStorage.getItem("ma-cuisine-photos") || "{}") || {}; } catch (e) { return {}; }
}
function savePhotos(p) {
  try { localStorage.setItem("ma-cuisine-photos", JSON.stringify(p)); return true; } catch (e) { return false; }
}
// Rappel du jour : déjà vu aujourd'hui ?
function rappelDejaVu(heure) {
  try {
    if (heure === null || heure === undefined) return true;
    if (localStorage.getItem("ma-cuisine-rappel-vu") === new Date().toDateString()) return true;
    return new Date().getHours() < heure;
  } catch (e) { return true; }
}
function marquerRappelVu() {
  try { localStorage.setItem("ma-cuisine-rappel-vu", new Date().toDateString()); } catch (e) {}
}
// Partage : recette dans l'URL (#recette=identifiant)
function idDepuisHash() {
  try {
    const h = (window.location && window.location.hash) || "";
    const m = h.match(/recette=([a-z0-9-]+)/);
    return m ? m[1] : null;
  } catch (e) { return null; }
}
function saveFavoris(f) {
  try { localStorage.setItem("ma-cuisine-favoris", JSON.stringify(f)); } catch (e) {}
}
function loadFavoris() {
  try { return JSON.parse(localStorage.getItem("ma-cuisine-favoris") || "[]"); } catch (e) { return []; }
}
function saveNotes(n) {
  try { localStorage.setItem("ma-cuisine-notes", JSON.stringify(n)); } catch (e) {}
}
function loadNotes() {
  try { return JSON.parse(localStorage.getItem("ma-cuisine-notes") || "{}"); } catch (e) { return {}; }
}

// ---------- Menu hebdomadaire + liste de courses ----------
const JOURS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
function numSemaine(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const jour = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - jour);
  const annee = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil((((date - annee) / 86400000) + 1) / 7);
}
function saveMenu(m) {
  try { localStorage.setItem("ma-cuisine-menu", JSON.stringify(m)); } catch (e) {}
}
function loadMenu() {
  try { return JSON.parse(localStorage.getItem("ma-cuisine-menu") || "null"); } catch (e) { return null; }
}
function saveCoches(c) {
  try { localStorage.setItem("ma-cuisine-coches", JSON.stringify(c)); } catch (e) {}
}
function loadCoches() {
  try { return JSON.parse(localStorage.getItem("ma-cuisine-coches") || "{}"); } catch (e) { return {}; }
}

// ---------- Boucle feedback : avis sur les recettes testées ----------
// AVIS[id] = { etoiles: 1..5, statut: 0 réussi / 1 à retenter / 2 raté, date: "jj/mm/aaaa" }
const STATUTS_TEST = ["Réussi 🎉", "À retenter 🔁", "Raté 😅"];
function saveAvis(a) {
  try { localStorage.setItem("ma-cuisine-avis", JSON.stringify(a)); } catch (e) {}
}
function loadAvis() {
  try { return JSON.parse(localStorage.getItem("ma-cuisine-avis") || "{}"); } catch (e) { return {}; }
}
let AVIS = loadAvis();
function libelleAvis(a) {
  if (!a) return null;
  const s = a.statut === 0 ? "Testée ✓" : a.statut === 1 ? "À retenter" : "Ratée";
  return s + (a.etoiles ? " ⭐" + a.etoiles : "");
}

// ---------- Flamme : série de jours de cuisine ----------
function saveJours(j) {
  try { localStorage.setItem("ma-cuisine-jours", JSON.stringify(j)); } catch (e) {}
}
function loadJours() {
  try { const j = JSON.parse(localStorage.getItem("ma-cuisine-jours") || "[]"); return Array.isArray(j) ? j : []; } catch (e) { return []; }
}
function dateIso(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function marquerJourCuisine() {
  const jours = loadJours();
  const auj = dateIso(new Date());
  if (!jours.includes(auj)) { jours.push(auj); saveJours(jours); }
}
function flammeActive() {
  const jours = loadJours();
  if (!jours.length) return 0;
  const auj = new Date();
  let serie = 0;
  for (let i = 0; i < 400; i++) {
    const d = new Date(auj.getFullYear(), auj.getMonth(), auj.getDate() - i);
    if (jours.includes(dateIso(d))) serie++;
    else if (i === 0) continue; // pas encore cuisiné aujourd'hui : la série d'hier tient encore
    else break;
  }
  return serie;
}

// ---------- Accords mets & boissons ----------
// Génère 1 à 2 accords expliqués selon les ingrédients et l'univers de la recette.
function accordsRecette(r) {
  const ing = (r.ingredients || []).join(" ").toLowerCase();
  const themes = (r.themes || []).join(" ");
  const res = [];
  const ajoute = (titre, texte) => res.push({ titre, texte });
  if (ing.includes("chocolat")) ajoute("Banyuls ou maury", "Un vin muté doux aux notes de fruits cuits et cacao : le mariage chocolat-vin rouge doux est un classique des fins de repas.");
  else if (/saumon|cabillaud|dorade|sardine|moules|crevette|thon|poisson|maquereau/.test(ing)) ajoute("Blanc sec : muscadet ou sancerre", "L'acidité vive d'un blanc sec rince le palais et respecte la finesse du poisson, sans jamais l'écraser.");
  else if (/boeuf|bœuf|agneau|canard|veau|mouton|côte/.test(ing)) ajoute("Rouge souple : bordeaux ou côtes-du-rhône", "Des tanins fondus et des fruits noirs : le rouge souple accompagne les viandes rôties et braisées sans les assécher.");
  else if (ing.includes("tomate") || /italienne|streetfood/.test(themes)) ajoute("Rosé de Provence ou chianti", "Le rosé sec et fruité aime l'acidité de la tomate ; le chianti aussi, c'est le réflexe toscan.");
  else if (/crème|fromage|lait|comté|parmesan/.test(ing)) ajoute("Chardonnay élevé (bourgogne blanc)", "Un blanc rond et beurré qui épouse la texture crémeuse : les plats riches en crème adorent les blancs qui ont du corps.");
  else if (/asiatique|japonaise|epice|épice|curry|gingembre/.test(themes + " " + ing)) ajoute("Bière légère ou thé sencha froid", "L'amertume douce d'une bière légère ou la fraîcheur d'un thé vert coupe les épices et nettoie le palais entre deux bouchées.");
  else ajoute("Eau pétillante + quartier de citron", "L'accord le plus sous-estimé : les bulles dégraissent le palais, le citron relève. Les grands chefs le servent aussi.");
  if (ing.includes("chocolat")) ajoute("Sans alcool : rooibos ou café", "Un rooibos rond ou un espresso serré prolongent les notes torréfiées du chocolat.");
  else ajoute("Sans alcool : infusion menthe-citron", "Une infusion fraîche en fin de repas, zeste de citron et feuille de menthe : élégant, léger, digeste.");
  return res;
}
// Génère 7 recettes pour la semaine : éligibles (exclusions, budget), notées selon
// le profil, triées par un hash stable (semaine + tentative) pour un menu varié
// mais identique à chaque ouverture jusqu'au prochain "Un autre menu".
function idsMenu(recettes, profil, saison, sem, tentative) {
  const exclus = profil.exclusions || [];
  const eligibles = recettes.filter(r =>
    !exclus.some(a => r.ingredients.some(i => i.toLowerCase().includes(a.toLowerCase())))
  );
  const base = eligibles.length >= 7 ? eligibles : recettes.slice();
  const note = r => {
    let s = (r.themes || []).filter(t => (profil.themes || []).includes(t)).length * 30;
    if (deSaison(r, saison)) s += 20;
    if (r.cout <= (profil.budget || 1) + 1) s += 10;
    if (r.difficulte <= (profil.niveau || 1) + 2) s += 5;
    const a = AVIS[r.id];
    if (a) {
      if (a.statut === 2) s -= 5000; // on ne repropose pas une recette ratée
      if (a.statut === 0) s += 1000; // les réussites restent dans le circuit
      if (a.etoiles >= 4) s += 500;
    }
    const cle = r.id + "|" + sem + "|" + tentative;
    let h = 7;
    for (let i = 0; i < cle.length; i++) h = (h * 31 + cle.charCodeAt(i)) % 9973;
    return s + h;
  };
  return base.slice().sort((a, b) => note(b) - note(a)).slice(0, 7).map(r => r.id);
}
const NIVEAUX = ["Grand débutant", "Quelques plats", "Intermédiaire", "Confirmé"];
const ALIMENTS = ["Coriandre", "Poivron", "Aneth", "Aubergine", "Fruits de mer", "Lentilles", "Épinards", "Foie", "Chèvre", "Bleu", "Champignons", "Oignon cru", "Céleri", "Chou-fleur", "Betterave", "Sardines", "Maquereau", "Moutarde", "Curry", "Gingembre", "Café", "Chocolat noir", "Banane", "Poire", "Laurier", "Saucisse", "Agneau", "Veau", "Crevettes", "Tofu", "Noix de coco", "Miel", "Vinaigre", "Œufs à la coque"];
const RYTHMES = ["2 fois par jour", "Chaque jour", "5 fois par semaine", "2-3 fois par semaine", "Une fois par semaine"];

// ============================================================
// Sous-composants
// ============================================================

function Etiquette({ enfants }) {
  return <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-medium">{enfants}</span>;
}

function Etoiles({ n }) {
  return <span className="text-amber-500 tracking-wide">{"★".repeat(n)}<span className="text-stone-300">{"★".repeat(5 - n)}</span></span>;
}

function Prix({ n }) {
  return <span className="text-emerald-600 font-semibold">{"€".repeat(n)}<span className="text-stone-300">{"€".repeat(3 - n)}</span></span>;
}

// Ajuste la quantité d'un ingrédient ("300 g de riz") selon le nombre de personnes
function adapterQuantite(ing, facteur) {
  if (facteur === 1) return ing;
  const m = ing.match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);
  if (!m) return ing;
  let n = parseFloat(m[1].replace(",", ".")) * facteur;
  n = Math.round(n * 4) / 4;
  const val = Number.isInteger(n) ? String(n) : String(n).replace(".", ",");
  return val + (m[2] ? " " + m[2] : "");
}

// ---------- Parcours vers le plat de rêve ----------
// Les mots du plat de rêve (ex : "soufflé au chocolat") orientent les recommandations
// vers les recettes qui partagent ses techniques et ses ingrédients.
function motsDuReve(platReve) {
  const motsVides = ["avec", "pour", "dans", "une", "des", "mon", "ma", "au", "aux", "the", "and"];
  return (platReve || "").toLowerCase()
    .split(/[^a-zà-ÿ0-9]+/)
    .filter(w => w.length > 3 && !motsVides.includes(w));
}
function scoreObjectif(r, platReve) {
  const mots = motsDuReve(platReve);
  if (!mots.length) return 0;
  const texte = (r.titre + " " + r.ingredients.join(" ") + " " + r.etapes.join(" ") + " " + (r.conseil || "")).toLowerCase();
  let s = 0;
  mots.forEach(m => { if (texte.includes(m)) s += 2; });
  return s;
}

// ---------- Pimp ta recette : des twists pour la rendre unique ----------
function pimpRecette(r) {
  const idees = [];
  const ing = r.ingredients.join(" ").toLowerCase();
  const ajoute = (titre, texte) => idees.push({ titre, texte });
  if (ing.includes("chocolat")) ajoute("Pointe de fleur de sel", "Une pincée de fleur de sel sur le dessus juste avant de déguster : le sel amplifie les arômes du chocolat, c'est magique.");
  if (ing.includes("pâtes") || ing.includes("spaghetti") || ing.includes("riz") || ing.includes("nouilles")) ajoute("Finition fromagère", "Un voile de parmesan ou pecorino fraîchement râpé + un tour de moulin à poivre, à table, jamais en cuisine.");
  if (ing.includes("tomate")) ajoute("Herbes fraîches", "Quelques feuilles de basilic ciselées à la dernière minute : le parfum est décuplé, jamais cuit.");
  if (ing.includes("poulet") || ing.includes("veau") || ing.includes("bœuf") || ing.includes("boeuf") || ing.includes("porc") || ing.includes("agneau")) ajoute("Zeste qui réveille", "Un zeste de citron non traité râpé en finition : l'acidité soulage les viandes rôties et braisées.");
  if (ing.includes("poisson") || ing.includes("saumon") || ing.includes("cabillaud") || ing.includes("dorade") || ing.includes("sardine")) ajoute("Beurre noisette", "Une cuillère de beurre noisette (beurre cuit jusqu'à ce qu'il sente la noisette) + aneth, nappé sur le poisson au moment de servir.");
  if (ing.includes("crème") || ing.includes("lait")) ajoute("Extrait de vanille", "Une goutte d'extrait de vanille dans la préparation lactée : personne ne saura dire pourquoi c'est si bon.");
  if (ing.includes("œufs") || ing.includes("oeufs")) ajoute("Contraste croquant", "Ajoute des noisettes torréfiées concassées ou des graines de sésame : le contraste de texture transforme une texture uniforme en plat mémorable.");
  if (ing.includes("champignons")) ajoute("Profondeur umami", "Une pointe de sauce soja ou une cuillère de parmesan en fin de cuisson : les champignons adorent le cinquième goût.");
  if (ing.includes("courgette") || ing.includes("potimarron") || ing.includes("potiron") || ing.includes("légumes")) ajoute("Épice fumée", "Une pincée de paprika fumé ou de cumin en fin de cuisson : la note fumée donne de la personnalité aux légumes.");
  ajoute("Ton twist signature", "Choisis TOI une touche signature : une cuillère de moutarde à l'ancienne, de miel, de vinaigre de Xères ou d'épice fumée. Un chef, c'est d'abord une signature : fais de cette recette la tienne.");
  if (idees.length < 3) ajoute("Finition agrumes", "Un filet de jus de citron frais en toute dernière minute illumine presque tous les plats : c'est le secret des chefs.");
  return idees.slice(0, 4);
}


// ---------- Parcours du plat de rève : techniques à maîtriser ----------
const TECHNIQUES_REVE = [
  { id: "pates", label: "Cuire des pâtes al dente", mots: ["pâtes", "spaghetti", "al dente", "carbonara", "penne", "tagliatelle"] },
  { id: "blancs", label: "Monter des blancs en neige", mots: ["blancs", "mousse", "souffl", "meringue", "battre les"] },
  { id: "creme", label: "Crème pâtissière, anglaise ou ganache", mots: ["crème pâtissière", "creme patissiere", "crème anglaise", "ganache", "glaçage", "glacage"] },
  { id: "caramel", label: "Cuire un caramel", mots: ["caramel", "tatin", "confiture"] },
  { id: "pate", label: "Réaliser une pâte (brisée, feuilletée, levée)", mots: ["pâte brisée", "pâte feuilletée", "pâte levée", "feuillet", "brioche", "foncer"] },
  { id: "braiser", label: "Braiseries et mijotés", mots: ["brais", "mijot", "bourguignon", "vin rouge", "confit", "blanquette", "daube", "cocotte"] },
  { id: "saisir", label: "Saisir et rôtir une viande", mots: ["saisir", "rôtir", "roti ", "rôt", "grill", "croustillan", "haute température", "haute temperature"] },
  { id: "sauces", label: "Monter une sauce (déglacer, émulsionner)", mots: ["déglacer", "deglacer", "roux", "émulsion", "emulsion", "beurre blanc", "monter une sauce"] },
  { id: "risotto", label: "Cuisson progressive type risotto", mots: ["risotto", "nacrer", "louche par louche", "crémeux", "cremeux"] },
  { id: "poisson", label: "Cuisson du poisson", mots: ["saumon", "cabillaud", "dorade", "unilatéral", "unilateral", "poisson", "sardine"] },
  { id: "friture", label: "Friture maîtrisée", mots: ["friture", "beignet", "tempura", "karaage", "frit ", "huile à 170", "huile a 170", "huile à 180"] },
  { id: "genoise", label: "Biscuits, génoises et montages", mots: ["génoise", "genoise", "biscuit", "bûche", "buche", "gâteau", "gateau", "monter un"] },
  { id: "chocolat", label: "Travailler le chocolat (tempérage)", mots: ["chocolat", "tempérage", "temperage", "pâte de couverture"] },
  { id: "legumes", label: "Glacer et confire des légumes", mots: ["glacer", "confire", "caraméliser", "carameliser", "fondre les "] },
  { id: "oeufs", label: "Maîtriser les œufs (brouillés, mollets, omelette)", mots: ["brouill", "mollet", "omelette", "œuf", "oeuf", "poché", "poche"] },
];
function loadEtapesReveFaites() {
  try { const a = JSON.parse(localStorage.getItem("ma-cuisine-etapes-reve") || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
function saveEtapesReveFaites(a) { try { localStorage.setItem("ma-cuisine-etapes-reve", JSON.stringify(a)); } catch (e) {} }
function etapesReve(platReve) {
  if (!platReve) return [];
  const proches = RECETTES
    .map(r => ({ r, s: scoreObjectif(r, platReve) }))
    .filter(x => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 6);
  const corpus = (platReve + " " + proches.map(x => x.r.titre + " " + (x.r.etapes || []).join(" ")).join(" ")).toLowerCase();
  const faites = loadEtapesReveFaites();
  const etapes = TECHNIQUES_REVE.filter(t => t.mots.some(m => corpus.indexOf(m) >= 0));
  return etapes.map(t => ({ id: t.id, label: t.label, mots: t.mots, fait: faites.indexOf(t.id) >= 0 }));
}
function validerEtapesReve(recette) {
  const profil = loadProfil();
  if (!profil || !profil.platReve || !recette) return;
  const etapes = etapesReve(profil.platReve);
  if (!etapes.length) return;
  const texte = (recette.titre + " " + (recette.etapes || []).join(" ") + " " + (recette.conseil || "")).toLowerCase();
  const faites = loadEtapesReveFaites();
  etapes.forEach(t => {
    if (faites.indexOf(t.id) < 0 && t.mots.some(m => texte.indexOf(m) >= 0)) faites.push(t.id);
  });
  saveEtapesReveFaites(faites);
}

function CarteRecette({ r, onOuvrir, exclu, saison, budget }) {
  const bloque = exclu && r.ingredients.some(i => exclu.some(a => i.toLowerCase().includes(a.toLowerCase())));
  const cher = budget !== undefined && r.cout > budget + 1;
  return (
    <button
      onClick={() => onOuvrir(r)}
      className="w-full text-left bg-white rounded-2xl shadow-sm border border-stone-100 p-4 hover:shadow-md transition active:scale-[0.98] flex items-center gap-4"
    >
      <div className="text-4xl w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">{r.image}</div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-stone-800 truncate">{r.titre}</div>
        <div className="text-xs text-stone-500 mt-0.5">{r.categorie} · {r.temps}</div>
        <div className="mt-1 flex items-center gap-2 flex-wrap">
          <Etoiles n={r.difficulte} />
          <Prix n={r.cout} />
          {deSaison(r, saison) && <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium">{SAISONS[saison]} de saison</span>}
          {bloque && <Etiquette>⚠ exclu</Etiquette>}
          {cher && <Etiquette>💸 au-dessus de ton budget</Etiquette>}
          {AVIS[r.id] && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold whitespace-nowrap">
              {libelleAvis(AVIS[r.id])}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

// ---------- Onboarding ----------
function Onboarding({ onTermine }) {
  const [etape, setEtape] = React.useState(0);
  const [profil, setProfil] = React.useState({ nom: "", niveau: 1, themes: [], budget: 1, exclusions: [], rythme: 0, platReve: "" });

  const maj = (champ, valeur) => setProfil(p => ({ ...p, [champ]: valeur }));
  const toggle = (champ, v) => setProfil(p => ({
    ...p,
    [champ]: p[champ].includes(v) ? p[champ].filter(x => x !== v) : [...p[champ], v],
  }));

  const ETAPES = [
    {
      titre: "Bienvenue dans Ma Cuisine ! 🍳",
      sous: "Ton parcours commence. Comment t'appelles-tu ?",
      contenu: (
        <input
          className="w-full rounded-xl border border-stone-200 px-4 py-3 text-lg focus:outline-none focus:border-amber-400"
          placeholder="Ton prénom"
          value={profil.nom}
          onChange={e => maj("nom", e.target.value)}
          autoFocus
        />
      ),
    },
    {
      titre: `Ravi de te rencontrer, ${profil.nom || "chef"} !`,
      sous: "Quel est ton niveau en cuisine ?",
      contenu: (
        <div className="space-y-2">
          {NIVEAUX.map((n, i) => (
            <button key={n} onClick={() => maj("niveau", i)}
              className={`w-full rounded-xl px-4 py-3 text-left border transition ${profil.niveau === i ? "bg-amber-500 text-white border-amber-500" : "bg-white border-stone-200"}`}>
              {n}
            </button>
          ))}
        </div>
      ),
    },
    {
      titre: "Tes envies, tes passions",
      sous: "Quels univers de cuisine te font saliver ? (plusieurs choix possibles)",
      contenu: (
        <div className="flex flex-wrap gap-2">
          {THEMES.map(t => (
            <button key={t.id} onClick={() => toggle("themes", t.id)}
              className={`px-3 py-2 rounded-full border text-sm font-medium transition ${profil.themes.includes(t.id) ? "bg-amber-500 text-white border-amber-500" : "bg-white border-stone-200"}`}>
              {t.label}
            </button>
          ))}
        </div>
      ),
    },
    {
      titre: "Ton budget courses",
      sous: "Combien veux-tu dépenser par plat, en moyenne ?",
      contenu: (
        <div className="space-y-2">
          {BUDGETS.map((b, i) => (
            <button key={b} onClick={() => maj("budget", i)}
              className={`w-full rounded-xl px-4 py-3 text-left border transition ${profil.budget === i ? "bg-amber-500 text-white border-amber-500" : "bg-white border-stone-200"}`}>
              {b}
            </button>
          ))}
        </div>
      ),
    },
    {
      titre: "On évite le gaspillage de déception",
      sous: "Des aliments que tu n'aimes pas ? (tu pourras modifier plus tard)",
      contenu: (
        <div>
          <div className="flex gap-2">
            <input
              className="flex-1 rounded-xl border border-stone-200 px-4 py-2.5 text-sm focus:outline-none focus:border-amber-400"
              placeholder="Ajouter un aliment moi-même..."
              value={profil.saisieManuelle || ""}
              onChange={e => maj("saisieManuelle", e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter" && (profil.saisieManuelle || "").trim()) {
                  toggle("exclusions", profil.saisieManuelle.trim());
                  maj("saisieManuelle", "");
                }
              }}
            />
            <button
              onClick={() => {
                if ((profil.saisieManuelle || "").trim()) {
                  toggle("exclusions", profil.saisieManuelle.trim());
                  maj("saisieManuelle", "");
                }
              }}
              className="px-4 rounded-xl bg-amber-500 text-white font-medium text-sm"
            >
              + Ajouter
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {profil.exclusions
              .filter(a => !ALIMENTS.includes(a))
              .map(a => (
                <button key={a} onClick={() => toggle("exclusions", a)}
                  className="px-3 py-1.5 rounded-full border text-sm bg-rose-500 text-white border-rose-500">
                  {a} ✕
                </button>
              ))}
          </div>
          <p className="text-xs text-stone-400 mt-3 mb-2">Ou sélectionne dans la liste courante :</p>
          <div className="flex flex-wrap gap-2">
            {ALIMENTS.map(a => (
              <button key={a} onClick={() => toggle("exclusions", a)}
                className={`px-3 py-1.5 rounded-full border text-sm transition ${profil.exclusions.includes(a) ? "bg-rose-500 text-white border-rose-500" : "bg-white border-stone-200"}`}>
                {a}
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      titre: "Ton rythme",
      sous: "Comment veux-tu apprendre ?",
      contenu: (
        <div className="space-y-2">
          {RYTHMES.map((r, i) => (
            <button key={r} onClick={() => maj("rythme", i)}
              className={`w-full rounded-xl px-4 py-3 text-left border transition ${profil.rythme === i ? "bg-amber-500 text-white border-amber-500" : "bg-white border-stone-200"}`}>
              {r}
            </button>
          ))}
        </div>
      ),
    },
    {
      titre: "Dernière question !",
      sous: "Un plat que tu rêves de réussir ?",
      contenu: (
        <input
          className="w-full rounded-xl border border-stone-200 px-4 py-3 focus:outline-none focus:border-amber-400"
          placeholder="Ex : un soufflé au chocolat, un boeuf bourguignon..."
          value={profil.platReve}
          onChange={e => maj("platReve", e.target.value)}
          autoFocus
        />
      ),
    },
  ];

  const derniere = etape === ETAPES.length - 1;
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col p-6">
      <div className="flex gap-1.5 mb-8 mt-4">
        {ETAPES.map((_, i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= etape ? "bg-amber-500" : "bg-stone-200"}`} />
        ))}
      </div>
      <div className="flex-1 flex flex-col justify-center max-w-md w-full mx-auto">
        <h2 className="text-2xl font-bold text-stone-800">{ETAPES[etape].titre}</h2>
        <p className="text-stone-500 mt-1 mb-6">{ETAPES[etape].sous}</p>
        {ETAPES[etape].contenu}
      </div>
      <div className="max-w-md w-full mx-auto pb-6 flex gap-3">
        {etape > 0 && (
          <button onClick={() => setEtape(e => e - 1)} className="px-5 py-3 rounded-xl border border-stone-200 bg-white font-medium">
            Retour
          </button>
        )}
        <button
          onClick={() => (derniere ? onTermine(profil) : setEtape(e => e + 1))}
          disabled={etape === 0 && !profil.nom.trim()}
          className="flex-1 py-3 rounded-xl bg-amber-500 text-white font-semibold disabled:opacity-40 active:scale-[0.98] transition"
        >
          {derniere ? "C'est parti ! 🎉" : "Continuer"}
        </button>
      </div>
    </div>
  );
}

// ---------- Quiz ----------
function Quiz({ cours, onRetour }) {
  const [idx, setIdx] = React.useState(0);
  const [choisi, setChoisi] = React.useState(null);
  const [valide, setValide] = React.useState(false);
  const [reponses, setReponses] = React.useState([]);
  const [fini, setFini] = React.useState(false);
  const q = cours.quiz[idx];
  const score = reponses.filter(Boolean).length;

  React.useEffect(() => {
    if (fini) saveQuizScore(cours.id, score);
  }, [fini, score, cours.id]);

  const valider = () => {
    if (choisi === null) return;
    if (!valide) setReponses(r => [...r, choisi === q.reponse]);
    setValide(true);
  };
  const suivant = () => {
    if (idx === cours.quiz.length - 1) {
      setFini(true);
    } else { setIdx(i => i + 1); setChoisi(null); setValide(false); }
  };

  if (fini) {
    return (
      <div className="p-6 max-w-md mx-auto text-center pt-16">
        <div className="text-6xl mb-4">{score === cours.quiz.length ? "🏆" : score >= cours.quiz.length / 2 ? "👏" : "💪"}</div>
        <h2 className="text-2xl font-bold text-stone-800">{score} / {cours.quiz.length}</h2>
        <p className="text-stone-500 mt-2">
          {score === cours.quiz.length ? "Sans faute, bravo !" : score >= cours.quiz.length / 2 ? "Bien joué, continue !" : "Chaque erreur est une leçon apprise."}
        </p>
        <button onClick={onRetour} className="mt-8 w-full py-3 rounded-xl bg-amber-500 text-white font-semibold active:scale-[0.98]">
          Retour aux cours
        </button>
      </div>
    );
  }

  return (
    <div className="p-5 max-w-md mx-auto pb-24">
      <div className="flex items-center justify-between mb-4">
        <button onClick={onRetour} className="text-stone-500 text-base font-medium px-3 -ml-3 py-2 active:opacity-60 transition">← Quitter</button>
        <span className="text-sm text-stone-400">Question {idx + 1} / {cours.quiz.length}</span>
      </div>
      <div className="flex gap-1.5 mb-6">
        {cours.quiz.map((_, i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= idx ? "bg-amber-500" : "bg-stone-200"}`} />
        ))}
      </div>
      <h2 className="text-lg font-semibold text-stone-800 leading-snug">{q.question}</h2>
      <div className="mt-5 space-y-2">
        {q.choix.map((c, i) => {
          let cls = "bg-white border-stone-200";
          if (valide) {
            if (i === q.reponse) cls = "bg-emerald-50 border-emerald-400 text-emerald-800";
            else if (i === choisi) cls = "bg-rose-50 border-rose-300 text-rose-700";
          } else if (i === choisi) {
            cls = "bg-amber-50 border-amber-300 text-amber-900";
          }
          return (
            <button key={c} onClick={() => !valide && setChoisi(i)}
              className={`w-full text-left px-4 py-3 rounded-xl border transition ${cls}`}>
              {c}
            </button>
          );
        })}
      </div>
      {valide && (
        <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-100 text-sm text-stone-700">
          💡 {q.explication}
        </div>
      )}
      <button
        onClick={valide ? suivant : valider}
        disabled={!valide && choisi === null}
        className="mt-6 w-full py-3 rounded-xl bg-amber-500 text-white font-semibold active:scale-[0.98] transition disabled:opacity-40"
      >
        {valide ? (idx === cours.quiz.length - 1 ? "Voir mon score" : "Question suivante") : "Valider"}
      </button>
    </div>
  );
}

// ---------- Marché : carte produit swipable ----------
function CarteProduit({ produit, onSuivant, onPrecedent, recettes, onOuvrirRecette }) {
  const [dx, setDx] = React.useState(0);
  const [suivi, setSuivi] = React.useState(false);
  const debut = React.useRef(0);
  const carte = (
    <div className="bg-white rounded-3xl shadow-lg border border-stone-100 overflow-hidden select-none">
      <div className="bg-gradient-to-br from-amber-100 to-amber-50 p-8 text-center">
        <div className="text-7xl">{produit.emoji}</div>
        <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full bg-white/70 text-xs font-semibold text-amber-700">
          {produit.cat.emoji} {produit.cat.label}
        </div>
      </div>
      <div className="p-5 space-y-4">
        <h2 className="text-xl font-bold text-stone-800">{produit.nom}</h2>
        {[
          { icone: "🌍", label: "Provenance", texte: produit.provenance },
          { icone: "🍂", label: "Saison", texte: produit.saison },
          { icone: "🔥", label: "Cuisson", texte: produit.cuisson },
          { icone: "🤝", label: "Il s'accorde avec", texte: produit.accords },
          { icone: "💡", label: "Le savais-tu ?", texte: produit.info },
        ].map(x => (
          <div key={x.label} className="flex gap-3 text-sm">
            <span className="text-lg shrink-0">{x.icone}</span>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-stone-400 font-semibold">{x.label}</div>
              <p className="text-stone-600 leading-snug">{x.texte}</p>
            </div>
          </div>
        ))}
        {recettes && recettes.length > 0 && (
          <div className="pt-3 border-t border-stone-100">
            <div className="text-[10px] uppercase tracking-wide text-stone-400 font-semibold mb-2 mt-2">🍝 Idées de plats avec ce produit</div>
            <div className="space-y-2">
              {recettes.map(rc => (
                <button key={rc.id} onClick={() => onOuvrirRecette(rc.id)}
                  className="w-full text-left px-3 py-2.5 rounded-xl bg-amber-50 border border-amber-100 text-sm font-medium text-amber-900 active:scale-[0.98] transition">
                  {(rc.emoji || "🍳")} {rc.titre}
                  <span className="block text-xs font-normal text-amber-700">{rc.temps} · {rc.categorie}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
  return (
    <div>
      <div className="relative">
        <div
  key={produit.nom}
  className="cursor-grab active:cursor-grabbing touch-none"
  style={{
    transform: "translateX(" + dx + "px) rotate(" + dx / 30 + "deg)",
    opacity: Math.max(1 - Math.abs(dx) / 500, 0.3),
    transition: suivi ? "none" : "transform .18s ease-out, opacity .18s ease-out",
  }}
  onPointerDown={(e) => { debut.current = e.clientX; setSuivi(true); }}
  onPointerMove={(e) => { if (suivi) setDx(e.clientX - debut.current); }}
  onPointerUp={() => {
    setSuivi(false);
    if (Math.abs(dx) > 90) { setDx(dx > 0 ? 400 : -400); setTimeout(() => { setDx(0); onSuivant(); }, 150); }
    else setDx(0);
  }}
  onPointerLeave={() => { if (suivi) { setSuivi(false); setDx(0); } }}
>
  {carte}
</div>
      </div>
      <div className="flex justify-center gap-3 mt-5">
        <button
          onClick={onPrecedent}
          className="px-5 py-2.5 rounded-full bg-white shadow-sm border border-stone-200 text-stone-600 font-medium active:scale-95 transition"
        >
          ‹ Précédent
        </button>
        <button
          onClick={() => { setDx(400); setTimeout(() => { setDx(0); onSuivant(); }, 150); }}
          className="px-5 py-2.5 rounded-full bg-white shadow-sm border border-stone-200 text-stone-600 font-medium active:scale-95 transition"
        >
          Suivant ›
        </button>
      </div>
      <p className="text-center text-xs text-stone-400 mt-3">Glisse la carte à droite ou à gauche pour naviguer</p>
    </div>
  );
}

// ---------- "J'ai dans mon frigo" ----------
const FRIGO_LISTE = [
  "riz", "pâtes", "œufs", "oignon", "ail", "carotte", "tomate", "pomme de terre",
  "courgette", "champignons", "crème", "lait", "beurre", "farine", "sucre",
  "parmesan", "poulet", "boeuf", "saumon", "crevettes", "citron", "thym",
  "vin blanc", "bouillon", "miel", "chocolat", "fleur d'oranger", "petits pois",
];
const TOUJOURS_DISPONIBLES = ["sel", "poivre", "eau", "huile"];

function saveFrigo(f) {
  try { localStorage.setItem("ma-cuisine-frigo", JSON.stringify(f)); } catch (e) {}
}
function loadFrigo() {
  try { return JSON.parse(localStorage.getItem("ma-cuisine-frigo") || "[]"); } catch (e) { return []; }
}

function FrigoSection({ frigo, setFrigo, onOuvrir, saison, budget }) {
  const [ouvert, setOuvert] = React.useState(false);
  const toggle = (a) => setFrigo(f => {
    const nf = f.includes(a) ? f.filter(x => x !== a) : [...f, a];
    saveFrigo(nf);
    return nf;
  });

  const analyse = RECETTES.map(r => {
    const manquants = r.ingredients.filter(ing => {
      const i = ing.toLowerCase();
      if (TOUJOURS_DISPONIBLES.some(s => i.includes(s))) return false;
      return !frigo.some(a => i.includes(a.toLowerCase()));
    });
    return { r, manquants };
  }).sort((a, b) => a.manquants.length - b.manquants.length);

  const realisables = analyse.filter(a => a.manquants.length === 0);
  const presque = analyse.filter(a => a.manquants.length > 0 && a.manquants.length <= 3);

  return (
    <section>
      <button
        onClick={() => setOuvert(o => !o)}
        className="w-full bg-white rounded-2xl shadow-sm border border-stone-100 p-4 flex items-center gap-3 active:scale-[0.98] transition"
      >
        <span className="text-2xl">🧊</span>
        <span className="flex-1 text-left">
          <span className="font-semibold text-stone-800 block">J'ai dans mon frigo</span>
          <span className="text-xs text-stone-500">
            {frigo.length ? `${frigo.length} ingrédients cochés · ${realisables.length} recette(s) réalisable(s)` : "Coche ce que tu as, on te dit ce que tu peux cuisiner"}
          </span>
        </span>
        <span className="text-stone-400">{ouvert ? "▾" : "▸"}</span>
      </button>

      {ouvert && (
        <div className="mt-3 space-y-4">
          <div className="bg-white rounded-2xl border border-stone-100 p-4">
            <p className="text-xs text-stone-400 mb-2">Coche ce que tu as sous la main :</p>
            <div className="flex flex-wrap gap-1.5">
              {FRIGO_LISTE.map(a => (
                <button key={a} onClick={() => toggle(a)}
                  className={`px-3 py-1.5 rounded-full border text-sm transition ${frigo.includes(a) ? "bg-sky-500 text-white border-sky-500" : "bg-white border-stone-200"}`}>
                  {a}
                </button>
              ))}
            </div>
          </div>

          {frigo.length > 0 && (
            <div className="space-y-3">
              {realisables.length > 0 && (
                <p className="text-xs font-semibold text-emerald-700">✓ Réalisables tout de suite</p>
              )}
              {realisables.map(({ r }) => (
                <div key={r.id} className="relative">
                  <CarteRecette r={r} onOuvrir={onOuvrir} saison={saison} budget={budget} />
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold">✓ POSSIBLE</span>
                </div>
              ))}
              {presque.map(({ r, manquants }) => (
                <div key={r.id}>
                  <div className="relative">
                    <CarteRecette r={r} onOuvrir={onOuvrir} saison={saison} budget={budget} />
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold">+{manquants.length}</span>
                  </div>
                  <p className="text-xs text-stone-500 px-3 mt-1">
                    Il te manque : {manquants.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

// ============================================================
// App principale
// ============================================================

function App() {
  const [profil, setProfil] = React.useState(null);
  const [charge, setCharge] = React.useState(false);
  const [rafraichir, setRafraichir] = React.useState(0);
  const [onglet, setOnglet] = React.useState("accueil");
  const [recetteOuverte, setRecetteOuverte] = React.useState(null);
  const [coursOuvert, setCoursOuvert] = React.useState(null);
  const [modeQuiz, setModeQuiz] = React.useState(null);
  const [filtreTheme, setFiltreTheme] = React.useState("tous");
  const [idxProduit, setIdxProduit] = React.useState(0);
  const [frigo, setFrigo] = React.useState([]);
  const [portions, setPortions] = React.useState(4);
  const produitsJour = React.useMemo(() => produitsDuJour(), []);
  const [favoris, setFavoris] = React.useState([]);
  const [notes, setNotes] = React.useState({});
  const [menu, setMenu] = React.useState(null);
  const [coches, setCoches] = React.useState({});
  const [listeOuverte, setListeOuverte] = React.useState(false);
  const [avis, setAvis] = React.useState(AVIS);
  const [pasAPas, setPasAPas] = React.useState(null);
  const [photos, setPhotos] = React.useState(loadPhotos);
  const [partageOk, setPartageOk] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      window.__etat = "effet demarrage, chargement des recettes";
      const p = loadProfil();
      if (p) setProfil({ ...p, themes: p.themes || [], budget: p.budget || 1 });
      setFavoris(loadFavoris());
      setNotes(loadNotes());
      setFrigo(loadFrigo());
      const m = loadMenu();
      const sem = numSemaine(new Date());
      setMenu(m && m.sem === sem ? m : { sem, tentative: 0 });
      setCoches(loadCoches());
      // Cache local : l'app s'affiche instantanément dès la 2e ouverture
      const cacheRecettes = loadCache("recettes");
      if (cacheRecettes && cacheRecettes.length) {
        RECETTES = cacheRecettes;
        window.__appDemarree = true;
        setCharge(true);
      }
      // Recettes depuis le réseau ; secours automatique après 10 s pour toujours démarrer
      var secours = setTimeout(function () {
        if (!RECETTES.length) {
          RECETTES = RECETTES_SECOURS;
          window.__appDemarree = true;
          setCharge(true);
          setRafraichir(function (r) { return r + 1; });
        }
      }, 10000);
      try {
        RECETTES = await avecDelai(chargerRecettes(), 30000);
        saveCache("recettes", RECETTES);
      } catch (e) {
        if (!RECETTES.length) RECETTES = RECETTES_SECOURS;
      }
      clearTimeout(secours);
      window.__appDemarree = true;
      setCharge(true);
      setRafraichir(r => r + 1);
      window.__etat = "recettes pretes (" + RECETTES.length + ")";
      const idPartage = idDepuisHash();
      if (idPartage) {
        const rPartage = RECETTES.find(function (x) { return x.id === idPartage; });
        if (rPartage) setRecetteOuverte(rPartage);
      }
      // Cours et produits en arrière-plan, sans bloquer l'affichage
      try {
        const coursCharges = await avecDelai(chargerCours(), 12000);
        if (coursCharges.length) { COURS = coursCharges; saveCache("cours", COURS); setRafraichir(r => r + 1); }
      } catch (e) {
        const cacheCours = loadCache("cours");
        if (cacheCours && cacheCours.length && !COURS.length) { COURS = cacheCours; setRafraichir(r => r + 1); }
      }
      try {
        const prods = await avecDelai(chargerProduits(), 12000);
        if (Object.values(prods).some(a => a.length)) { PRODUITS = prods; saveCache("produits", PRODUITS); setRafraichir(r => r + 1); }
      } catch (e) {
        const cacheProds = loadCache("produits");
        if (cacheProds && Object.values(cacheProds).some(a => a.length) && !Object.values(PRODUITS).some(a => a.length)) { PRODUITS = cacheProds; setRafraichir(r => r + 1); }
      }
    })();
  }, []);

  const basculerFavori = (id) => {
    setFavoris(f => {
      const nf = f.includes(id) ? f.filter(x => x !== id) : [...f, id];
      saveFavoris(nf);
      return nf;
    });
  };
  const majNote = (id, texte) => {
    setNotes(n => {
      const nn = { ...n, [id]: texte };
      saveNotes(nn);
      return nn;
    });
  };
  const enregistrerAvis = (id, maj) => {
    const na = { ...AVIS, [id]: { ...(AVIS[id] || {}), ...maj(AVIS[id]) } };
    AVIS = na;
    saveAvis(na);
    setAvis(na);
    marquerJourCuisine();
    if (na[id] && na[id].statut === 0) {
      const recetteTestee = RECETTES.find(r => r.id === id);
      if (recetteTestee) validerEtapesReve(recetteTestee);
    }
  };

  // Empêche l'écran de se verrouiller pendant le mode pas-à-pas (si le navigateur le permet)
  React.useEffect(() => {
    let verrou = null;
    if (pasAPas !== null && navigator.wakeLock) {
      navigator.wakeLock.request("screen").then(v => { verrou = v; }).catch(() => {});
    }
    return () => { if (verrou) { verrou.release().catch(() => {}); } };
  }, [pasAPas]);
  const setProfilAndSave = (maj) => {
    setProfil(p => {
      const np = typeof maj === "function" ? maj(p) : maj;
      const { saisieExclusion, saisieManuelle, ...propre } = np;
      saveProfil(propre);
      return np;
    });
  };

  if (!charge) return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center gap-3">
      <div className="text-5xl animate-pulse">🍳</div>
      <p className="text-stone-400 text-sm">Chargement de Ma Cuisine…</p>
    </div>
  );
  if (!profil) {
    return <Onboarding onTermine={p => { const { saisieManuelle, ...propre } = p; saveProfil(propre); setProfil(propre); }} />;
  }

  const saison = saisonActuelle();
  // Recette du jour : de saison + score selon le profil (univers, budget, exclusions)
  const scoreRecette = (r) => {
    let s = 0;
    s += (r.themes || []).filter(t => (profil.themes || []).includes(t)).length * 5;
    if (r.cout <= (profil.budget || 1) + 1) s += 2;
    if (!(profil.exclusions || []).some(a => r.ingredients.some(i => i.toLowerCase().includes(a.toLowerCase())))) s += 1;
    if (r.difficulte <= (profil.niveau || 1) + 2) s += 1;
    s += Math.min(scoreObjectif(r, profil.platReve || ""), 4);
    const a = AVIS[r.id];
    if (a) {
      if (a.statut === 2) s -= 10; // une recette ratée ne revient pas en recette du jour
      if (a.statut === 0) s += 4;
      if (a.etoiles >= 4) s += 2;
    }
    return s;
  };
  const saisonnieres = RECETTES
    .filter(r => deSaison(r, saison))
    .sort((a, b) => scoreRecette(b) - scoreRecette(a));
  const poolJour = saisonnieres.slice(0, Math.min(3, saisonnieres.length));
  const recetteJour = poolJour[new Date().getDate() % poolJour.length];
  const versObjectif = profil.platReve
    ? RECETTES
        .map(r => ({ r, s: scoreObjectif(r, profil.platReve) }))
        .filter(x => x.s > 0 && x.r.id !== (recetteJour && recetteJour.id))
        .sort((a, b) => b.s - a.s)
        .slice(0, 3)
    : [];
  const etapesReveProfil = profil.platReve ? etapesReve(profil.platReve) : [];
  const scoreCours = COURS.map(c => ({ c, s: loadQuizScore(c.id) }));
  const nbQuizFaits = scoreCours.filter(x => x.s !== null).length;

  // ---------- Menu de la semaine + liste de courses ----------
  const semActuelle = numSemaine(new Date());
  const tentativeMenu = menu && menu.sem === semActuelle ? menu.tentative : 0;
  const recettesMenu = idsMenu(RECETTES, profil, saison, semActuelle, tentativeMenu)
    .map(id => RECETTES.find(r => r.id === id))
    .filter(Boolean);
  const changerMenu = () => {
    const nm = { sem: semActuelle, tentative: tentativeMenu + 1 };
    setMenu(nm);
    saveMenu(nm);
    setCoches({});
    saveCoches({});
  };
  const basculerCourse = (t) => {
    const nc = { ...coches, [t]: !coches[t] };
    setCoches(nc);
    saveCoches(nc);
  };
  // ---------- Photos des plats ----------
  const ajouterPhoto = (id, fichier) => {
    const lecteur = new FileReader();
    lecteur.onload = () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        const echelle = Math.min(1, 800 / Math.max(img.width, img.height));
        c.width = Math.round(img.width * echelle);
        c.height = Math.round(img.height * echelle);
        const ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0, c.width, c.height);
        let apetit = null;
        try { apetit = c.toDataURL("image/jpeg", 0.65); } catch (e) {}
        if (!apetit) return;
        const np = Object.assign({}, photos);
        np[id] = apetit;
        if (savePhotos(np)) setPhotos(np);
        else window.alert("Mémoire du téléphone pleine : supprime une ancienne photo pour en ajouter une nouvelle.");
      };
      img.src = lecteur.result;
    };
    lecteur.readAsDataURL(fichier);
  };
  const supprimerPhoto = (id) => {
    const np = Object.assign({}, photos);
    delete np[id];
    setPhotos(np);
    savePhotos(np);
  };
  // ---------- Partage d'une recette par lien ----------
  const partagerRecette = (rr) => {
    const base = (window.location && window.location.href.split("#")[0]) || "https://vbricier.github.io/ma-cuisine/";
    const url = base + "#recette=" + rr.id;
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({ title: "Ma Cuisine : " + rr.titre, text: "Regarde cette recette : " + rr.titre, url: url }).catch(function () {});
      return;
    }
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        setPartageOk(true);
        setTimeout(function () { setPartageOk(false); }, 3000);
      }, function () {});
      return;
    }
    try { window.prompt("Copie ce lien :", url); } catch (e) {}
  };
  // Agrégation des ingrédients des 7 recettes, sans doublons
  const listeCourses = [];
  const vusCourses = new Set();
  recettesMenu.forEach(r => (r.ingredients || []).forEach(i => {
    const cle = i.toLowerCase();
    const existant = listeCourses.find(x => x.texte.toLowerCase() === cle);
    if (existant) existant.plats.push(r.titre);
    else { vusCourses.add(cle); listeCourses.push({ texte: i, plats: [r.titre] }); }
  }));
  const nbCoche = listeCourses.filter(x => coches[x.texte]).length;

  // ---------- Stats des recettes testées ----------
  const avisListe = Object.values(AVIS).filter(Boolean);
  const nbTestees = avisListe.length;
  const nbReussies = avisListe.filter(a => a.statut === 0).length;
  const avisEtoiles = avisListe.filter(a => a.etoiles);
  const moyEtoiles = avisEtoiles.length
    ? Math.round((avisEtoiles.reduce((s, a) => s + a.etoiles, 0) / avisEtoiles.length) * 10) / 10
    : 0;
  const flamme = flammeActive();
  const recettesFetes = RECETTES
    .filter(r => (r.themes || []).includes("fetes"))
    .sort((a, b) => scoreRecette(b) - scoreRecette(a));

  // ---------- Écran recette ----------
  if (recetteOuverte) {
    const r = recetteOuverte;
    const avancerPas = () => {
      if (pasAPas === null) return;
      if (pasAPas >= r.etapes.length - 1) setPasAPas(null);
      else setPasAPas(p => p + 1);
    };
    return (
      <div className="min-h-screen bg-stone-50 pb-28">
        <div className="bg-amber-500 text-white p-6 pb-8 rounded-b-3xl" style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 1.5rem)" }}>
          <button onClick={() => setRecetteOuverte(null)} className="text-white/90 text-base font-medium px-3 -ml-3 py-2 -mt-2 mb-2 active:opacity-60 transition">← Retour</button>
          {photos[r.id] ? (
            <img src={photos[r.id]} alt="Mon plat réussi" className="w-28 h-28 rounded-2xl object-cover mb-2 shadow-lg" />
          ) : (
            <div className="text-5xl mb-2">{r.image}</div>
          )}
          <h1 className="text-2xl font-bold">{r.titre}</h1>
          <div className="flex items-center gap-3 mt-2 text-sm text-white/90">
            <span>{r.temps}</span><span>·</span><span className="text-white">{r.categorie}</span>
          </div>
          <div className="mt-1 flex items-center gap-3">
            <Etoiles n={r.difficulte} />
            <Prix n={r.cout} />
          </div>
        </div>
        <div className="p-5 max-w-md mx-auto space-y-5">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
            <div className="flex items-center justify-between mb-3 gap-2">
              <h3 className="font-semibold text-stone-800">🛒 Ingrédients</h3>
              <div className="flex gap-1">
                <span className="text-xs text-stone-400 self-center mr-1">Pour</span>
                {[1, 2, 4, 6, 8].map(p => (
                  <button key={p} onClick={() => setPortions(p)}
                    className={`w-7 h-7 rounded-full text-xs font-semibold transition ${portions === p ? "bg-amber-500 text-white" : "bg-stone-100 text-stone-500"}`}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <ul className="space-y-1.5 text-sm text-stone-600">
              {r.ingredients.map(i => <li key={i}>• {adapterQuantite(i, portions / (r.portions || 4))}</li>)}
            </ul>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
            <div className="flex items-center justify-between mb-3 gap-2">
              <h3 className="font-semibold text-stone-800">👨‍🍳 Préparation</h3>
              <button onClick={() => setPasAPas(0)}
                className="shrink-0 text-xs px-3 py-1.5 rounded-full bg-stone-800 text-white font-medium active:scale-95 transition">
                ▶ Pas-à-pas
              </button>
            </div>
            <ol className="space-y-3">
              {r.etapes.map((e, i) => (
                <li key={i} className="flex gap-3 text-sm text-stone-600">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-amber-100 text-amber-700 text-xs font-bold flex items-center justify-center">{i + 1}</span>
                  <span>{e}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100">
            <h3 className="font-semibold text-amber-800 mb-2">🎯 Le conseil technique du chef</h3>
            <p className="text-sm text-stone-700">{r.conseil}</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-fuchsia-100" style={{ borderLeft: "4px solid #d946ef" }}>
            <h3 className="font-semibold text-fuchsia-700 mb-3">✨ Pimp ta recette : rends-la unique</h3>
            <div className="space-y-3">
              {pimpRecette(r).map((idee, i) => (
                <div key={i} className="text-sm">
                  <div className="font-medium text-fuchsia-800">{idee.titre}</div>
                  <p className="text-stone-600 leading-snug">{idee.texte}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
            <h3 className="font-semibold text-stone-800 mb-2">📖 Le savais-tu ?</h3>
            <p className="text-sm text-stone-600">{r.anecdote}</p>
          </div>
          <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
            <h3 className="font-semibold text-emerald-800 mb-2">🥗 L'équilibre de l'assiette</h3>
            <p className="text-sm text-stone-700">{r.equilibre}</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100" style={{ borderLeft: "4px solid #7c3aed" }}>
            <h3 className="font-semibold text-violet-700 mb-3">🥂 L'accord du chef</h3>
            <div className="space-y-3">
              {accordsRecette(r).map((ac, i) => (
                <div key={i} className="text-sm">
                  <div className="font-medium text-violet-800">{ac.titre}</div>
                  <p className="text-stone-600 leading-snug">{ac.texte}</p>
                </div>
              ))}
            </div>
          </div>
          {produitsEnJeu(r).length > 0 && (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
              <h3 className="font-semibold text-stone-800 mb-1">🧠 Les produits en jeu</h3>
              <p className="text-xs text-stone-400 mb-3">D'où vient ce que tu cuisines, et avec quoi le marier</p>
              <div className="space-y-3">
                {produitsEnJeu(r).map(p => (
                  <div key={p.nom} className="flex gap-3 text-sm">
                    <span className="text-2xl shrink-0">{p.emoji}</span>
                    <div>
                      <div className="font-medium text-stone-800">{p.nom}</div>
                      <p className="text-stone-600 leading-snug">🌍 {p.provenance}</p>
                      <p className="text-stone-500 leading-snug text-xs mt-0.5">🍂 {p.saison} · 🤝 S'accorde avec : {p.accords}</p>
                      <p className="text-stone-500 leading-snug text-xs mt-0.5">💡 {p.info}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {pourLaSuite(r).length > 0 && (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100" style={{ borderLeft: "4px solid #f59e0b" }}>
              <h3 className="font-semibold text-amber-800 mb-1">🎓 Pour la suite : entraîne-toi</h3>
              <p className="text-xs text-stone-400 mb-3">Un ingrédient familier + une nouvelle difficulté = tu progresses sans t'en rendre compte</p>
              <div className="space-y-2">
                {pourLaSuite(r).map(o => (
                  <button key={o.x.id} onClick={() => { setRecetteOuverte(o.x); setPasAPas(null); window.scrollTo(0, 0); }}
                    className="w-full text-left px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-100 text-sm active:scale-[0.98] transition">
                    <span className="font-medium text-stone-800">{(o.x.emoji || "🍳")} {o.x.titre}</span>
                    <span className="block text-xs text-stone-500">
                      {o.partages > 0 ? "Réutilise " + o.partages + " ingrédient" + (o.partages > 1 ? "s" : "") + " que tu connais déjà" : "Même univers de goûts"} · {o.x.temps}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-emerald-100" style={{ borderLeft: "4px solid #10b981" }}>
            <h3 className="font-semibold text-emerald-800 mb-3">📝 J'ai testé cette recette</h3>
            <div className="flex items-center gap-1.5 mb-4">
              <span className="text-xs text-stone-400 mr-1">Ma note :</span>
              {[1, 2, 3, 4, 5].map(n => (
                <button key={n} onClick={() => enregistrerAvis(r.id, () => ({ etoiles: n }))}
                  className="text-2xl leading-none active:scale-90 transition">
                  {((AVIS[r.id] && AVIS[r.id].etoiles) || 0) >= n ? "⭐" : <span className="text-stone-300">☆</span>}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {STATUTS_TEST.map((s, i) => (
                <button key={s} onClick={() => enregistrerAvis(r.id, a => ({ statut: i, date: new Date().toLocaleDateString("fr-FR") }))}
                  className={`flex-1 py-2 rounded-xl border text-sm font-medium active:scale-[0.97] transition ${(AVIS[r.id] ? AVIS[r.id].statut : null) === i ? "bg-emerald-500 text-white border-emerald-500" : "bg-white border-stone-200 text-stone-600"}`}>
                  {s}
                </button>
              ))}
            </div>
            {AVIS[r.id] && (
              <p className="text-xs text-emerald-600 mt-3">
                ✓ Enregistré{AVIS[r.id].date ? " le " + AVIS[r.id].date : ""} · {libelleAvis(AVIS[r.id])}
              </p>
            )}
            {!AVIS[r.id] && (
              <p className="text-xs text-stone-400 mt-3">Note cette recette après l'avoir cuisinée : elle influencera tes futurs menus.</p>
            )}
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
            <h3 className="font-semibold text-stone-800 mb-2">📖 Mon carnet</h3>
            <button
              onClick={() => basculerFavori(r.id)}
              className={`w-full py-2.5 rounded-xl font-medium text-sm mb-3 transition ${favoris.includes(r.id) ? "bg-amber-500 text-white" : "border border-amber-300 text-amber-700"}`}
            >
              {favoris.includes(r.id) ? "★ Sauvegardée dans mon carnet" : "☆ Sauvegarder dans mon carnet"}
            </button>
            <textarea
              className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-amber-400 min-h-[90px]"
              placeholder="Tes commentaires : ce que tu as appris, modifié, raté ou réussi, une idée pour la prochaine fois..."
              value={notes[r.id] || ""}
              onChange={e => majNote(r.id, e.target.value)}
            />
            {notes[r.id] && <p className="text-xs text-emerald-600 mt-2">✓ Commentaire enregistré</p>}
            <div className="mt-4">
              <div className="text-xs uppercase tracking-wide text-stone-400 font-medium mb-2">📷 Ma photo du plat</div>
              {photos[r.id] ? (
                <div>
                  <img src={photos[r.id]} alt="Mon plat" className="w-full rounded-xl border border-stone-100" />
                  <button onClick={() => supprimerPhoto(r.id)} className="mt-2 text-xs text-rose-500 font-medium">Supprimer la photo</button>
                </div>
              ) : (
                <label className="block w-full py-2.5 rounded-xl border border-dashed border-stone-300 text-center text-sm text-stone-500">
                  + Prendre ou choisir une photo
                  <input type="file" accept="image/*" className="hidden" onChange={e => { if (e.target.files && e.target.files[0]) ajouterPhoto(r.id, e.target.files[0]); e.target.value = ""; }} />
                </label>
              )}
            </div>
            <button
              onClick={() => partagerRecette(r)}
              className="w-full mt-4 py-2.5 rounded-xl border border-stone-300 text-stone-700 font-medium text-sm transition"
            >
              🔗 Partager cette recette
            </button>
            {partageOk && <p className="text-xs text-emerald-600 mt-2">✓ Lien copié : colle-le dans un message</p>}
          </div>

          {/* Mode pas-à-pas plein écran */}
          {pasAPas !== null && (
            <div className="fixed inset-0 z-50 flex flex-col" style={{ background: "#292520" }}>
              <div className="flex items-center justify-between px-5 pt-6 text-stone-300">
                <span className="text-sm font-medium">Étape {pasAPas + 1} / {r.etapes.length}</span>
                <button onClick={() => setPasAPas(null)} className="text-2xl px-3 py-1 -mr-2 active:opacity-60">✕</button>
              </div>
              <div className="flex gap-1.5 px-5 mt-3">
                {r.etapes.map((_, i) => (
                  <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= pasAPas ? "bg-amber-500" : "bg-stone-700"}`} />
                ))}
              </div>
              <div
                className="flex-1 flex items-center px-6 py-8 cursor-pointer"
                onClick={() => { if (pasAPas < r.etapes.length - 1) setPasAPas(p => p + 1); }}
              >
                <p className="text-stone-50 text-2xl leading-relaxed font-medium">{r.etapes[pasAPas]}</p>
              </div>
              <div className="px-6 pb-10 pt-2">
                <button onClick={avancerPas}
                  className="w-full py-4 rounded-2xl bg-amber-500 text-white text-lg font-bold active:scale-[0.98] transition">
                  {pasAPas === r.etapes.length - 1 ? "Terminer 🎉" : "Étape suivante"}
                </button>
                {pasAPas > 0 && (
                  <button onClick={() => setPasAPas(p => p - 1)}
                    className="w-full py-3 text-stone-400 text-sm font-medium active:opacity-60">
                    ← Revoir l'étape précédente
                  </button>
                )}
                <p className="text-center text-[10px] text-stone-500 mt-2">Touche le texte pour avancer · l'écran reste allumé</p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ---------- Écran cours / quiz ----------
  if (coursOuvert) {
    if (modeQuiz) return <Quiz cours={modeQuiz} onRetour={() => setModeQuiz(null)} />;
    const c = coursOuvert;
    return (
      <div className="min-h-screen bg-stone-50 pb-28">
        <div className="bg-amber-500 text-white p-6 pb-8 rounded-b-3xl" style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 1.5rem)" }}>
          <button onClick={() => setCoursOuvert(null)} className="text-white/90 text-base font-medium px-3 -ml-3 py-2 -mt-2 mb-2 active:opacity-60 transition">← Retour</button>
          <div className="text-5xl mb-2">{c.image}</div>
          <h1 className="text-2xl font-bold">{c.titre}</h1>
          <p className="text-sm text-white/90 mt-1">Cours · {c.duree}</p>
        </div>
        <div className="p-5 max-w-md mx-auto space-y-4">
          {c.contenu.map((p, i) => (
            <p key={i} className="text-sm text-stone-700 leading-relaxed">{p}</p>
          ))}
          <button onClick={() => setModeQuiz(c)}
            className="w-full py-3 rounded-xl bg-stone-800 text-white font-semibold active:scale-[0.98] transition mt-2">
            🧠 Tester mes connaissances
          </button>
        </div>
      </div>
    );
  }

  // ---------- Application ----------
  return (
    <div className="min-h-screen bg-stone-50 pb-24" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {/* En-tête (toujours visible) */}
      <div className="marche-awning sticky top-0 z-20 bg-amber-500 text-white px-5 pt-6 pb-4 rounded-b-2xl shadow-sm" style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 1.5rem)" }}>
        <p className="text-white/80 text-sm">Salut {profil.nom} 👋</p>
        <h1 className="text-2xl font-bold">Ma Cuisine</h1>
        {profil.platReve && (
          <p className="text-sm text-white/85 mt-0.5">Objectif du moment : réussir « {profil.platReve} »</p>
        )}
      </div>

      <div className="p-5 max-w-md mx-auto space-y-8">
        {onglet === "accueil" && (
          <>
            {profil.rappelHeure !== undefined && profil.rappelHeure !== null && !rappelDejaVu(profil.rappelHeure) && (
              <button onClick={() => { marquerRappelVu(); setRecetteOuverte(recetteJour); }} className="w-full text-left p-4 rounded-2xl bg-amber-100 border border-amber-300 flex items-center gap-3 active:scale-[0.99] transition">
                <span className="text-3xl">🔔</span>
                <span className="flex-1">
                  <span className="block font-semibold text-amber-900">C'est l'heure de ta cuisine du jour !</span>
                  <span className="block text-sm text-amber-800">Ton rappel de {profil.rappelHeure} h : la recette du jour t'attend.</span>
                </span>
                <span className="text-amber-600 text-xl">›</span>
              </button>
            )}
            {/* Recette du jour */}
            <section>
              <h2 className="font-semibold text-stone-800 mb-3 flex items-center gap-2">
                🍳 Ta recette du jour <span className="text-sm font-normal text-stone-400">{SAISONS[saison]} de saison · ton rythme : {RYTHMES[profil.rythme]}</span>
              </h2>
              <CarteRecette r={recetteJour} onOuvrir={setRecetteOuverte} exclu={profil.exclusions} saison={saison} budget={profil.budget} />
              <div className="grid grid-cols-3 gap-3 mt-3 text-center">
                <div className="bg-white rounded-2xl p-3 shadow-sm border border-stone-100">
                  <div className="text-xl font-bold text-stone-800">{profil.niveau + 1}/4</div>
                  <div className="text-xs text-stone-500">Niveau</div>
                </div>
                <div className="bg-white rounded-2xl p-3 shadow-sm border border-stone-100">
                  <div className="text-xl font-bold text-stone-800">{nbQuizFaits}/{COURS.length}</div>
                  <div className="text-xs text-stone-500">Quiz réussis</div>
                </div>
                <div className="bg-white rounded-2xl p-3 shadow-sm border border-stone-100">
                  <div className="text-xl font-bold text-orange-500">{flamme ? "🔥 " + flamme : "—"}</div>
                  <div className="text-xs text-stone-500">Série (jours)</div>
                </div>
              </div>
            </section>

            {/* Parcours vers le plat de rêve */}
            {profil.platReve && (versObjectif.length > 0 || etapesReveProfil.length > 0) && (
              <section>
                <h2 className="font-semibold text-stone-800 mb-1">🎯 Des étapes vers « {profil.platReve} »</h2>
                <p className="text-xs text-stone-400 mb-3">
                  Ces recettes partagent techniques et ingrédients avec ton objectif : chaque réussite te rapproche du grand jour.
                </p>
                {etapesReveProfil.length > 0 && (
                  <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4 mb-3">
                    <div className="text-[10px] uppercase tracking-wide text-stone-400 font-semibold mb-2">Les techniques à maîtriser</div>
                    <ul className="space-y-1.5">
                      {etapesReveProfil.map(t => (
                        <li key={t.id} className="flex items-center gap-2 text-sm">
                          <span className={"w-5 h-5 rounded-md border flex items-center justify-center text-[10px] font-bold shrink-0 " + (t.fait ? "bg-emerald-500 border-emerald-500 text-white" : "border-stone-300")}>{t.fait ? "✓" : ""}</span>
                          <span className={t.fait ? "line-through text-stone-400" : "text-stone-700"}>{t.label}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-[10px] text-stone-400 mt-2 leading-snug">Étapes cochées automatiquement quand tu marques « Réussi » une recette qui travaille la même technique.</p>
                  </div>
                )}
                <div className="space-y-3">
                  {versObjectif.map(({ r, s }, i) => (
                    <div key={r.id} className="relative">
                      <CarteRecette r={r} onOuvrir={setRecetteOuverte} exclu={profil.exclusions} saison={saison} budget={profil.budget} />
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-fuchsia-500 text-white text-[10px] font-bold">
                        {i === 0 ? "★ LE PLUS PROCHE" : `Étape ${i + 1}`}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Menu de la semaine */}
            <section>
              <div className="flex items-center justify-between gap-3 mb-3">
                <h2 className="font-semibold text-stone-800">🗓️ Mon menu de la semaine</h2>
                <button
                  onClick={changerMenu}
                  className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-amber-300 text-amber-700 bg-white font-medium active:scale-95 transition"
                >
                  🔀 Un autre menu
                </button>
              </div>
              <div className="bg-white rounded-2xl border border-stone-100 shadow-sm divide-y divide-stone-100 overflow-hidden">
                {recettesMenu.map((r, i) => (
                  <button key={r.id + "-" + i} onClick={() => setRecetteOuverte(r)}
                    className="w-full text-left px-4 py-3 flex items-center gap-3 active:bg-stone-50 transition">
                    <span className="text-[10px] uppercase tracking-wide text-stone-400 font-semibold w-16 shrink-0">{JOURS[i]}</span>
                    <span className="text-xl shrink-0">{r.image}</span>
                    <span className="flex-1 min-w-0 text-sm font-medium text-stone-800 truncate">{r.titre}</span>
                    <Etoiles n={r.difficulte} />
                  </button>
                ))}
              </div>
              <button
                onClick={() => setListeOuverte(o => !o)}
                className="mt-3 w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold active:scale-[0.98] transition"
              >
                🛒 {listeOuverte ? "Masquer la liste de courses" : "Voir la liste de courses"}
              </button>
              {listeOuverte && (
                <div className="mt-3 bg-white rounded-2xl border border-stone-100 shadow-sm p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-stone-800">
                      {nbCoche} / {listeCourses.length} articles
                    </span>
                    {nbCoche > 0 && (
                      <button
                        onClick={() => { setCoches({}); saveCoches({}); }}
                        className="text-xs text-stone-400 underline"
                      >
                        Tout décocher
                      </button>
                    )}
                  </div>
                  <div className="space-y-0.5">
                    {listeCourses.map(x => (
                      <button key={x.texte} onClick={() => basculerCourse(x.texte)}
                        className="w-full flex items-start gap-3 px-2 py-2 rounded-xl text-left active:bg-stone-50 transition">
                        <span className={`shrink-0 w-5 h-5 mt-0.5 rounded-md border flex items-center justify-center text-xs font-bold ${coches[x.texte] ? "bg-emerald-500 border-emerald-500 text-white" : "border-stone-300"}`}>
                          {coches[x.texte] ? "✓" : ""}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`block text-sm leading-snug ${coches[x.texte] ? "line-through text-stone-400" : "text-stone-700"}`}>{x.texte}</span>
                          <span className="block text-[10px] text-stone-400 leading-snug">{x.plats.join(" · ")}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-stone-400 mt-3 leading-snug">
                    Les quantités sont celles des recettes (environ 4 personnes). Ton panier est enregistré automatiquement, même si tu fermes l'app.
                  </p>
                </div>
              )}
            </section>

            {/* Spécial fêtes */}
            {recettesFetes.length > 0 && (
              <section>
                <h2 className="font-semibold text-stone-800 mb-1">🎄 Spécial fêtes</h2>
                <p className="text-xs text-stone-400 mb-3">
                  Réveillons, invités de dernière minute ou envies de gala : ces recettes font toujours leur effet.
                </p>
                <div className="space-y-3">
                  {recettesFetes.slice(0, 6).map(r => (
                    <CarteRecette key={r.id} r={r} onOuvrir={setRecetteOuverte} exclu={profil.exclusions} saison={saison} budget={profil.budget} />
                  ))}
                </div>
              </section>
            )}

            {/* J'ai dans mon frigo */}
            <FrigoSection frigo={frigo} setFrigo={setFrigo} onOuvrir={setRecetteOuverte} saison={saison} budget={profil.budget} />

            {/* Toutes les recettes */}
            <section>
              <h2 className="font-semibold text-stone-800 mb-3">📚 Toutes les recettes</h2>
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
                <button onClick={() => setFiltreTheme("tous")}
                  className={`shrink-0 px-3 py-1.5 rounded-full border text-xs font-medium ${filtreTheme === "tous" ? "bg-stone-800 text-white border-stone-800" : "bg-white border-stone-200"}`}>
                  Toutes
                </button>
                {THEMES.map(t => (
                  <button key={t.id} onClick={() => setFiltreTheme(t.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-full border text-xs font-medium ${filtreTheme === t.id ? "bg-stone-800 text-white border-stone-800" : "bg-white border-stone-200"}`}>
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="space-y-3">
                {RECETTES
                  .filter(r => filtreTheme === "tous" || (r.themes || []).includes(filtreTheme))
                  .map(r => <CarteRecette key={r.id} r={r} onOuvrir={setRecetteOuverte} exclu={profil.exclusions} saison={saison} budget={profil.budget} />)}
              </div>
            </section>
          </>
        )}

        {onglet === "marche" && (
          <section>
            <h2 className="font-semibold text-stone-800 mb-1">🛒 Le marché du jour</h2>
            <p className="text-xs text-stone-400 mb-4">
              5 produits à découvrir · carte {Math.min(idxProduit + 1, produitsJour.length)} / {produitsJour.length}
            </p>
            <CarteProduit
              produit={produitsJour[idxProduit % produitsJour.length]}
              recettes={recettesAvecProduit(produitsJour[idxProduit % produitsJour.length]).slice(0, 3)}
              onOuvrirRecette={id => setRecetteOuverte(RECETTES.find(r => r.id === id))}
              onSuivant={() => setIdxProduit(i => (i + 1) % produitsJour.length)}
              onPrecedent={() => setIdxProduit(i => (i + produitsJour.length - 1) % produitsJour.length)}
            />
          </section>
        )}

        {onglet === "cours" && (
          <section>
            <h2 className="font-semibold text-stone-800 mb-3">🎓 Cours de gastronomie</h2>
            <div className="space-y-3">
              {scoreCours.map(({ c, s }) => (
                <button key={c.id} onClick={() => setCoursOuvert(c)}
                  className="w-full text-left bg-white rounded-2xl shadow-sm border border-stone-100 p-4 hover:shadow-md transition active:scale-[0.98] flex items-center gap-4">
                  <div className="text-4xl w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">{c.image}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-stone-800">{c.titre}</div>
                    <div className="text-xs text-stone-500 mt-0.5">{c.duree} · {c.quiz.length} questions</div>
                  </div>
                  {s !== null && (
                    <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium">{s}/{c.quiz.length}</span>
                  )}
                </button>
              ))}
            </div>
          </section>
        )}

        {onglet === "carnet" && (
          <section>
            <h2 className="font-semibold text-stone-800 mb-3">📖 Mon carnet</h2>
            {favoris.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 text-center">
                <div className="text-4xl mb-2">📖</div>
                <p className="text-sm text-stone-500">Ton carnet est vide. Sauvegarde des recettes depuis leur page (☆ Sauvegarder) et note tes impressions après les avoir testées !</p>
              </div>
            ) : (
              <div className="space-y-3">
                {RECETTES.filter(r => favoris.includes(r.id)).map(r => (
                  <div key={r.id}>
                    <CarteRecette r={r} onOuvrir={setRecetteOuverte} exclu={profil.exclusions} saison={saison} budget={profil.budget} />
                    {notes[r.id] && (
                      <p className="text-xs text-stone-500 bg-amber-50 rounded-xl px-3 py-2 mt-1.5 border border-amber-100">
                        💬 {notes[r.id]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {onglet === "profil" && (
          <section className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-5 space-y-5">
              <div>
                <h2 className="font-semibold text-stone-800 text-lg">{profil.nom}</h2>
                <p className="text-xs text-stone-400">Modifie tout ce que tu veux, c'est enregistré automatiquement ✓</p>
              </div>

              <div>
                <div className="text-xs uppercase tracking-wide text-stone-400 font-medium mb-2">Niveau</div>
                <div className="flex flex-wrap gap-2">
                  {NIVEAUX.map((n, i) => (
                    <button key={n} onClick={() => setProfilAndSave(p => ({ ...p, niveau: i }))}
                      className={`px-3 py-1.5 rounded-full border text-sm ${profil.niveau === i ? "bg-amber-500 text-white border-amber-500" : "bg-white border-stone-200"}`}>
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs uppercase tracking-wide text-stone-400 font-medium mb-2">Mes univers de cuisine</div>
                <div className="flex flex-wrap gap-2">
                  {THEMES.map(t => (
                    <button key={t.id} onClick={() => setProfilAndSave(p => ({
                      ...p,
                      themes: p.themes.includes(t.id) ? p.themes.filter(x => x !== t.id) : [...p.themes, t.id],
                    }))}
                      className={`px-3 py-1.5 rounded-full border text-sm ${profil.themes.includes(t.id) ? "bg-amber-500 text-white border-amber-500" : "bg-white border-stone-200"}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs uppercase tracking-wide text-stone-400 font-medium mb-2">Budget par plat</div>
                <div className="flex gap-2">
                  {BUDGETS.map((b, i) => (
                    <button key={b} onClick={() => setProfilAndSave(p => ({ ...p, budget: i }))}
                      className={`flex-1 px-2 py-2 rounded-xl border text-sm ${profil.budget === i ? "bg-emerald-600 text-white border-emerald-600" : "bg-white border-stone-200"}`}>
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs uppercase tracking-wide text-stone-400 font-medium mb-2">Aliments exclus</div>
                <div className="flex gap-2 mb-3">
                  <input
                    className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-sm focus:outline-none focus:border-amber-400"
                    placeholder="Ajouter un aliment..."
                    value={profil.saisieExclusion || ""}
                    onChange={e => setProfil(p => ({ ...p, saisieExclusion: e.target.value }))}
                  />
                  <button
                    onClick={() => {
                      const v = (profil.saisieExclusion || "").trim();
                      if (v) setProfilAndSave(p => ({ ...p, exclusions: [...p.exclusions, v], saisieExclusion: "" }));
                    }}
                    className="px-3 rounded-xl bg-rose-500 text-white text-sm font-medium"
                  >
                    + Ajouter
                  </button>
                </div>
                {profil.exclusions.length ? (
                  <div className="flex flex-wrap gap-1.5">
                    {profil.exclusions.map(a => (
                      <button key={a} onClick={() => setProfilAndSave(p => ({ ...p, exclusions: p.exclusions.filter(x => x !== a) }))}
                        className="px-2 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-medium">
                        {a} ✕
                      </button>
                    ))}
                  </div>
                ) : <p className="text-stone-400 text-sm">Aucun, tu es omnivore !</p>}
              </div>

              <div>
                <div className="text-xs uppercase tracking-wide text-stone-400 font-medium mb-2">Rythme</div>
                <select
                  value={profil.rythme}
                  onChange={e => setProfilAndSave(p => ({ ...p, rythme: Number(e.target.value) }))}
                  className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-amber-400"
                >
                  {RYTHMES.map((r, i) => <option key={r} value={i}>{r}</option>)}
                </select>
              </div>

              <div>
                <div className="text-xs uppercase tracking-wide text-stone-400 font-medium mb-2">Rappel du jour</div>
                <select
                  value={profil.rappelHeure === undefined || profil.rappelHeure === null ? -1 : profil.rappelHeure}
                  onChange={e => { const v = Number(e.target.value); setProfilAndSave(p => ({ ...p, rappelHeure: v === -1 ? null : v })); if (v !== -1) marquerRappelVu(); }}
                  className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-amber-400"
                >
                  <option value={-1}>Désactivé</option>
                  {[7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21].map(h => <option key={h} value={h}>Tous les jours à {h} h</option>)}
                </select>
                <p className="text-xs text-stone-400 mt-1">En ouvrant l'app après l'heure choisie, une petite cloche te propose la recette du jour.</p>
              </div>

              <div>
                <div className="text-xs uppercase tracking-wide text-stone-400 font-medium mb-2">Plat de rêve</div>
                <input
                  className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm focus:outline-none focus:border-amber-400"
                  value={profil.platReve || ""}
                  onChange={e => setProfilAndSave(p => ({ ...p, platReve: e.target.value }))}
                  placeholder="Ex : un soufflé au chocolat..."
                />
              </div>
            </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-5">
              <div className="text-xs uppercase tracking-wide text-stone-400 font-medium mb-3">📊 Mes recettes testées</div>
              {nbTestees === 0 ? (
                <p className="text-sm text-stone-500 leading-snug">
                  Aucune recette testée pour l'instant. Ouvre une recette, cuisine-la, puis note-la dans « J'ai testé cette recette » !
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-stone-50 rounded-xl py-3">
                    <div className="text-xl font-bold text-stone-800">{nbTestees}</div>
                    <div className="text-xs text-stone-500">Testées</div>
                  </div>
                  <div className="bg-emerald-50 rounded-xl py-3">
                    <div className="text-xl font-bold text-emerald-600">{nbReussies}</div>
                    <div className="text-xs text-stone-500">Réussies</div>
                  </div>
                  <div className="bg-amber-50 rounded-xl py-3">
                    <div className="text-xl font-bold text-amber-500">{moyEtoiles ? "⭐ " + String(moyEtoiles).replace(".", ",") : "—"}</div>
                    <div className="text-xs text-stone-500">Note moyenne</div>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-5">
              <div className="text-xs uppercase tracking-wide text-stone-400 font-medium mb-2">🎓 Mes quiz gastronomiques</div>
              <div className="space-y-2">
                {COURS.map(c => {
                  const s = loadQuizScore(c.id);
                  return (
                    <div key={c.id} className="flex items-center gap-3 text-sm">
                      <span className="text-lg">{c.image}</span>
                      <span className="flex-1 text-stone-700">{c.titre}</span>
                      {s === null ? (
                        <span className="text-stone-400 text-xs">Pas encore tenté</span>
                      ) : (
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${s === c.quiz.length ? "bg-emerald-100 text-emerald-700" : s >= c.quiz.length / 2 ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"}`}>
                          {s}/{c.quiz.length}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Barre de navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-100 flex py-2 pb-[env(safe-area-inset-bottom)] max-w-md mx-auto">
        {[
          { id: "accueil", icone: "🍳", label: "Cuisiner" },
          { id: "marche", icone: "🛒", label: "Marché" },
          { id: "cours", icone: "🎓", label: "Apprendre" },
          { id: "carnet", icone: "📖", label: "Carnet" },
          { id: "profil", icone: "👤", label: "Profil" },
        ].map(t => (
          <button key={t.id} onClick={() => setOnglet(t.id)} className="flex-1 flex flex-col items-center gap-0.5 py-1 min-w-0">
            <span className={`text-xl transition-transform ${onglet === t.id ? "scale-110" : "opacity-50 grayscale"}`}>{t.icone}</span>
            <span className={`text-[10px] truncate ${onglet === t.id ? "text-amber-600 font-semibold" : "text-stone-400"}`}>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}


window.__etat = "rendu lance";
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
