# Crotone RPM — premier prototype de rue, 1er décembre 2026

Ouvrir cette branche avec un serveur HTTP local (par exemple `python -m http.server 8000` à sa racine), puis `http://localhost:8000/astreon-core/crotone.html`. Commandes tactiles, souris ou flèches du clavier. Approcher un habitant et choisir Parler. La quatrième rencontre propose une question d'entraînement de Pythagore. Le prototype est indépendant du DNB noté.

## Mutualisation
Les fichiers gait_v160.mjs et gait_v160.json sont des copies exactes du dépôt astreon-engine, branche core-rpm-v0.1 : blobs 6e589c31431acbbf4eb388dff70b672effe422aa et b96f707f5d9be5af9b94f33067ccc5c6e7b8e43d. Le core.mjs d'origine est inchangé. Le profil de marche est réduit de moitié pour ce pantin vectoriel, avec calibrage propre des membres. Le solveur calcule les genoux et les chevilles et le rendu utilise le mouvement talon-pointe. Le retour au repos est interpolé. Aucun fichier HD n'a été récupéré : décor et personnages provisoires, pas les illustrations du film.

## Contrôles
`node astreon-core/test-crotone.mjs` reproduit le test numérique exécuté en JavaScript : 20 000 poses, 40 000 positions de jambes, 3 038 comparaisons d'appui à pied plat pendant la marche rectiligne, erreur inférieure à 1e-6 pixel. Une simulation DOM/Canvas de 242 images a parcouru les quatre rencontres et vérifié le rejet de 4 puis l'acceptation de 5,0. Ce n'est pas une validation visuelle en navigateur réel. Les changements de direction et le retour au repos ne sont pas couverts par la garantie de non-glissement ; les figurants suivent des patrouilles simples, sans collision ni conversation entre eux. Pas encore de sons ni de sprites HD, pas de sauvegarde ou de note. Production inchangée.

## Suite
Récupérer les ressources originales de Crotone avec leurs droits et leurs empreintes ; intégrer les profils calibrés de Daphné, Nikos et Léon ; partager les futurs comportements et les sons du moteur film sans copier les données confidentielles. Tester sur mobile et PC.
