import {topicMap,correct} from './catalogue.mjs';
// New, distinct application questions. Finite, curated formative bank.
export const transferBank={
  "addition": [
    [
      "Un sac contient 16 billes. On en ajoute 7. Combien de billes ?",
      23
    ],
    [
      "Sur 25 billes, on en retire 8. Combien restent-elles ?",
      17
    ]
  ],
  "multiplication": [
    [
      "8 boîtes de 7 crayons : combien de crayons ?",
      56
    ],
    [
      "6 rangées de 9 places : combien de places ?",
      54
    ]
  ],
  "division": [
    [
      "36 images à partager équitablement entre 4 élèves : combien chacun ?",
      9
    ],
    [
      "45 objets rangés par paquets de 5 : combien de paquets ?",
      9
    ]
  ],
  "decimaux": [
    [
      "Un ruban de 2,35 m est prolongé de 1,4 m. Longueur totale en m ?",
      3.75
    ],
    [
      "Prix de 4,75 €, paiement de 5 €. Monnaie rendue en euros ?",
      0.25
    ]
  ],
  "fractions": [
    [
      "Trois quarts d'une collection de 32 objets : combien ?",
      24
    ],
    [
      "Un cinquième d'une longueur de 45 m : combien de m ?",
      9
    ]
  ],
  "angle-droit": [
    [
      "Un angle mesure 89°. Est-il droit ? (oui/non)",
      "non"
    ],
    [
      "Quatre angles droits forment combien de degrés ?",
      360
    ]
  ],
  "aires": [
    [
      "Sol rectangulaire de 7 m sur 6 m : aire en m² ?",
      42
    ],
    [
      "Panneau triangulaire de base 14 cm et hauteur 4 cm : aire en cm² ?",
      28
    ]
  ],
  "carres": [
    [
      "Aire d'un carré de côté 11 cm : valeur de 11² ?",
      121
    ],
    [
      "Un carré a une aire de 196 cm². Côté en cm ?",
      14
    ]
  ],
  "relatifs": [
    [
      "Il fait −6 °C, la température baisse de 9 °C. Nouvelle température ?",
      -15
    ],
    [
      "Calcule (−8) × (−3).",
      24
    ]
  ],
  "priorites": [
    [
      "Calcule 18 − 4 × 5.",
      -2
    ],
    [
      "Calcule 3 × (11 − 7) + 2.",
      14
    ]
  ],
  "proportions": [
    [
      "Quatre cahiers coûtent 10 €. Prix de six cahiers au même tarif (euros) ?",
      15
    ],
    [
      "Avec 3 L de peinture on couvre 21 m². Aire couverte avec 5 L (m²) ?",
      35
    ]
  ],
  "pythagore": [
    [
      "ABC rectangle en A, AB=9 cm, AC=12 cm. BC en cm ?",
      15
    ],
    [
      "DEF rectangle en D, EF=25 cm, DE=7 cm. DF en cm ?",
      24
    ]
  ],
  "thales": [
    [
      "Dans ABC, M ∈ [AB], N ∈ [AC], (MN)//(BC). AM=3, AB=12, AC=28. AN ?",
      7
    ],
    [
      "Dans ABC, M ∈ [AB], N ∈ [AC], (MN)//(BC). AM=4, AB=10, BC=15. MN ?",
      6
    ]
  ],
  "volumes": [
    [
      "Pyramide : aire de base 36 cm², hauteur 9 cm. Volume en cm³ ?",
      108
    ],
    [
      "Pyramide : base rectangulaire 5 m × 6 m, hauteur 12 m. Volume en m³ ?",
      120
    ]
  ],
  "litteral": [
    [
      "Calcule 5x + 2 pour x = −3.",
      -13
    ],
    [
      "Résous 6x − 5 = 31.",
      6
    ]
  ],
  "trigo": [
    [
      "Dans un triangle rectangle, côté opposé à l'angle aigu 8, hypoténuse 17. Sinus (fraction irréductible) ?",
      "8/17"
    ],
    [
      "Côté adjacent à l'angle aigu 12, hypoténuse 13. Cosinus (fraction irréductible) ?",
      "12/13"
    ]
  ],
  "entiers": [
    [
      "Valeur du chiffre 7 dans 7 205 ?",
      7000
    ],
    [
      "Plus grand nombre : 1 097 ou 1 709 ?",
      1709
    ]
  ],
  "complements": [
    [
      "Complément de 3 à 10 ?",
      7
    ],
    [
      "Complément de 67 à 100 ?",
      33
    ]
  ],
  "calcul-pose": [
    [
      "Calcule 267 + 458.",
      725
    ],
    [
      "Calcule 403 − 167.",
      236
    ]
  ],
  "produit-pose": [
    [
      "Calcule 37 × 6.",
      222
    ],
    [
      "Calcule 42 × 15.",
      630
    ]
  ],
  "division-euclidienne": [
    [
      "Quotient entier de 67 ÷ 9 ?",
      7
    ],
    [
      "Reste de la division euclidienne de 71 par 8 ?",
      7
    ]
  ],
  "decimal-position": [
    [
      "Chiffre des centièmes de 12,483 ?",
      8
    ],
    [
      "Nombre de millièmes dans 0,024 ?",
      24
    ]
  ],
  "decimal-comparer": [
    [
      "Plus grand des deux nombres : 7,05 ou 7,5 ?",
      7.5
    ],
    [
      "Plus petit des deux nombres : 0,409 ou 0,49 ?",
      0.409
    ]
  ],
  "decimal-produit": [
    [
      "Calcule 3,2 × 1,5.",
      4.8
    ],
    [
      "Calcule 0,8 × 0,6.",
      0.48
    ]
  ],
  "fraction-equivalente": [
    [
      "Numérateur manquant dans ?/24 = 5/8.",
      15
    ],
    [
      "Réduis 42/56 en fraction irréductible.",
      "3/4"
    ]
  ],
  "fraction-add": [
    [
      "Calcule 3/8 + 1/4 (fraction irréductible).",
      "5/8"
    ],
    [
      "Calcule 7/10 − 1/5 (fraction irréductible).",
      "1/2"
    ]
  ],
  "fraction-mult": [
    [
      "Calcule 7/9 × 3/14 (fraction irréductible).",
      "1/6"
    ],
    [
      "Calcule 2/5 × 15/8 (fraction irréductible).",
      "3/4"
    ]
  ],
  "fraction-div": [
    [
      "Calcule 4/7 ÷ 2/3 (fraction irréductible).",
      "6/7"
    ],
    [
      "Calcule 3/8 ÷ 9/10 (fraction irréductible).",
      "5/12"
    ]
  ],
  "droite-graduee": [
    [
      "On part de 0 et avance de 7 graduations de 0,25 vers la droite. Abscisse ?",
      1.75
    ],
    [
      "On part de 2 et recule de 6 unités vers la gauche. Abscisse ?",
      -4
    ]
  ],
  "relatifs-add": [
    [
      "Calcule −14 + 9.",
      -5
    ],
    [
      "Calcule 6 − (−8).",
      14
    ]
  ],
  "relatifs-mult": [
    [
      "Calcule (−9) × (−6).",
      54
    ],
    [
      "Calcule 72 ÷ (−8).",
      -9
    ]
  ],
  "puissances": [
    [
      "Calcule 4³.",
      64
    ],
    [
      "Calcule 10⁶.",
      1000000
    ]
  ],
  "conversion-longueur": [
    [
      "Convertis 0,84 km en m.",
      840
    ],
    [
      "Convertis 365 cm en m.",
      3.65
    ]
  ],
  "perimetre": [
    [
      "Jardin rectangulaire de 12 m sur 7 m : périmètre en m ?",
      38
    ],
    [
      "Triangle de côtés 9, 10 et 12 cm : périmètre en cm ?",
      31
    ]
  ],
  "aire-rectangle": [
    [
      "Rectangle de 13 cm sur 4 cm : aire en cm² ?",
      52
    ],
    [
      "Carré de côté 11 m : aire en m² ?",
      121
    ]
  ],
  "aire-triangle": [
    [
      "Triangle : base 13 cm, hauteur 6 cm. Aire en cm² ?",
      39
    ],
    [
      "Triangle : base 10 m, hauteur 4,5 m. Aire en m² ?",
      22.5
    ]
  ],
  "conversion-aire": [
    [
      "Convertis 0,25 m² en cm².",
      2500
    ],
    [
      "Convertis 1 800 cm² en dm².",
      18
    ]
  ],
  "triangles": [
    [
      "Triangle équilatéral de côté 7 cm : périmètre en cm ?",
      21
    ],
    [
      "Triangle rectangle dont un angle aigu vaut 42° : autre angle aigu (degrés) ?",
      48
    ]
  ],
  "paralleles": [
    [
      "Deux droites distinctes du plan sont perpendiculaires à une même droite. Sont-elles parallèles ? (oui/non)",
      "oui"
    ],
    [
      "Deux droites parallèles distinctes du plan : nombre de points d'intersection ?",
      0
    ]
  ],
  "produit-en-croix": [
    [
      "x/28 = 3/7. Valeur de x ?",
      12
    ],
    [
      "5/9 = x/36. Valeur de x ?",
      20
    ]
  ],
  "pourcentages": [
    [
      "15 % de 200 ?",
      30
    ],
    [
      "Prix 80 € augmenté de 25 % : nouveau prix en euros ?",
      100
    ]
  ],
  "hypotenuse": [
    [
      "Hypoténuse du triangle GHI rectangle en H (nom du segment)",
      "GI"
    ],
    [
      "Hypoténuse du triangle KLM rectangle en K (nom du segment)",
      "LM"
    ]
  ],
  "pythagore-reciproque": [
    [
      "Côtés 9, 12, 15 : carré du plus grand côté ?",
      225
    ],
    [
      "9² + 12² = 15². Le triangle de ces longueurs est-il rectangle ? (oui/non)",
      "oui"
    ]
  ],
  "pythagore-contraposee": [
    [
      "Triangle de côtés 8, 10, 13 : somme des carrés des petits côtés ?",
      164
    ],
    [
      "13² ≠ 8² + 10². Quelle propriété prouve que le triangle n'est pas rectangle ? (réciproque/contraposée)",
      "contraposée"
    ]
  ],
  "thales-correspondance": [
    [
      "Dans DEF, G ∈ [DE], H ∈ [DF], (GH)//(EF). Côté de DEF correspondant à DG ?",
      "DE"
    ],
    [
      "Dans DEF, G ∈ [DE], H ∈ [DF], (GH)//(EF). Côté de DGH correspondant à EF ?",
      "GH"
    ]
  ],
  "thales-papillon": [
    [
      "M,A,B et N,A,C alignés dans cet ordre sur deux droites distinctes, (MN)//(BC). AM=5, AB=15, AC=21. AN ?",
      7
    ],
    [
      "Même configuration papillon : AM=8, AB=12, BC=18, (MN)//(BC). MN ?",
      12
    ]
  ],
  "thales-reciproque": [
    [
      "Dans ABC, M ∈ [AB], N ∈ [AC]. AM=3, AB=12, AN=5, AC=20. AM × AC ?",
      60
    ],
    [
      "Dans ABC, M ∈ [AB], N ∈ [AC]. AM/AB=AN/AC=1/4. (MN) et (BC) sont-elles parallèles ? (oui/non)",
      "oui"
    ]
  ],
  "thales-contraposee": [
    [
      "Dans ABC, M ∈ [AB], N ∈ [AC]. AM=3, AB=10, AN=7, AC=20. AN × AB ?",
      70
    ],
    [
      "Dans ABC, M ∈ [AB], N ∈ [AC]. AM/AB=3/10 et AN/AC=7/20. Les droites (MN) et (BC) sont-elles parallèles ? (oui/non)",
      "non"
    ]
  ],
  "pyramide-vocabulaire": [
    [
      "Pyramide à base hexagonale : nombre total de sommets ?",
      7
    ],
    [
      "Pyramide à base pentagonale : nombre d'arêtes ?",
      10
    ]
  ],
  "pyramide-patron": [
    [
      "Pyramide à base heptagonale : nombre de triangles latéraux dans le patron ?",
      7
    ],
    [
      "Pyramide à base octogonale : nombre total de faces du patron ?",
      9
    ]
  ],
  "volume-prisme": [
    [
      "Pavé de 8 cm × 3 cm × 5 cm : volume en cm³ ?",
      120
    ],
    [
      "Prisme droit : aire de base 24 cm², hauteur 7 cm. Volume en cm³ ?",
      168
    ]
  ],
  "conversion-volume": [
    [
      "Convertis 2,6 L en cm³.",
      2600
    ],
    [
      "Convertis 0,42 m³ en litres.",
      420
    ]
  ],
  "pyramide-hauteur": [
    [
      "Pyramide de volume 84 cm³ et aire de base 21 cm². Hauteur en cm ?",
      12
    ],
    [
      "Pyramide de volume 150 m³ et aire de base 75 m². Hauteur en m ?",
      6
    ]
  ],
  "expression": [
    [
      "Calcule 7x − 4 pour x = −2.",
      -18
    ],
    [
      "Calcule 2x + 9 pour x = 8.",
      25
    ]
  ],
  "distributivite": [
    [
      "Coefficient de x dans 6(x − 4) après développement ?",
      6
    ],
    [
      "Terme constant de −4(x + 3) après développement ?",
      -12
    ]
  ],
  "equation": [
    [
      "Résous 8x − 6 = 34.",
      5
    ],
    [
      "Résous 3x + 11 = 2.",
      -3
    ]
  ],
  "double-distributivite": [
    [
      "Coefficient de x dans (x + 6)(x − 4) après réduction ?",
      2
    ],
    [
      "Terme constant de (x + 7)(x − 5) après réduction ?",
      -35
    ]
  ],
  "identites": [
    [
      "Coefficient de x dans (x + 9)² après réduction ?",
      18
    ],
    [
      "Terme constant dans (x − 8)(x + 8) ?",
      -64
    ]
  ],
  "trigo-cotes": [
    [
      "GHI rectangle en G. Côté opposé à l'angle GHI ?",
      "GI"
    ],
    [
      "JKL rectangle en J. Côté adjacent (autre que l'hypoténuse) à l'angle JLK ?",
      "JL"
    ]
  ],
  "scratch-sequence": [
    [
      "x=6 ; ajouter 4 puis multiplier par 3. x final ?",
      30
    ],
    [
      "x=20 ; diviser par 4 puis soustraire 3. x final ?",
      2
    ]
  ],
  "scratch-boucles": [
    [
      "Répéter 7 fois : avancer de 5 pas. Distance totale en pas ?",
      35
    ],
    [
      "x=9 ; si x>8, retirer 4, sinon ajouter 3. x final ?",
      5
    ]
  ],
  "comptage": [
    [
      "Quel nombre suit 49 ?",
      50
    ],
    [
      "Nombre manquant : 35, 36, ?, 38.",
      37
    ]
  ],
  "dizaines": [
    [
      "8 dizaines et 2 unités donnent quel nombre ?",
      82
    ],
    [
      "Nombre de dizaines entières dans 95 ?",
      9
    ]
  ],
  "double-moitie": [
    [
      "Double de 12 ?",
      24
    ],
    [
      "Moitié de 26 ?",
      13
    ]
  ],
  "monnaie": [
    [
      "1 € et 35 centimes : total en centimes ?",
      135
    ],
    [
      "Prix 13 €, paiement 20 €. Monnaie rendue en euros ?",
      7
    ]
  ],
  "temps": [
    [
      "2 h 15 min : durée en minutes ?",
      135
    ],
    [
      "De 11 h 45 à 12 h 25 : durée en minutes ?",
      40
    ]
  ],
  "formes": [
    [
      "Nombre de sommets d'un rectangle ?",
      4
    ],
    [
      "Nombre de côtés d'un hexagone ?",
      6
    ]
  ],
  "quadrilateres": [
    [
      "Un carré possède-t-il quatre côtés égaux ? (oui/non)",
      "oui"
    ],
    [
      "Un rectangle est-il toujours un losange ? (oui/non)",
      "non"
    ]
  ],
  "masse": [
    [
      "Convertis 2 kg et 640 g en g.",
      2640
    ],
    [
      "Convertis 7 500 g en kg.",
      7.5
    ]
  ],
  "contenance": [
    [
      "Convertis 3 L et 8 cL en cL.",
      308
    ],
    [
      "Convertis 2 L et 75 mL en mL.",
      2075
    ]
  ],
  "arrondis": [
    [
      "Arrondi au dixième de 8,36 ?",
      8.4
    ],
    [
      "Arrondi à la centaine de 1 249 ?",
      1200
    ]
  ],
  "decimal-division": [
    [
      "Calcule 15,6 ÷ 4.",
      3.9
    ],
    [
      "Calcule 6,3 ÷ 7.",
      0.9
    ]
  ],
  "fraction-decimale": [
    [
      "Écriture décimale de 37/1000 ?",
      0.037
    ],
    [
      "Numérateur de ?/100 = 4,72 ?",
      472
    ]
  ],
  "fraction-comparer": [
    [
      "Laquelle est la plus grande : 7/12 ou 2/3 ? Recopie la fraction.",
      "2/3"
    ],
    [
      "Laquelle est la plus petite : 4/5 ou 5/6 ? Recopie la fraction.",
      "4/5"
    ]
  ],
  "divisibilite": [
    [
      "117 est-il divisible par 9 ? (oui/non)",
      "oui"
    ],
    [
      "82 est-il divisible par 4 ? (oui/non)",
      "non"
    ]
  ],
  "premiers": [
    [
      "37 est-il premier ? (oui/non)",
      "oui"
    ],
    [
      "51 est-il premier ? (oui/non)",
      "non"
    ]
  ],
  "facteurs-premiers": [
    [
      "Exposant de 2 dans la décomposition en facteurs premiers de 96 ?",
      5
    ],
    [
      "Exposant de 3 dans la décomposition en facteurs premiers de 54 ?",
      3
    ]
  ],
  "pgcd": [
    [
      "PGCD de 42 et 56 ?",
      14
    ],
    [
      "Fraction irréductible égale à 42/56 ?",
      "3/4"
    ]
  ],
  "puissances-negatives": [
    [
      "Écriture décimale de 10⁻⁵ ?",
      0.00001
    ],
    [
      "Fraction irréductible égale à 5⁻² ?",
      "1/25"
    ]
  ],
  "notation-scientifique": [
    [
      "Exposant de 10 dans l'écriture scientifique de 720 000 ?",
      5
    ],
    [
      "Coefficient dans l'écriture scientifique de 0,000048 ?",
      4.8
    ]
  ],
  "relatifs-comparer": [
    [
      "Plus grand : −12 ou −9 ?",
      -9
    ],
    [
      "Plus petit : −0,6 ou −0,15 ?",
      -0.6
    ]
  ],
  "angles": [
    [
      "Un angle de 145° est-il aigu ? (oui/non)",
      "non"
    ],
    [
      "Un angle de 95° est-il obtus ? (oui/non)",
      "oui"
    ]
  ],
  "angles-triangle": [
    [
      "Deux angles d'un triangle valent 42° et 76°. Troisième angle en degrés ?",
      62
    ],
    [
      "Triangle isocèle : chaque angle à la base vaut 52°. Angle au sommet principal ?",
      76
    ]
  ],
  "inegalite-triangulaire": [
    [
      "Triangle non aplati de côtés 5, 8, 14 possible ? (oui/non)",
      "non"
    ],
    [
      "Triangle non aplati de côtés 6, 9, 14 possible ? (oui/non)",
      "oui"
    ]
  ],
  "cercle": [
    [
      "Diamètre 32 cm : rayon en cm ?",
      16
    ],
    [
      "Rayon 4,7 cm : diamètre en cm ?",
      9.4
    ]
  ],
  "disque": [
    [
      "Rayon 7 cm : coefficient de π dans le périmètre du cercle ?",
      14
    ],
    [
      "Diamètre 12 cm : coefficient de π dans l'aire du disque ?",
      36
    ]
  ],
  "symetrie-axiale": [
    [
      "Un point est à 4,5 cm de l'axe. Distance à son symétrique en cm ?",
      9
    ],
    [
      "Un angle de 73° a pour image un angle de combien de degrés ?",
      73
    ]
  ],
  "symetrie-centrale": [
    [
      "O est le centre, OA=6,5 cm. Longueur AA' en cm ?",
      13
    ],
    [
      "L'image d'un segment de 12 cm mesure combien de cm ?",
      12
    ]
  ],
  "reperage-plan": [
    [
      "Ordonnée de A(−7 ; 4) ?",
      4
    ],
    [
      "Abscisse d'un point situé sur l'axe des ordonnées ?",
      0
    ]
  ],
  "parallelogramme": [
    [
      "Base 11 cm, hauteur correspondante 5 cm. Aire en cm² ?",
      55
    ],
    [
      "Diagonale AC=22 cm, O intersection des diagonales. OC en cm ?",
      11
    ]
  ],
  "cylindre": [
    [
      "Rayon 5 cm, hauteur 4 cm. Coefficient de π dans le volume ?",
      100
    ],
    [
      "Diamètre 12 cm, hauteur 3 cm. Coefficient de π dans le volume ?",
      108
    ]
  ],
  "cone": [
    [
      "Rayon 5 cm, hauteur 6 cm. Coefficient de π dans le volume ?",
      50
    ],
    [
      "Diamètre 8 cm, hauteur 9 cm. Coefficient de π dans le volume ?",
      48
    ]
  ],
  "sphere-boule": [
    [
      "Rayon 9 cm. Coefficient de π dans l'aire de la sphère ?",
      324
    ],
    [
      "Rayon 9 cm. Coefficient de π dans le volume de la boule ?",
      972
    ]
  ],
  "translations": [
    [
      "A(−4 ; 7), déplacement de 6 unités vers la droite. Nouvelle abscisse ?",
      2
    ],
    [
      "B(3 ; −2), déplacement de 7 unités vers le bas. Nouvelle ordonnée ?",
      -9
    ]
  ],
  "rotations": [
    [
      "OA=9 cm. Distance de O à l'image de A par une rotation de 75° ?",
      9
    ],
    [
      "Une rotation de 90° conserve-t-elle les longueurs ? (oui/non)",
      "oui"
    ]
  ],
  "homothetie": [
    [
      "Segment de 16 cm, homothétie de rapport −0,25. Longueur de l'image en cm ?",
      4
    ],
    [
      "Segment de 9 cm, homothétie de rapport 4. Longueur de l'image en cm ?",
      36
    ]
  ],
  "agrandissement-aires-volumes": [
    [
      "Longueurs multipliées par 4. Coefficient des aires ?",
      16
    ],
    [
      "Longueurs multipliées par 0,5. Coefficient des volumes ?",
      0.125
    ]
  ],
  "vitesse": [
    [
      "180 km en 3 h : vitesse moyenne en km/h ?",
      60
    ],
    [
      "À 72 km/h pendant 2,5 h : distance en km ?",
      180
    ]
  ],
  "echelles": [
    [
      "Échelle 1/400, plan 7 cm. Distance réelle en m ?",
      28
    ],
    [
      "Échelle 1/250, réalité 15 m. Longueur sur le plan en cm ?",
      6
    ]
  ],
  "pourcentages-evolution": [
    [
      "150 € augmenté de 20 %. Nouveau prix en euros ?",
      180
    ],
    [
      "250 € réduit de 40 %. Nouveau prix en euros ?",
      150
    ]
  ],
  "statistiques-effectif": [
    [
      "Effectifs de trois catégories : 7, 9 et 14. Effectif total ?",
      30
    ],
    [
      "12 élèves sur 30. Fréquence en fraction irréductible ?",
      "2/5"
    ]
  ],
  "moyenne": [
    [
      "Moyenne de 6, 11 et 19 ?",
      12
    ],
    [
      "Deux notes de 9 et trois notes de 14. Moyenne ?",
      12
    ]
  ],
  "mediane": [
    [
      "Médiane de 8, 2, 15, 6, 11 ?",
      8
    ],
    [
      "Étendue de 3, 17, 8, 9 ?",
      14
    ]
  ],
  "diagrammes": [
    [
      "Dans un diagramme circulaire, 25 % des données occupent quel angle en degrés ?",
      90
    ],
    [
      "Effectifs de quatre bâtons : 4, 6, 9, 1. Effectif total ?",
      20
    ]
  ],
  "probabilites": [
    [
      "Dé équilibré : probabilité d'un résultat inférieur à 3 (fraction irréductible) ?",
      "1/3"
    ],
    [
      "Urne de 4 boules vertes et 8 rouges, tirage uniforme. P(verte) irréductible ?",
      "1/3"
    ]
  ],
  "evenement-contraire": [
    [
      "P(A)=0,18. P(non A) en décimal ?",
      0.82
    ],
    [
      "P(A)=3/8. P(non A) en fraction irréductible ?",
      "5/8"
    ]
  ],
  "probabilites-arbre": [
    [
      "Deux dés équilibrés indépendants : P(obtenir deux nombres pairs), fraction irréductible ?",
      "1/4"
    ],
    [
      "Deux pièces équilibrées indépendantes : P(deux faces), fraction irréductible ?",
      "1/4"
    ]
  ],
  "reduire": [
    [
      "Coefficient de x dans 12x − 7x + 3x ?",
      8
    ],
    [
      "Terme constant dans 5x − 11 + 4 ?",
      -7
    ]
  ],
  "factoriser": [
    [
      "Dans 21x + 14 = 7(ax + b), valeur de a ?",
      3
    ],
    [
      "Dans x² − 9x = x(x + b), valeur de b ?",
      -9
    ]
  ],
  "produit-nul": [
    [
      "Solution positive de (x − 9)(x + 2)=0 ?",
      9
    ],
    [
      "Solution négative de (x − 9)(x + 2)=0 ?",
      -2
    ]
  ],
  "fonctions": [
    [
      "f(x)=−3x+7. Image de 4 ?",
      -5
    ],
    [
      "g(x)=4x−3. Antécédent de 17 ?",
      5
    ]
  ],
  "fonction-lineaire": [
    [
      "f(x)=−5x. Image de −4 ?",
      20
    ],
    [
      "f(x)=ax et f(8)=12. Coefficient a ?",
      1.5
    ]
  ],
  "fonction-affine": [
    [
      "f(x)=7x−3. Ordonnée à l'origine ?",
      -3
    ],
    [
      "f affine, f(2)=9 et f(6)=21. Coefficient directeur ?",
      3
    ]
  ],
  "trigo-longueurs": [
    [
      "Triangle rectangle : hypoténuse 25 cm et sinus de l'angle aigu 0,8. Côté opposé en cm ?",
      20
    ],
    [
      "Triangle rectangle : côté adjacent 9 cm et tangente de l'angle aigu 2/3. Côté opposé en cm ?",
      6
    ]
  ],
  "trigo-angles": [
    [
      "En degrés, angle aigu dont le sinus vaut √3/2 ?",
      60
    ],
    [
      "En degrés, angle aigu dont le cosinus vaut √3/2 ?",
      30
    ]
  ],
  "scratch-variables": [
    [
      "x=1 ; répéter 5 fois ajouter 4 à x. x final ?",
      21
    ],
    [
      "x=2 ; répéter 3 fois multiplier x par 3. x final ?",
      54
    ]
  ],
  "tableur": [
    [
      "A4=8, B4=7. Valeur de =A4*B4 ?",
      56
    ],
    [
      "La formule =B2+C2 est recopiée une ligne vers le bas. Écris la nouvelle formule.",
      "=B3+C3"
    ]
  ]
};
export function makeVerification(id,initialStage='check'){
 if(!Object.hasOwn(topicMap,id)||!Object.hasOwn(transferBank,id))throw Error('Notion inconnue');
 if(!['check','transfer'].includes(initialStage))throw Error('Étape inconnue');
 let stage=initialStage,attempt=0,passed=false;
 const questionRows=()=>stage==='check'?topicMap[id].check:transferBank[id];
 return {
  stage:()=>stage,attempts:()=>attempt,passed:()=>passed,
  questions(){if(passed)return [];return questionRows().map(([text])=>text);},
  submit(values){
   if(passed||!Array.isArray(values)||values.length!==2||values.some(v=>typeof v!=='string'))throw Error('Réponses invalides');
   const details=questionRows().map(([,answer],i)=>correct(values[i],answer));attempt++;
   const good=details.every(Boolean);
   if(!good)return {status:'retry',details,stage,attempt};
   if(stage==='check'){stage='transfer';return {status:'transfer',details,stage,attempt};}
   passed=true;return {status:'verified',details,stage,attempt};
  }
 };
}
