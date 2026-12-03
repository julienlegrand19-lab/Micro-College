# Astréon RPM — V0.50 bêta candidate

Branche de travail : rpm-voyage-temporel-v1. Aucun déploiement public effectué.

## Périmètre
Six mondes, six fragments, cinq sanctuaires séparés et la citadelle finale ; le donjon de Crotone est intégré à sa carte. 47 défis de mathématiques principaux, dont six sceaux finaux. Bilan formatif sur 20 (3+3+4+3+4+3), établi à partir de la première réponse. Les essais suivants et les combats ne changent pas le score.

## Validation
- V0.49 : 36 scripts de test RPM passés dans la campagne Chromium 47205942853.
- V0.50 : audit logique exécuté sur les modules réels : 88 257 assertions, 47 défis, 4 096 combinaisons de premières réponses et six fragments. Les réponses de référence sont indépendantes des réponses configurées dans les modules.
- Le test historique smoke.mjs utilisait un sélecteur ambigu ; corrigé pour viser scratch.html. Nouvelle campagne générale à vérifier.
- Audit V0.50 ajouté au pipeline RPM : validation de la branche finale à confirmer.

## Essai de classe
Ouvrir dnb/chronolithe.html via un serveur HTTP local. Choisir le mode de fluidité adapté et laisser les élèves jouer sans imposer de son. Tester en portrait et paysage, au clavier et au tactile, avec et sans casque. Vérifier la lisibilité des consignes, le temps de jeu, les aides et le bilan de fin. Ne pas traiter le score indicatif comme une note officielle sans validation pédagogique.

## Limites
Moteur 2D vectoriel et animations locales, pas de Studio Core natif intégré. Synthèse sonore procédurale. Sauvegardes locales au navigateur et à l'origine web, sans synchronisation enseignant ni protection contre la modification volontaire. Performances des tablettes physiques, accès réseau et parcours utilisateur continu intégral à confirmer. Pas de modification de la production active.