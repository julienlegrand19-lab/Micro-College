# Crotone RPM — premier prototype de rue, 1er décembre 2026

Ouvrir cette branche avec un serveur HTTP local (par exemple `python -m http.server 8000` à sa racine), puis `http://localhost:8000/astreon-core/crotone.html`. Commandes tactiles, souris ou flèches du clavier. Approcher un habitant et choisir Parler. La quatrième rencontre propose une question d'entraînement de Pythagore. Le prototype est indépendant du DNB noté.

## Mutualisation
Les fichiers gait_v160.mjs et gait_v160.json sont des copies exactes du dépôt astreon-engine, branche core-rpm-v0.1 : blobs 6e589c31431acbbf4eb388dff70b672effe422aa et b96f707f5d9be5af9b94f33067ccc5c6e7b8e43d. Le core.mjs d'origine est inchangé. Le profil de marche est réduit de moitié pour ce pantin vectoriel, avec calibrage propre des membres. Le solveur calcule les genoux et les chevilles et le rendu utilise le mouvement talon-pointe. Le retour au repos est interpolé. Aucun fichier HD n'a été récupéré : décor et personnages provisoires, pas les illustrations du film.

## Contrôles
`node astreon-core/test-crotone.mjs` reproduit le test numérique exécuté en JavaScript : 20 000 poses, 40 000 positions de jambes, 3 038 comparaisons d'appui à pied plat pendant la marche rectiligne, erreur inférieure à 1e-6 pixel. Une simulation DOM/Canvas de 242 images a parcouru les quatre rencontres et vérifié le rejet de 4 puis l'acceptation de 5,0. Ce n'est pas une validation visuelle en navigateur réel. Les changements de direction et le retour au repos ne sont pas couverts par la garantie de non-glissement ; les figurants suivent des patrouilles simples, sans collision ni conversation entre eux. Pas encore de sons ni de sprites HD, pas de sauvegarde ou de note. Production inchangée.

## Suite
Récupérer les ressources originales de Crotone avec leurs droits et leurs empreintes ; intégrer les profils calibrés de Daphné, Nikos et Léon ; partager les futurs comportements et les sons du moteur film sans copier les données confidentielles. Tester sur mobile et PC.

## V0.3 — 1er décembre 2026

Trois scènes interactives facultatives : marché, élèves, leçon de Pythagore. Caméra recentrée sur le locuteur, gestes V16.1 existants, texte, avance manuelle et saut. Le mode mouvements réduits attend l'avance manuelle. Le triangle ABC rectangle en A a des côtés 3 et 4, hypoténuse 5. Les dialogues sont originaux pour le jeu, non des extraits audio du film.

Sons désactivés au départ et activables par l'utilisateur. Catégories, fréquences et gains repris de audio/generate_sfx.py (blob 9f2bfa94eb29e76f60de13e702b1bfb081bbb3d8) et audio/sound_catalog.json (blob 5559f78678fef73975497012dde721598854569d). Web Audio produit une approximation procédurale distincte du WAV cinéma. Pas d'enregistrement tiers ni d'ambiance de marché importée. Aucun test auditif réel. Le noyau commun et le moteur film sont inchangés.

Test `node astreon-core/test-scenes-audio.mjs` : 1 020 contrôles des événements et gains, 2 292 échantillons de chronologie, vérification géométrique. Exécution de la logique JavaScript dans le chantier : six rencontres, trois scènes, 45 événements de pas et deux retours de réponse sur 237 images simulées. Démarrage autonome testé en DOM/Canvas simulés. Les images HD restent non importées ; navigateur réel et écoute à valider. Aucun déploiement.

## V0.4 — décor à trois plans

Nouveau module `crotone-scenery.mjs`, paysage vectoriel original du prototype : ciel, relief et mer en parallaxe, ville de pierre, toitures, végétation, pavement et temple. Trois surfaces Canvas précalculées, puis composition et poussières discrètes. Il ne s'agit pas d'images HD récupérées du film. Le plan du jeu, le modèle mathématique, la marche, les sons et les rencontres sont inchangés. Le décor original peut être importé avec le chargeur SHA-256 existant, puis activé en aperçu avec un curseur de hauteur du sol ; le rapport largeur/hauteur est conservé. Si la géométrie de l'image ne couvre pas toute la fenêtre, le paysage provisoire reste derrière. Les étals procéduraux sont masqués dans cet aperçu pour éviter les doublons. Cette calibration manuelle ne constitue pas une validation des perspectives, masques et profondeurs du film.

Contrôles exécutés en JavaScript : 80 calibrations géométriques, 48 compositions Canvas simulées et deux parcours complets de six rencontres et trois scènes (animation normale et mouvement réduit), réponse incorrecte refusée et réponse correcte acceptée dans les deux. Démarrage du HTML autonome simulé. Le script `node astreon-core/test-scenery.mjs` conserve les contrôles du module. Les images du film sont toujours indisponibles dans l'environnement de travail. Aucun contrôle visuel par navigateur réel, aucune mesure de FPS, aucun déploiement.

## V0.5 — voix locales et visèmes

