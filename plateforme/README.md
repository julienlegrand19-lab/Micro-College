# La Fabrique des Jeux Maths — intégration collège V30

La branche rpm-college-production sépare le code source du RPG (dnb/) du portail, du serveur Cloudflare et de l’adaptateur de sauvegarde (plateforme/socle/). Les jeux historiques restent dans le dépôt, mais ne figurent pas dans l’artefact de publication.

## Import initial
Déposer les huit fichiers du pack Socle V30 dans plateforme/socle/. Aucun secret ni fichier de données d’élèves ne doit être ajouté au dépôt. Le script build.py assemble le RPG avec le socle, injecte la connexion sécurisée, conserve les clés de sauvegarde et neutralise le tutorat externe. Le manifeste autorise uniquement DNB. Les fichiers sources du jeu doivent rester dans dnb/ pour conserver les chemins historiques.

## Développement
Les évolutions graphiques sont réalisées sur leur branche de développement, puis fusionnées et vérifiées sur rpm-college-production. Les changements de clés de sauvegarde, de pages, de référentiel pédagogique et de ressources doivent être revus explicitement avant publication. Le tableau professeur indique des observations formatives déclarées par le client, pas des notes certifiées.

## Construire
Python 3 et Node 22 : python3 plateforme/build.py. Le dossier dist-college/ contient uniquement le portail et le DNB autorisé. Le workflow GitHub Actions construit un artefact sur chaque push de la branche. Sans socle importé, le build échoue volontairement.

## Publier
La publication est désactivée par défaut. Conserver le projet Cloudflare Pages fabrique-jeux-maths, la liaison DB vers college, et les secrets COLLEGE_ADMIN_PASSWORD et COLLEGE_PEPPER dans Cloudflare. Ne pas les déplacer sur GitHub.

Après validation réelle du site, créer un jeton API Cloudflare limité au compte concerné avec permission Account / Cloudflare Pages / Edit. Configurer les secrets CLOUDFLARE_API_TOKEN et CLOUDFLARE_ACCOUNT_ID dans l'environnement GitHub college-production, ainsi que l'approbation de publication si disponible. Vérifier la vraie branche de production du projet Pages (elle peut différer de la branche GitHub), puis configurer la variable COLLEGE_PAGES_PRODUCTION_BRANCH. COLLEGE_DEPLOY_ENABLED ne doit passer à true qu'après validation de la procédure et des tests avec des comptes fictifs. L'action de déploiement utilise Wrangler et ne modifie pas le schéma D1.

Documentation officielle : https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/

## Jeux futurs
Ajouter une entrée de catalogue, un identifiant jeu/mission stable et des contrôles d'accès, une validation pédagogique et des tests spécifiques avant de rendre un nouveau jeu accessible. Ne jamais effacer les anciens résultats ni réutiliser les identifiants de mission d'un autre jeu.
