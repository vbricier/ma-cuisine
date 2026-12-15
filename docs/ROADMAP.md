# Roadmap

## Phase 0 — Fondations ✅
- [x] Créer le dépôt GitHub
- [x] Définir les rôles des agents IA (6 agents)
- [x] Prototype PWA : onboarding, profil éditable, recettes, quiz, carnet, marché du jour

## Phase 1 — Contenu & personnalisation
- [ ] Banque de recettes étoffée (30-50 recettes, tous univers)
- [ ] 5 cours de culture gastronomique avec quiz
- [ ] Banque de cartes produits (marché du jour) enrichie
- [ ] Photos libre de droits (dossier assets/)
- [ ] Figer le format JSON des cours (content/lessons/)

## Phase 2 — Intelligences
- [ ] Recommandation personnalisée (univers, budget, exclusions, niveau, saison) — logique en place
- [ ] Générateur d'idées (accords, équilibres, substitution d'ingrédients)
- [ ] Menu hebdomadaire automatique selon le profil et le budget

## Fonctionnalités validées par l'utilisateur (agent Innovation)
- [ ] **« J'ai dans mon frigo »** : cocher ses ingrédients → recettes réalisables (priorité, indépendante)
- [ ] **Liste de courses du menu** : générée depuis le menu hebdo (après le menu hebdo, Phase 2)
- [ ] **Duel de quiz** : défier un ami (réservé à l'ouverture publique)

## Propositions refusées / reportées
- Minuteur intégré : à reproposer plus tard
- (archives dans agents/innovation.md)

## Phase 3 — Agents autonomes
- [ ] Automatisation des agents via GitHub Actions
- [ ] Boucle de feedback utilisateur → amélioration du contenu

## Décisions prises
- **Plateforme** : PWA (web app installable)
- **Contenu** : mix recettes curées + IA pour conseils et adaptations
- **Rythme** : au choix de l'utilisateur (jour ou semaine)
- **Profil** : modifiable à tout moment depuis l'onglet Profil
- **Marché du jour** : 5 cartes produits par jour, navigation par swipe
- **Saisonnalité** : recettes et produits tiennent compte de la période
- **Chaîne de production** : Innovation → utilisateur → PO → dev → Chef/Prof/Nutritionniste → Contrôle Qualité