Adaptation navigateur inspirée de `engine/smooth_lips.py` et `facial/speech_v83.py` : fermeture labiale, pauses, ouverture bornée et courbes continues. Le moteur Python réalise une estimation à partir de l'audio ; ce portage RPM estime seulement les visèmes à partir de l'orthographe, du temps et des événements navigateur. Il ne reproduit pas l'alignement phonétique du film. Le module `rpm-voice.mjs` refuse les voix distantes et les langues autres que fr-FR. Les voix système disponibles, leur qualité, leur accent et leur nombre dépendent de l'appareil. Les commandes de lecture et les sous-titres restent disponibles sans voix. Les auditeurs gardent la bouche fermée, les clignements sont individualisés et la bouche suit le mouvement local de la tête, sans dents ajoutées. Les images HD candidates restent fixes. Les scènes attendent la fin de la voix, avec annulation lors des transitions et délais de secours. Aucun enregistrement original du film n'a été récupéré.

Tests exécutés en JavaScript : 12 981 échantillons de visèmes, 294 fermetures, cycle de vie simulé (dont callbacks périmés et deux délais de secours), deux parcours complets en modes normal et réduit (six rencontres et trois scènes chacun), démarrage autonome sans voix simulé. Reproduction des tests unitaires avec `node astreon-core/test-voice.mjs`. Pas d'écoute réelle ni de validation visuelle dans un navigateur. Aucun déploiement.

## V0.6 — quêtes et inventaire

Deux objets à récupérer pendant la préparation, trois missions (dont le boulanger facultatif), une épreuve finale et un sceau à ramasser. Les quatre réponses attendues sont 10, 169, 6 et 5. Sauvegarde locale séparée sous astreon-rpm-crotone-practice-v1, sans données personnelles ni lien avec les notes du DNB. Réinitialisation avec confirmation. La restauration normalise les récompenses dans l'ordre des dépendances : l'ordre du sac peut changer. Pas d'anti-triche serveur ni de sauvegarde synchronisée.

76 assertions exécutées dans le chantier : contrôles unitaires, deux parcours DOM/Canvas simulés (avec et sans quête facultative), six rencontres et trois cinématiques par parcours, refus des mauvaises réponses, récupération des récompenses, restauration et réinitialisation. Démarrage autonome testé avec stockage refusé. Script reproductible pour le modèle : node astreon-core/test-quests.mjs. Aucun contrôle en navigateur réel, illustrations HD toujours non récupérées, pas de déploiement.

## V0.7 — Gardien des trois propriétés

Combat au tour par tour, sans chronomètre : choisir la propriété puis calculer. Trois épreuves (15, 289, 130), trois points d’énergie, reprise après échec sans perte de quête. Amulette unique et migration de la sauvegarde V0.6. Gardien vectoriel original et effets Canvas, option mouvements réduits. 1 029 assertions exécutées dans le chantier, dont 968 échantillons de poses, deux parcours DOM/Canvas simulés (neuf et reprise V0.6), perte, reprise, victoire et persistance. Test reproductible du modèle : node astreon-core/test-duel.mjs. HTML autonome V0.7 relu sur GitHub après écriture. Aucun essai visuel réel ni déploiement, ressources HD toujours indisponibles, pas d’anti-triche serveur.

## V1.0 pilote — raccordement au DNB

Le prototype V0.7 est accessible depuis le territoire Pythagore, le dialogue du maître, le bilan du devoir local remis et la capsule de Pythagore. Navigation dans un nouvel onglet pour préserver la partie DNB, retour existant vers le DNB. Le module dnb/crotone-entry.js lit uniquement les deux sauvegardes locales, sans écriture ni transmission. Il masque les nouveaux liens en mode classe, pendant un devoir non remis et si le stockage est illisible. Le contrôle est répété au clic. C'est une précaution d'interface, pas une protection anti-triche : une URL directe reste accessible. Les points et les sceaux du DNB, les devoirs et l'API scolaire ne sont pas modifiés.

Vérifications effectuées sur les sources relues : 130 assertions (dont 48 combinaisons de garde et 24 contextes d'intégration DOM simulée pour le menu, le mentor et le bilan) ; 100 exécutions du selfTest d'origine du DNB (2 400 questions générées) ; syntaxe des scripts ; retrait des ajouts restaurant à l'octet près les deux pages d'origine du commit 5bf63ebd25a1e0b775ca494510e3730cc9ccd3ff. Test reproductible de navigation : node astreon-core/test-dnb-entry.cjs. Les scénarios de classe en ligne et le navigateur réel ne sont pas testés. Aucun déploiement public, aucune archive cumulative produite dans ce cycle, aucune illustration HD du film récupérée. Le numéro V1.0 désigne le raccordement pilote, pas une version artistique finale.

## V1.1 pilote — identité graphique et références originales

Costumes, ornements et coiffures vectoriels individualisés. Huit références de plus tirées des manifestes du film, dont trois profils V15.1 avec dimensions et articulations exactes ; ancrage d'aperçu estimé à partir du milieu des chevilles et du bas du recadrage. Import local SHA-256, portraits statiques lors des conversations, trois orientations candidates sélectionnables à droite. Pas d'animation HD validée, pas de miroir gauche inventé. Les octets PNG n'ont pas été récupérés ; l'import a été testé avec empreintes et décodage simulés, pas avec les vrais fichiers. 108 assertions exécutées dont reconnaissance des 18 références, ancrages, sélection et parcours simulé de 255 images avec sauvegarde antérieure, dialogue et victoire. Pas de test visuel réel, ni déploiement. HTML autonome enregistré et relu au commit d51e94a494fe07972412fe1ee59810e6ddefcf51.
