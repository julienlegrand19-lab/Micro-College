# Parc des savoirs — objectif WAHOU V150
Directive approuvée le 6 décembre 2026. Socle V99 alpha : 11 univers, 39 missions fixes, trois suites GitHub réussies. Les neuf attractions nouvelles restent des prototypes ; parité artistique avec Delta non démontrée.

## Jalons
- V100 : audit de l'intégration et corrections.
- V101–110 : socle graphique commun 2,5D/3D, textures HD, éclairages, particules, caméras, animations, physique pédagogique, son, interface, optimisation tactile. Construire une tranche verticale jouable et inspecter les rendus avant de généraliser ; conserver les figures mathématiques exactes.
- V111–121 : Bâtisseurs, Léonard, Cuisine, Robots, Abyssia, Enigmes, Andromède, City, Hasards, Miroirs, Architectura, dans cet ordre. Chaque refonte doit produire une vraie mécanique et une conséquence visible de la réussite.
- V122–125 : personnages secondaires, histoires, réussites et comparaison avec Delta.
- V126–135 : difficulté adaptative, erreurs, variantes, prérequis, aides, révisions espacées, accessibilité, couverture CP–3e, transfert et audit pédagogique.
- V136–150 : cinématiques, environnements, éclairages, interactions décoratives, éditeur enseignant, carte, transitions, optimisation, essais tactiles, régressions et candidate finale.

## Critères
Grille proposée : décors 25, gameplay 20, animations 15, rigueur 15, immersion 10, tactile 10, performances 5. Cible 95/100, non mesurée actuellement. Évaluer sur rendus réels et essais, consigner preuves et limites ; ne pas assimiler réussite CI et qualité artistique. Rigueur mathématique, confidentialité et préservation des originaux impératives.

## Conditions permanentes
Aucun objet d'avatar, économie, note, validation certifiante déclenchée par le jeu, classement ni pénalité temporelle. Préserver Delta, Pyramides, parcours V79, double vérification V78 et mode libre. Géométrie manipulable et exacte, rédaction avec hypothèses et lettres avant substitution. Pas de publication Cloudflare, migration D1 réelle ni vidéo. Indépendance d'Astréon. Vérifier la tête de branche avant chaque commit. Tests et captures ordinateur/tablette/mobile à chaque étape pertinente. Ne pas déclarer une version finale sans preuves.

## V100 alpha
Premier audit : les associations de notions sont plus larges que les activités disponibles ; interface générique et moteur SVG limité. Corrections : accès inconnu protégé contre les clés héritées, curseurs de coefficient/exposant, mise à l'échelle uniforme du triangle d'enquête et raccourcis mobiles entre scène et commandes. Les activités manquantes et l'audit visuel approfondi restent à traiter. Aucun essai physique sur tablette confirmé.

## V101 alpha — noyau de projection 3D
Premier module réutilisable : coordonnées 3D en unités mathématiques, caméra orthographique orientable, sélection des faces visibles, profondeur, éclairage directionnel et cadrage indépendant de la taille du solide. Architectura est le premier atelier intégré : rotation par pas de 15°, élévation de 15° à 75°, construction par couches conservée. Le volume ne dépend jamais de la caméra. Le moteur produit du SVG à partir d'un modèle 3D, ce n'est pas encore WebGL ni un moteur de maillages généraux ; seuls les pavés droits à faces unitaires extérieures sont intégrés. Pas de physique, de textures HD, ni de patrons à ce stade. Tests unitaires multi-vues et contrôle navigateur ; rendu et ergonomie physique à examiner. Aucun changement de production ou d'économie avatar.

## V102–V104 alpha — première tranche matériaux, lumière et atmosphère
Bibliothèque vectorielle de quatre matériaux (pierre, jade, cuivre, épuré) appliqués dans les coordonnées locales de chaque face ; détails déterministes et biseaux dessinés sans modifier les dimensions. Trois éclairages directionnels sélectionnables, ombre au sol simplifiée, particules périphériques désactivables et préférence mouvement réduit respectée. Intégration dans Architectura avec commandes et invariance du volume. Les matières sont procédurales et indépendantes de la résolution, pas des textures bitmap HD ni des matériaux PBR. Les ombres sont décoratives et approximatives, pas des ombres portées physiques ; eau/fumée/végétation avancées et intégration dans les dix autres univers restent à faire. Les 39 missions fixes sont préservées. Cette tranche ne vaut pas validation intégrale des jalons V102–104. Aucun déploiement.

