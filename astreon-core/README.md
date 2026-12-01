# Astréon Core — pilote RPM

Source canonique : dépôt privé julienlegrand19-lab/astreon-engine, branche core-rpm-v0.1, commit e82b3b221a0f8db86db8e01503ee5e2b27ce24a0.

Les fichiers core.mjs (blob 1eaed951f265289021cea7c2d2226d0c6c613e19), rig.schema.json et turnaround_v154.json sont des copies exactes. Ne pas les modifier localement : proposer les corrections au noyau cinéma/RPM, vérifier la parité, puis importer une version figée. La branche de production reste inchangée.

## Essai
Servir cette branche avec un serveur HTTP local (par exemple python -m http.server 8000 depuis sa racine), puis ouvrir /astreon-core/index.html. Le laboratoire ne charge aucune ressource externe et ne touche ni aux notes ni aux sauvegardes. Contrôles clavier et tactiles, pause, vitesse, regard et squelette. Le personnage est une illustration vectorielle de test, pas un sprite HD du film.

## Vérification
node astreon-core/test-gait.mjs : 2001 poses, 4002 jambes, 2464 comparaisons d'appui, tolérance 1e-6 pixel. Contrôles numériques exécutés en JavaScript dans le chantier du 1er décembre 2026 ; commandes de l'interface également exercées avec DOM/Canvas simulés. Pas de validation visuelle dans un navigateur réel à ce stade. Le test de parité Python/JS d'origine n'a pas été réexécuté ici.

## Ressources
Le catalogue V15.4 décrit neuf orientations candidates, sans images ni calibration approuvée. Les 45 ressources expérimentales annoncées ne sont pas incluses. Aucun fichier de film, identifiant élève ni secret ne doit être copié sur le site. Importer uniquement les ressources autorisées, après vérification de leur empreinte et de leur calibration. Ce laboratoire est un pilote site, pas une livraison Core v0.2.
