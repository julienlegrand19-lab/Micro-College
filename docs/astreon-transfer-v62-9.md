# V62.9 — budget animation
Suppression des calculs de bras de présentation lorsque HeroMotion fournit déjà les bras complets. Cache exact, par acteur, pour les poses de présentation identiques ; aucun arrondi supplémentaire. Cache des couleurs d'ombrage exactes, borné à 2048 entrées. Le saut de Logikron conserve son repli sans rig. Mesures : tests/animation-budget.mjs, scénario synthétique (600 images, 1 héros et 4 PNJ éloignés immobiles), traces Canvas identiques pour les huit avatars et cache borné. Ne pas extrapoler les économies de résolutions IK à un gain FPS réel : aucun test matériel de tablette n'est réalisé.

## Points d'intégration remplaçables
| Module RPM | Source ou rôle |
|---|---|
| acting-bridge.mjs | anticipation du regard, Astréon 3D Acting |
| hand-bridge.mjs | doigts, fingers.py |
| body-bridge.mjs | coordination des appuis, body_dynamics.py |
| object-bridge.mjs | prise visuelle, reach.py |
| face-bridge.mjs | coarticulation, mouth_v94.py |
| secondary-motion.mjs | réponse amortie locale et raccords wardrobe.py dans le rendu |
| turn-motion.mjs | ancre stable, turnaround_v154.py |
| shared/narrative-shots.mjs | plans courts, astreon117/camera.py |

Les sources et limites précises sont documentées dans les notes V62.1 à V62.8. Les adaptateurs demeurent indépendants des versions Python du film. Le dépôt vidéo et les règles de notation sont inchangés.