## V105 alpha — caméra manipulable
Interpolation angulaire sur le chemin le plus court, annulation des animations concurrentes, mouvement réduit, déplacement direct de la caméra par glissement tactile/souris sur le solide et contrôles clavier conservés. Le modèle canonique reste indépendant de l'image intermédiaire ; l'animation est interrompue au changement de mission ou à la validation. Le geste reste à éprouver sur tablettes physiques. La caméra n'est intégrée qu'à Architectura à ce stade. Pas de publication.

## V106–V108 alpha — couches animées, séparation pédagogique et son
Animation de pose verticale de la couche supérieure avec accélération simplifiée et annulation au changement de contrôle ; vue éclatée en couches parallèles, volume invariant. La projection recadre le modèle pendant l'animation, ce qui peut produire une légère variation d'échelle ; pas de dynamique de corps rigides, de collision générale ni de simulation de résistance. Neuf nouvelles ambiances procédurales originales et signaux facultatifs via le moteur audio V85 ; silence initial et arrêt en arrière-plan. Les neuf univers restent des prototypes, aucune nouvelle mission ni récompense. Les qualités sonores et la fluidité sur appareil physique ne sont pas encore évaluées. V106–108 sont des premières intégrations, pas des jalons entièrement clôturés. Pas de publication.

## V109–V110 alpha — interface et budget de rendu
Progression de mission lisible dans tous les neuf ateliers, commandes décoratives d’Architectura regroupées dans un panneau repliable, observation du solide encore possible après réussite sans modifier le nombre de couches. Cache LRU borné de 512 matières de faces ; pendant rotation et pose, suppression des seules microtextures puis restauration à l’arrêt. Les polygones, couleurs et contours demeurent identiques. Mesure de taille SVG et tests de cache ; aucune mesure FPS sur tablette physique. La V110 est une première tranche intégrée du socle, pas une validation professionnelle : plusieurs technologies restent partielles (physique, textures HD, lumière et environnement, animation de personnages) et leur généralisation à tous les jeux est à poursuivre. Aucun déploiement.

## V111–112 alpha — transfert interactif Bâtisseurs et Léonard
Après justification, les Bâtisseurs peuvent assembler trois travées de mêmes dimensions en choisissant la longueur des diagonales ; la traversée illustrative est verrouillée tant que les trois renforts ne sont pas posés. Le dessin ne constitue pas un calcul de résistance. Léonard permet de toucher les centres puis les intersections exactes (sélection par proximité, sans arrondi des coordonnées), avec boutons conservés, et d'explorer l'égalité des distances en faisant varier M entre les deux points de la médiatrice construite. Les 12 missions fixes et leurs variantes restent inchangées. Ce sont deux extensions de gameplay, pas la refonte artistique complète, ni un logiciel de géométrie libre. Aucun déploiement.

## V113–114 alpha — recettes et boucles
Deux commandes de cuisine supplémentaires avec trois balances par recette ; les quantités sont vérifiées par égalité exacte des produits en croix. Deux missions de programmation avec bloc ordonné et compteur de répétitions, trace de chaque exécution et valeurs aux limites des tours. Les six missions initiales sont préservées, portant le total fixe à 43. Pas de simulation culinaire physique, de clients animés ni d'éditeur Scratch général ; extensions pédagogiques d'abord, finition artistique à poursuivre. Aucun déploiement.

## V115–116 alpha — balises et dossiers de preuve
Abyssia : deux parcours supplémentaires, trois relevés à effectuer dans l'ordre exact ; le déplacement seul ne valide pas les balises. Dossiers d'enquête : deux nouveaux triangles avec identification du plus grand côté, expressions en lettres avant les deux calculs et choix de réciproque/contraposée. Total fixe 47 missions. Le pilotage reste vertical, l'enquête guidée et sans personnages ; pas encore une exploration libre ni une histoire policière complète. Pas de publication.
