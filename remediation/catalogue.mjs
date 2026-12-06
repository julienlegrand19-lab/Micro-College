// Ressources pédagogiques locales, sans connexion ni validation de compétences.
export const channel='https://www.youtube.com/@julienlegrand8847';
export const topics=[
  {
    "id": "addition",
    "title": "Addition et soustraction",
    "domain": "Nombres",
    "prereqs": [
      "entiers",
      "complements"
    ],
    "scenes": [
      "7 + 5 = 12 : réunir deux collections.",
      "12 − 5 = 7 : enlever une quantité.",
      "8 + 6 = 8 + 2 + 4 = 14 : compléter à dix."
    ],
    "diagnostic": [
      [
        "7 + 8",
        15
      ],
      [
        "14 − 6",
        8
      ]
    ],
    "check": [
      [
        "9 + 6",
        15
      ],
      [
        "17 − 9",
        8
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CP"
  },
  {
    "id": "multiplication",
    "title": "Multiplication et tables",
    "domain": "Nombres",
    "prereqs": [
      "addition"
    ],
    "scenes": [
      "3 × 4 = 4 + 4 + 4 = 12 : trois groupes de quatre.",
      "3 × 4 = 4 × 3 : on peut échanger les facteurs.",
      "7 × 6 = 5 × 6 + 2 × 6 = 42 : décomposer un produit."
    ],
    "diagnostic": [
      [
        "4 × 6",
        24
      ],
      [
        "7 × 8",
        56
      ]
    ],
    "check": [
      [
        "6 × 8",
        48
      ],
      [
        "9 × 4",
        36
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CE1"
  },
  {
    "id": "division",
    "title": "Division et partage",
    "domain": "Nombres",
    "prereqs": [
      "multiplication"
    ],
    "scenes": [
      "12 ÷ 3 = 4 : partager en trois parts égales.",
      "3 × 4 = 12 : la multiplication permet de vérifier.",
      "17 = 5 × 3 + 2 : le reste est inférieur au diviseur."
    ],
    "diagnostic": [
      [
        "36 ÷ 6",
        6
      ],
      [
        "48 ÷ 8",
        6
      ]
    ],
    "check": [
      [
        "42 ÷ 7",
        6
      ],
      [
        "63 ÷ 9",
        7
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CE2"
  },
  {
    "id": "decimaux",
    "title": "Numération décimale",
    "domain": "Nombres",
    "prereqs": [
      "decimal-position",
      "calcul-pose"
    ],
    "scenes": [
      "2,3 = 2 + 3/10 : unités et dixièmes.",
      "2,30 = 2,3 mais 2,03 ≠ 2,3 : la position compte.",
      "1,25 + 0,70 = 1,95 : additionner les chiffres de même rang."
    ],
    "diagnostic": [
      [
        "Nombre de centièmes dans 0,07",
        7
      ],
      [
        "1,2 + 0,35",
        1.55
      ]
    ],
    "check": [
      [
        "3,4 + 0,25",
        3.65
      ],
      [
        "Nombre de dixièmes dans 0,8",
        8
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM2"
  },
  {
    "id": "fractions",
    "title": "Fractions et partage",
    "domain": "Nombres",
    "prereqs": [
      "division"
    ],
    "scenes": [
      "3/4 : quatre parts égales, trois prises.",
      "1/2 = 2/4 : une même quantité peut avoir plusieurs écritures.",
      "3/4 de 20 = 20 ÷ 4 × 3 = 15."
    ],
    "diagnostic": [
      [
        "1/4 de 20",
        5
      ],
      [
        "3/5 de 20",
        12
      ]
    ],
    "check": [
      [
        "2/3 de 18",
        12
      ],
      [
        "5/6 de 24",
        20
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM1"
  },
  {
    "id": "angle-droit",
    "title": "Reconnaître un angle droit",
    "domain": "Géométrie",
    "prereqs": [],
    "scenes": [
      "Un angle droit mesure 90°.",
      "Le petit carré au sommet indique un angle droit.",
      "Un triangle rectangle possède un angle droit."
    ],
    "diagnostic": [
      [
        "Mesure d’un angle droit en degrés",
        90
      ],
      [
        "Nombre d’angles droits d’un triangle rectangle",
        1
      ]
    ],
    "check": [
      [
        "Mesure de deux angles droits en degrés",
        180
      ],
      [
        "Un triangle qui possède un angle de 90° est-il rectangle ? (oui/non)",
        "oui"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CE1"
  },
  {
    "id": "aires",
    "title": "Calculer une aire",
    "domain": "Géométrie",
    "prereqs": [
      "aire-rectangle",
      "aire-triangle"
    ],
    "scenes": [
      "Rectangle : aire = longueur × largeur.",
      "Carré de côté 5 cm : aire = 25 cm².",
      "Triangle : aire = base × hauteur ÷ 2."
    ],
    "diagnostic": [
      [
        "Aire d’un rectangle de 6 cm sur 4 cm (en cm²)",
        24
      ],
      [
        "Aire d’un triangle de base 8 cm et hauteur 5 cm (en cm²)",
        20
      ]
    ],
    "check": [
      [
        "Aire d’un carré de côté 7 cm (en cm²)",
        49
      ],
      [
        "Aire d’un triangle de base 12 cm et hauteur 3 cm (en cm²)",
        18
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM2"
  },
  {
    "id": "carres",
    "title": "Carrés et racines carrées",
    "domain": "Calcul",
    "prereqs": [
      "puissances"
    ],
    "scenes": [
      "7² = 7 × 7 = 49 : pas 7 × 2.",
      "√49 = 7 : chercher le nombre positif ou nul dont le carré vaut 49.",
      "9² + 12² = 81 + 144 = 225 ; √225 = 15."
    ],
    "diagnostic": [
      [
        "8²",
        64
      ],
      [
        "√81",
        9
      ]
    ],
    "check": [
      [
        "12²",
        144
      ],
      [
        "√169",
        13
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "relatifs",
    "title": "Nombres relatifs et signes",
    "domain": "Calcul",
    "prereqs": [
      "relatifs-add",
      "relatifs-mult"
    ],
    "scenes": [
      "−3 + 5 = 2 : avancer de cinq à partir de −3.",
      "−3 − 5 = −8 : reculer de cinq.",
      "(−3) × (−4) = 12 ; (−3) × 4 = −12."
    ],
    "diagnostic": [
      [
        "−8 + 5",
        -3
      ],
      [
        "(−6) × (−3)",
        18
      ]
    ],
    "check": [
      [
        "−4 − 7",
        -11
      ],
      [
        "(−7) × 4",
        -28
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "priorites",
    "title": "Priorités des opérations",
    "domain": "Calcul",
    "prereqs": [
      "relatifs-mult",
      "division"
    ],
    "scenes": [
      "Parenthèses en premier : 4 × (3 + 2) = 20.",
      "Multiplications et divisions avant additions et soustractions.",
      "6 + 3 × 4 − 2 = 6 + 12 − 2 = 16."
    ],
    "diagnostic": [
      [
        "5 + 2 × 6",
        17
      ],
      [
        "18 ÷ (2 + 4)",
        3
      ]
    ],
    "check": [
      [
        "8 − 3 × 5",
        -7
      ],
      [
        "(7 − 3) × 6",
        24
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "5e"
  },
  {
    "id": "proportions",
    "title": "Proportionnalité et échelles",
    "domain": "Calcul",
    "prereqs": [
      "produit-en-croix"
    ],
    "scenes": [
      "3 objets coûtent 12 € : un objet coûte 4 €.",
      "5 objets coûtent alors 5 × 4 = 20 €.",
      "Si 3/12 = 5/x, alors 3x = 60 : x = 20."
    ],
    "diagnostic": [
      [
        "4 objets coûtent 16 €. Prix de 7 objets ?",
        28
      ],
      [
        "3 cm représentent 15 m. Que représentent 5 cm (m) ?",
        25
      ]
    ],
    "check": [
      [
        "6 objets coûtent 18 €. Prix de 8 objets ?",
        24
      ],
      [
        "2 cm représentent 8 m. Que représentent 7 cm (m) ?",
        28
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "5e"
  },
  {
    "id": "pythagore",
    "title": "Théorème de Pythagore",
    "domain": "Géométrie",
    "prereqs": [
      "hypotenuse",
      "carres"
    ],
    "scenes": [
      "ABC rectangle en A : BC est l’hypoténuse.",
      "D’après Pythagore : BC² = AB² + AC².",
      "Si AB = 6 et AC = 8 : BC² = 36 + 64 = 100, donc BC = 10."
    ],
    "diagnostic": [
      [
        "AB=5, AC=12, ABC rectangle en A. BC² ?",
        169
      ],
      [
        "ABC rectangle en A, AB = 5, AC = 12. Longueur BC ?",
        13
      ]
    ],
    "check": [
      [
        "AB=8, AC=15, ABC rectangle en A. BC² ?",
        289
      ],
      [
        "ABC rectangle en A, AB = 8, AC = 15. Longueur BC ?",
        17
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "thales",
    "title": "Théorème de Thalès",
    "domain": "Géométrie",
    "prereqs": [
      "thales-correspondance",
      "produit-en-croix"
    ],
    "scenes": [
      "M sur [AB], N sur [AC], et (MN)//(BC).",
      "AM/AB = AN/AC = MN/BC.",
      "AM=3, AB=9, AC=12 : AN = 3 × 12 ÷ 9 = 4."
    ],
    "diagnostic": [
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC], (MN)//(BC). AM=2, AB=6, AC=15. AN ?",
        5
      ],
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC], (MN)//(BC). AM=3, AB=9, BC=21. MN ?",
        7
      ]
    ],
    "check": [
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC], (MN)//(BC). AM=4, AB=12, AC=18. AN ?",
        6
      ],
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC], (MN)//(BC). AM=5, AB=10, BC=14. MN ?",
        7
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "volumes",
    "title": "Volumes et pyramides",
    "domain": "Géométrie",
    "prereqs": [
      "pyramide-vocabulaire",
      "volume-prisme",
      "division"
    ],
    "scenes": [
      "Prisme : volume = aire de base × hauteur.",
      "Pyramide : volume = aire de base × hauteur ÷ 3.",
      "Base 24 m², hauteur 9 m : V = 24 × 9 ÷ 3 = 72 m³."
    ],
    "diagnostic": [
      [
        "Base 30 m², hauteur 6 m : volume pyramide (m³)",
        60
      ],
      [
        "Base 12 m², hauteur 9 m : volume pyramide (m³)",
        36
      ]
    ],
    "check": [
      [
        "Base 45 m², hauteur 8 m : volume pyramide (m³)",
        120
      ],
      [
        "Base 18 m², hauteur 12 m : volume pyramide (m³)",
        72
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "litteral",
    "title": "Expressions et équations",
    "domain": "Calcul",
    "prereqs": [
      "expression",
      "distributivite",
      "equation"
    ],
    "scenes": [
      "3x signifie 3 × x.",
      "3(x + 2) = 3x + 6 : distribuer.",
      "3x + 5 = 26 : retirer 5 des deux côtés, puis diviser par 3. x = 7."
    ],
    "diagnostic": [
      [
        "3x + 2 pour x = 4",
        14
      ],
      [
        "Solution de 2x + 5 = 17",
        6
      ]
    ],
    "check": [
      [
        "4x − 3 pour x = 5",
        17
      ],
      [
        "Solution de 3x + 4 = 25",
        7
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "trigo",
    "title": "Trigonométrie dans le triangle rectangle",
    "domain": "Géométrie",
    "prereqs": [
      "trigo-cotes",
      "fraction-equivalente"
    ],
    "scenes": [
      "Identifier l’hypoténuse et les côtés opposé et adjacent à l’angle choisi.",
      "cos = adjacent/hypoténuse ; sin = opposé/hypoténuse.",
      "tan = opposé/adjacent. Choisir la formule selon les longueurs connues."
    ],
    "diagnostic": [
      [
        "Adjacent 6, hypoténuse 10 : cos de l’angle",
        0.6
      ],
      [
        "Opposé 8, hypoténuse 10 : sin de l’angle",
        0.8
      ]
    ],
    "check": [
      [
        "Adjacent 5, hypoténuse 13 : cos (fraction irréductible)",
        "5/13"
      ],
      [
        "Opposé 3, adjacent 4 : tan",
        0.75
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "3e"
  },
  {
    "id": "entiers",
    "title": "Lire et comparer les entiers",
    "domain": "Nombres",
    "prereqs": [],
    "scenes": [
      "Dans 407, le 4 vaut 400 et le 7 vaut 7.",
      "Comparer d'abord le nombre de chiffres, puis les chiffres de gauche à droite.",
      "507 < 570 car 0 dizaine est inférieur à 7 dizaines."
    ],
    "diagnostic": [
      [
        "Valeur du chiffre 6 dans 632",
        600
      ],
      [
        "Plus grand nombre : 407 ou 470 ?",
        470
      ]
    ],
    "check": [
      [
        "Valeur du chiffre 8 dans 182",
        80
      ],
      [
        "Plus petit nombre : 906 ou 960 ?",
        906
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CP"
  },
  {
    "id": "complements",
    "title": "Compléments à 10 et à 100",
    "domain": "Nombres",
    "prereqs": [
      "entiers"
    ],
    "scenes": [
      "7 + 3 = 10 : 3 est le complément de 7 à 10.",
      "64 + 36 = 100.",
      "Pour trouver le complément à 100, on peut calculer 100 − le nombre."
    ],
    "diagnostic": [
      [
        "Complément de 8 à 10",
        2
      ],
      [
        "Complément de 73 à 100",
        27
      ]
    ],
    "check": [
      [
        "Complément de 6 à 10",
        4
      ],
      [
        "Complément de 48 à 100",
        52
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CP"
  },
  {
    "id": "calcul-pose",
    "title": "Addition et soustraction posées",
    "domain": "Nombres",
    "prereqs": [
      "entiers",
      "addition"
    ],
    "scenes": [
      "Aligne les unités sous les unités et les dizaines sous les dizaines.",
      "Dans 38 + 27, les unités font 15 : écris 5 et reporte une dizaine.",
      "Dans 52 − 18, échange une dizaine contre dix unités si nécessaire."
    ],
    "diagnostic": [
      [
        "48 + 37",
        85
      ],
      [
        "73 − 28",
        45
      ]
    ],
    "check": [
      [
        "156 + 278",
        434
      ],
      [
        "204 − 86",
        118
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CE1"
  },
  {
    "id": "produit-pose",
    "title": "Multiplier par un nombre entier",
    "domain": "Nombres",
    "prereqs": [
      "multiplication",
      "entiers"
    ],
    "scenes": [
      "23 × 4 = 20 × 4 + 3 × 4.",
      "23 × 4 = 80 + 12 = 92.",
      "23 × 14 = 23 × 10 + 23 × 4 = 322."
    ],
    "diagnostic": [
      [
        "24 × 3",
        72
      ],
      [
        "31 × 12",
        372
      ]
    ],
    "check": [
      [
        "46 × 5",
        230
      ],
      [
        "24 × 13",
        312
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CE2"
  },
  {
    "id": "division-euclidienne",
    "title": "Quotient et reste",
    "domain": "Nombres",
    "prereqs": [
      "division",
      "produit-pose"
    ],
    "scenes": [
      "Dans 29 ÷ 6, le quotient entier est 4 et le reste est 5.",
      "29 = 6 × 4 + 5.",
      "Le reste doit être positif ou nul et strictement inférieur au diviseur."
    ],
    "diagnostic": [
      [
        "Quotient entier de 38 ÷ 7",
        5
      ],
      [
        "Reste de 38 ÷ 7",
        3
      ]
    ],
    "check": [
      [
        "Quotient entier de 53 ÷ 8",
        6
      ],
      [
        "Reste de 53 ÷ 8",
        5
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM1"
  },
  {
    "id": "decimal-position",
    "title": "Dixièmes, centièmes, millièmes",
    "domain": "Nombres",
    "prereqs": [
      "entiers"
    ],
    "scenes": [
      "Un dixième vaut 0,1 ; un centième vaut 0,01.",
      "0,307 = 3 dixièmes + 7 millièmes.",
      "Les zéros précisent la position de chaque chiffre."
    ],
    "diagnostic": [
      [
        "Chiffre des centièmes de 4,276",
        7
      ],
      [
        "Nombre de millièmes dans 0,009",
        9
      ]
    ],
    "check": [
      [
        "Chiffre des dixièmes de 8,524",
        5
      ],
      [
        "Nombre de centièmes dans 0,38",
        38
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM1"
  },
  {
    "id": "decimal-comparer",
    "title": "Comparer les décimaux",
    "domain": "Nombres",
    "prereqs": [
      "decimal-position"
    ],
    "scenes": [
      "On compare les parties entières avant les chiffres après la virgule.",
      "3,4 = 3,40 ; 3,40 > 3,09.",
      "Avoir plus de chiffres après la virgule ne rend pas un nombre plus grand."
    ],
    "diagnostic": [
      [
        "Plus grand : 2,7 ou 2,07 ?",
        2.7
      ],
      [
        "Plus petit : 5,12 ou 5,2 ?",
        5.12
      ]
    ],
    "check": [
      [
        "Plus grand : 0,8 ou 0,79 ?",
        0.8
      ],
      [
        "Plus petit : 3,09 ou 3,9 ?",
        3.09
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM2"
  },
  {
    "id": "decimal-produit",
    "title": "Multiplier des décimaux",
    "domain": "Nombres",
    "prereqs": [
      "decimaux",
      "produit-pose"
    ],
    "scenes": [
      "1,2 × 3 = 3,6.",
      "1,2 × 0,3 = 12 × 3 ÷ 100 = 0,36.",
      "Vérifie l'ordre de grandeur : multiplier un nombre positif par 0,3 le réduit."
    ],
    "diagnostic": [
      [
        "2,4 × 3",
        7.2
      ],
      [
        "0,4 × 0,5",
        0.2
      ]
    ],
    "check": [
      [
        "1,6 × 4",
        6.4
      ],
      [
        "0,7 × 0,2",
        0.14
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM2"
  },
  {
    "id": "fraction-equivalente",
    "title": "Fractions équivalentes et simplification",
    "domain": "Nombres",
    "prereqs": [
      "fractions",
      "multiplication"
    ],
    "scenes": [
      "2/3 = 4/6 : multiplier le numérateur et le dénominateur par le même nombre non nul.",
      "12/18 = 2/3 en divisant par 6.",
      "Pour obtenir une fraction irréductible, simplifie jusqu'à ce qu'aucun diviseur commun supérieur à 1 ne reste."
    ],
    "diagnostic": [
      [
        "Numérateur de ?/12 = 2/3",
        8
      ],
      [
        "Simplifie 15/20 (fraction irréductible)",
        "3/4"
      ]
    ],
    "check": [
      [
        "Numérateur de ?/15 = 2/5",
        6
      ],
      [
        "Simplifie 21/28 (fraction irréductible)",
        "3/4"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "6e"
  },
  {
    "id": "fraction-add",
    "title": "Additionner et soustraire des fractions",
    "domain": "Calcul",
    "prereqs": [
      "fraction-equivalente"
    ],
    "scenes": [
      "Avec le même dénominateur, additionne ou soustrais les numérateurs.",
      "1/3 + 1/6 = 2/6 + 1/6 = 3/6.",
      "Simplifie : 3/6 = 1/2."
    ],
    "diagnostic": [
      [
        "2/7 + 3/7 (fraction irréductible)",
        "5/7"
      ],
      [
        "3/4 − 1/2 (fraction irréductible)",
        "1/4"
      ]
    ],
    "check": [
      [
        "1/3 + 1/9 (fraction irréductible)",
        "4/9"
      ],
      [
        "5/6 − 1/3 (fraction irréductible)",
        "1/2"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "5e"
  },
  {
    "id": "fraction-mult",
    "title": "Multiplier des fractions",
    "domain": "Calcul",
    "prereqs": [
      "fraction-equivalente",
      "multiplication"
    ],
    "scenes": [
      "Multiplie les numérateurs entre eux et les dénominateurs entre eux.",
      "2/3 × 3/5 = 6/15.",
      "Simplifie le résultat : 6/15 = 2/5."
    ],
    "diagnostic": [
      [
        "2/3 × 3/4 (fraction irréductible)",
        "1/2"
      ],
      [
        "3/5 × 2/7 (fraction irréductible)",
        "6/35"
      ]
    ],
    "check": [
      [
        "4/9 × 3/8 (fraction irréductible)",
        "1/6"
      ],
      [
        "5/6 × 3/10 (fraction irréductible)",
        "1/4"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "fraction-div",
    "title": "Diviser des fractions",
    "domain": "Calcul",
    "prereqs": [
      "fraction-mult"
    ],
    "scenes": [
      "L'inverse de 3/4 est 4/3.",
      "Diviser par une fraction non nulle revient à multiplier par son inverse.",
      "2/5 ÷ 4/3 = 2/5 × 3/4 = 3/10."
    ],
    "diagnostic": [
      [
        "1/2 ÷ 3/4 (fraction irréductible)",
        "2/3"
      ],
      [
        "3/5 ÷ 6/7 (fraction irréductible)",
        "7/10"
      ]
    ],
    "check": [
      [
        "2/3 ÷ 4/5 (fraction irréductible)",
        "5/6"
      ],
      [
        "5/8 ÷ 3/4 (fraction irréductible)",
        "5/6"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "droite-graduee",
    "title": "Se repérer sur une droite graduée",
    "domain": "Nombres",
    "prereqs": [
      "entiers",
      "decimal-position"
    ],
    "scenes": [
      "Choisis une origine, un sens et une unité.",
      "Entre 0 et 1, quatre intervalles égaux valent chacun 0,25.",
      "−3 est situé trois unités à gauche de zéro."
    ],
    "diagnostic": [
      [
        "Quatrième graduation après 0 avec un pas de 0,5",
        2
      ],
      [
        "Deux unités à gauche de 0",
        -2
      ]
    ],
    "check": [
      [
        "Troisième graduation après 0 avec un pas de 0,2",
        0.6
      ],
      [
        "Cinq unités à gauche de 0",
        -5
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "6e"
  },
  {
    "id": "relatifs-add",
    "title": "Addition et soustraction de relatifs",
    "domain": "Calcul",
    "prereqs": [
      "droite-graduee",
      "addition"
    ],
    "scenes": [
      "−7 + 3 = −4 : avance de trois.",
      "−7 − 3 = −10 : recule de trois.",
      "Soustraire −3 revient à ajouter 3."
    ],
    "diagnostic": [
      [
        "−9 + 4",
        -5
      ],
      [
        "−2 − (−7)",
        5
      ]
    ],
    "check": [
      [
        "−5 − 8",
        -13
      ],
      [
        "4 + (−11)",
        -7
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "5e"
  },
  {
    "id": "relatifs-mult",
    "title": "Produit et quotient de relatifs",
    "domain": "Calcul",
    "prereqs": [
      "multiplication",
      "division",
      "relatifs-add"
    ],
    "scenes": [
      "Même signe : produit positif ; signes différents : produit négatif.",
      "(−4) × (−6) = 24.",
      "(−36) ÷ 6 = −6 ; le diviseur ne peut pas être nul."
    ],
    "diagnostic": [
      [
        "(−7) × (−4)",
        28
      ],
      [
        "(−45) ÷ 9",
        -5
      ]
    ],
    "check": [
      [
        "6 × (−8)",
        -48
      ],
      [
        "(−56) ÷ (−7)",
        8
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "puissances",
    "title": "Puissances d'exposant entier positif",
    "domain": "Calcul",
    "prereqs": [
      "multiplication"
    ],
    "scenes": [
      "2³ = 2 × 2 × 2 = 8.",
      "Une puissance ne signifie pas multiplier la base par l'exposant.",
      "10⁴ = 10 000."
    ],
    "diagnostic": [
      [
        "3³",
        27
      ],
      [
        "10⁵",
        100000
      ]
    ],
    "check": [
      [
        "2⁵",
        32
      ],
      [
        "5³",
        125
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "conversion-longueur",
    "title": "Convertir les longueurs",
    "domain": "Géométrie",
    "prereqs": [
      "decimal-produit"
    ],
    "scenes": [
      "1 m = 100 cm ; 1 km = 1 000 m.",
      "2,5 m = 250 cm.",
      "450 cm = 4,5 m."
    ],
    "diagnostic": [
      [
        "3,2 m en cm",
        320
      ],
      [
        "750 m en km",
        0.75
      ]
    ],
    "check": [
      [
        "4,6 km en m",
        4600
      ],
      [
        "280 cm en m",
        2.8
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM1"
  },
  {
    "id": "perimetre",
    "title": "Périmètres des figures",
    "domain": "Géométrie",
    "prereqs": [
      "addition",
      "multiplication",
      "conversion-longueur"
    ],
    "scenes": [
      "Le périmètre mesure le contour.",
      "Rectangle : P = 2 × (longueur + largeur).",
      "Carré : P = 4 × côté."
    ],
    "diagnostic": [
      [
        "Périmètre d’un rectangle de 8 cm sur 3 cm (cm)",
        22
      ],
      [
        "Périmètre d’un carré de côté 7 cm (cm)",
        28
      ]
    ],
    "check": [
      [
        "Périmètre d’un triangle de côtés 5, 6, 8 cm (cm)",
        19
      ],
      [
        "Périmètre d’un rectangle de 9 cm sur 4 cm (cm)",
        26
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CE2"
  },
  {
    "id": "aire-rectangle",
    "title": "Aire d'un rectangle et d'un carré",
    "domain": "Géométrie",
    "prereqs": [
      "multiplication"
    ],
    "scenes": [
      "Une aire mesure une surface, pas un contour.",
      "Un rectangle de 6 cm sur 4 cm contient 24 carrés de 1 cm².",
      "Un carré de côté 7 cm a pour aire 7 × 7 = 49 cm²."
    ],
    "diagnostic": [
      [
        "Aire d’un rectangle de 9 cm sur 4 cm (cm²)",
        36
      ],
      [
        "Aire d’un carré de côté 8 cm (cm²)",
        64
      ]
    ],
    "check": [
      [
        "Aire d’un rectangle de 12 cm sur 5 cm (cm²)",
        60
      ],
      [
        "Aire d’un carré de côté 6 cm (cm²)",
        36
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM1"
  },
  {
    "id": "aire-triangle",
    "title": "Aire d'un triangle",
    "domain": "Géométrie",
    "prereqs": [
      "aire-rectangle",
      "division",
      "angle-droit"
    ],
    "scenes": [
      "Choisis une base et sa hauteur perpendiculaire.",
      "Aire = base × hauteur ÷ 2.",
      "Base 9 cm, hauteur 4 cm : aire = 18 cm²."
    ],
    "diagnostic": [
      [
        "Aire : base 10 cm, hauteur 7 cm (cm²)",
        35
      ],
      [
        "Aire : base 12 cm, hauteur 5 cm (cm²)",
        30
      ]
    ],
    "check": [
      [
        "Aire : base 8 cm, hauteur 9 cm (cm²)",
        36
      ],
      [
        "Aire : base 6 cm, hauteur 11 cm (cm²)",
        33
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM2"
  },
  {
    "id": "conversion-aire",
    "title": "Convertir les aires",
    "domain": "Géométrie",
    "prereqs": [
      "conversion-longueur",
      "aire-rectangle"
    ],
    "scenes": [
      "1 m² = 100 cm × 100 cm = 10 000 cm².",
      "1 dm² = 100 cm².",
      "Attention : le facteur de conversion d'une aire est le carré de celui des longueurs."
    ],
    "diagnostic": [
      [
        "2 m² en cm²",
        20000
      ],
      [
        "3 dm² en cm²",
        300
      ]
    ],
    "check": [
      [
        "0,5 m² en cm²",
        5000
      ],
      [
        "600 cm² en dm²",
        6
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM2"
  },
  {
    "id": "triangles",
    "title": "Reconnaître les triangles",
    "domain": "Géométrie",
    "prereqs": [
      "angle-droit",
      "perimetre"
    ],
    "scenes": [
      "Un triangle isocèle a au moins deux côtés égaux.",
      "Un triangle équilatéral a trois côtés égaux.",
      "Dans un triangle rectangle, les côtés de l'angle droit sont perpendiculaires."
    ],
    "diagnostic": [
      [
        "Nombre de côtés d’un triangle équilatéral",
        3
      ],
      [
        "Angle d’un triangle équilatéral (degrés)",
        60
      ]
    ],
    "check": [
      [
        "Somme des angles d’un triangle (degrés)",
        180
      ],
      [
        "Un triangle rectangle a un angle aigu de 35°. Autre angle aigu ?",
        55
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM2"
  },
  {
    "id": "paralleles",
    "title": "Parallélisme et perpendicularité",
    "domain": "Géométrie",
    "prereqs": [
      "angle-droit"
    ],
    "scenes": [
      "Deux droites perpendiculaires forment quatre angles droits.",
      "Deux droites parallèles distinctes ne se coupent pas.",
      "Deux droites perpendiculaires à une même droite sont parallèles."
    ],
    "diagnostic": [
      [
        "Deux droites perpendiculaires forment un angle de combien de degrés ?",
        90
      ],
      [
        "Deux parallèles distinctes ont combien de points communs ?",
        0
      ]
    ],
    "check": [
      [
        "Deux droites sécantes perpendiculaires forment combien d’angles droits ?",
        4
      ],
      [
        "Une droite fait un angle de 90° avec une autre. Sont-elles perpendiculaires ? (oui/non)",
        "oui"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "CM1"
  },
  {
    "id": "produit-en-croix",
    "title": "Égalité de rapports et produit en croix",
    "domain": "Calcul",
    "prereqs": [
      "fraction-equivalente",
      "division"
    ],
    "scenes": [
      "Si a/b = c/d avec b et d non nuls, alors ad = bc.",
      "3/4 = x/12 donne 4x = 36.",
      "On divise par 4 : x = 9."
    ],
    "diagnostic": [
      [
        "x/8 = 3/4 : x ?",
        6
      ],
      [
        "2/5 = x/20 : x ?",
        8
      ]
    ],
    "check": [
      [
        "x/15 = 2/3 : x ?",
        10
      ],
      [
        "4/7 = x/21 : x ?",
        12
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "5e"
  },
  {
    "id": "pourcentages",
    "title": "Pourcentages",
    "domain": "Calcul",
    "prereqs": [
      "proportions",
      "decimal-produit"
    ],
    "scenes": [
      "25 % signifie 25 sur 100, soit 1/4.",
      "20 % de 60 = 60 × 20/100 = 12.",
      "Augmenter 80 de 10 % donne 80 + 8 = 88."
    ],
    "diagnostic": [
      [
        "25 % de 80",
        20
      ],
      [
        "10 % de 150",
        15
      ]
    ],
    "check": [
      [
        "20 % de 90",
        18
      ],
      [
        "Prix 50 € augmenté de 10 % (euros)",
        55
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "5e"
  },
  {
    "id": "hypotenuse",
    "title": "Identifier l'hypoténuse",
    "domain": "Géométrie",
    "prereqs": [
      "angle-droit",
      "triangles"
    ],
    "scenes": [
      "L'hypoténuse est le côté opposé à l'angle droit.",
      "Dans ABC rectangle en B, AC est l'hypoténuse.",
      "C'est le côté le plus long du triangle rectangle."
    ],
    "diagnostic": [
      [
        "Hypoténuse du triangle ABC rectangle en A",
        "BC"
      ],
      [
        "Hypoténuse de DEF rectangle en E",
        "DF"
      ]
    ],
    "check": [
      [
        "Hypoténuse de RST rectangle en T",
        "RS"
      ],
      [
        "Hypoténuse de MNP rectangle en N",
        "MP"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "pythagore-reciproque",
    "title": "Réciproque de Pythagore",
    "domain": "Géométrie",
    "prereqs": [
      "pythagore"
    ],
    "scenes": [
      "Identifie le côté le plus long.",
      "Compare son carré à la somme des carrés des deux autres côtés.",
      "Si les deux résultats sont égaux, le triangle est rectangle d'après la réciproque."
    ],
    "diagnostic": [
      [
        "Triangle de côtés 5, 12, 13 : carré du plus grand côté",
        169
      ],
      [
        "5² + 12² = 13². Le triangle de côtés 5, 12, 13 est-il rectangle ? (oui/non)",
        "oui"
      ]
    ],
    "check": [
      [
        "Triangle de côtés 8, 15, 17 : carré du plus grand côté",
        289
      ],
      [
        "8² + 15² = 17². Quelle propriété prouve que le triangle est rectangle ? (réciproque/contraposée)",
        "réciproque"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "pythagore-contraposee",
    "title": "Contraposée de Pythagore",
    "domain": "Géométrie",
    "prereqs": [
      "pythagore-reciproque"
    ],
    "scenes": [
      "Pour montrer qu'un triangle n'est pas rectangle, compare les carrés.",
      "Avec les côtés 5, 6, 8 : 8² = 64 et 5² + 6² = 61.",
      "Les résultats sont différents : le triangle n'est pas rectangle, par contraposée."
    ],
    "diagnostic": [
      [
        "Triangle de côtés 6, 7, 9 : carré du plus grand côté",
        81
      ],
      [
        "9² ≠ 6² + 7². Le triangle de côtés 6, 7, 9 est-il rectangle ? (oui/non)",
        "non"
      ]
    ],
    "check": [
      [
        "Triangle de côtés 7, 8, 10 : somme des carrés des deux plus petits côtés",
        113
      ],
      [
        "10² ≠ 7² + 8². Quelle propriété prouve que le triangle n’est pas rectangle ? (réciproque/contraposée)",
        "contraposée"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "thales-correspondance",
    "title": "Repérer les côtés correspondants de Thalès",
    "domain": "Géométrie",
    "prereqs": [
      "paralleles",
      "triangles",
      "fraction-equivalente"
    ],
    "scenes": [
      "Dans la configuration A, M, B alignés et A, N, C alignés, avec MN parallèle à BC, compare les deux triangles.",
      "AM correspond à AB, AN à AC et MN à BC.",
      "Les rapports doivent être écrits dans le même ordre."
    ],
    "diagnostic": [
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC], (MN)//(BC). Côté de ABC correspondant à AM",
        "AB"
      ],
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC], (MN)//(BC). Côté de ABC correspondant à MN",
        "BC"
      ]
    ],
    "check": [
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC], (MN)//(BC). Côté de ABC correspondant à AN",
        "AC"
      ],
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC], (MN)//(BC). Côté de AMN correspondant à BC",
        "MN"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "thales-papillon",
    "title": "Configuration en nœud papillon",
    "domain": "Géométrie",
    "prereqs": [
      "thales-correspondance",
      "produit-en-croix"
    ],
    "scenes": [
      "M, A, B sont alignés dans cet ordre sur une droite ; N, A, C sont alignés dans cet ordre sur une autre droite.",
      "Si MN et BC sont parallèles, AM/AB = AN/AC = MN/BC.",
      "La position des triangles de part et d'autre de A ne change pas les rapports."
    ],
    "diagnostic": [
      [
        "M, A, B et N, A, C alignés dans cet ordre sur deux droites distinctes. AM=3, AB=6, AC=10. Avec MN // BC, AN ?",
        5
      ],
      [
        "M, A, B et N, A, C alignés dans cet ordre sur deux droites distinctes. AM=4, AB=12, BC=15. Avec MN // BC, MN ?",
        5
      ]
    ],
    "check": [
      [
        "M, A, B et N, A, C alignés dans cet ordre sur deux droites distinctes. AM=2, AB=8, AC=20. Avec MN // BC, AN ?",
        5
      ],
      [
        "M, A, B et N, A, C alignés dans cet ordre sur deux droites distinctes. AM=6, AB=9, BC=12. Avec MN // BC, MN ?",
        8
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "thales-reciproque",
    "title": "Réciproque de Thalès",
    "domain": "Géométrie",
    "prereqs": [
      "thales",
      "thales-correspondance"
    ],
    "scenes": [
      "Vérifie l'alignement et l'ordre des points sur les deux droites.",
      "Compare AM/AB et AN/AC, par exemple avec les produits en croix.",
      "Si les rapports sont égaux, avec A, M, B et A, N, C alignés dans le même ordre sur deux droites distinctes, alors (MN) et (BC) sont parallèles."
    ],
    "diagnostic": [
      [
        "AM=2, AB=6, AN=3, AC=9. AM × AC ?",
        18
      ],
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC]. AM × AC = AN × AB. Les droites (MN) et (BC) sont-elles parallèles ? (oui/non)",
        "oui"
      ]
    ],
    "check": [
      [
        "AM=4, AB=10, AN=6, AC=15. AN × AB ?",
        60
      ],
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC]. AM/AB = AN/AC. Quelle propriété justifie le parallélisme ? (réciproque/contraposée)",
        "réciproque"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "thales-contraposee",
    "title": "Contraposée de Thalès",
    "domain": "Géométrie",
    "prereqs": [
      "thales-reciproque"
    ],
    "scenes": [
      "Avec les alignements requis, des rapports différents empêchent le parallélisme.",
      "AM=2, AB=6, AN=4, AC=9 : 2 × 9 = 18 ; 4 × 6 = 24.",
      "Les rapports diffèrent, donc MN et BC ne sont pas parallèles."
    ],
    "diagnostic": [
      [
        "AM=3, AB=8, AN=5, AC=12. AM × AC ?",
        36
      ],
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC]. AM/AB ≠ AN/AC. Les droites (MN) et (BC) sont-elles parallèles ? (oui/non)",
        "non"
      ]
    ],
    "check": [
      [
        "AM=4, AB=9, AN=6, AC=12. AN × AB ?",
        54
      ],
      [
        "Dans ABC, M ∈ [AB], N ∈ [AC]. AM/AB ≠ AN/AC. Quelle propriété justifie le non-parallélisme ? (réciproque/contraposée)",
        "contraposée"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "pyramide-vocabulaire",
    "title": "Vocabulaire de la pyramide",
    "domain": "Géométrie",
    "prereqs": [
      "triangles"
    ],
    "scenes": [
      "Une pyramide a une base polygonale et un sommet principal.",
      "Ses faces latérales sont triangulaires.",
      "Sa hauteur est perpendiculaire au plan de la base."
    ],
    "diagnostic": [
      [
        "Nombre de faces latérales d’une pyramide à base carrée",
        4
      ],
      [
        "Nombre total de sommets d’une pyramide à base carrée",
        5
      ]
    ],
    "check": [
      [
        "Nombre de faces latérales d’une pyramide à base triangulaire",
        3
      ],
      [
        "Nombre total de faces d’une pyramide à base pentagonale",
        6
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "pyramide-patron",
    "title": "Patron d'une pyramide",
    "domain": "Géométrie",
    "prereqs": [
      "pyramide-vocabulaire"
    ],
    "scenes": [
      "Le patron est un développement à plat de toutes les faces.",
      "Une pyramide à base carrée a un carré et quatre triangles.",
      "Pour qu'un patron soit correct, les arêtes destinées à se rejoindre doivent avoir la même longueur."
    ],
    "diagnostic": [
      [
        "Nombre de triangles dans un patron de pyramide à base carrée",
        4
      ],
      [
        "Nombre total de faces d’une pyramide à base triangulaire",
        4
      ]
    ],
    "check": [
      [
        "Nombre de triangles pour une base hexagonale",
        6
      ],
      [
        "Nombre total de faces pour une base hexagonale",
        7
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "volume-prisme",
    "title": "Volume d'un prisme et d'un pavé",
    "domain": "Géométrie",
    "prereqs": [
      "aire-rectangle",
      "aire-triangle"
    ],
    "scenes": [
      "Volume d'un prisme droit = aire de base × hauteur.",
      "Pour un pavé droit : longueur × largeur × hauteur.",
      "Les volumes s'expriment en unités cubiques."
    ],
    "diagnostic": [
      [
        "Pavé de 4 cm × 5 cm × 3 cm : volume en cm³",
        60
      ],
      [
        "Prisme : base 15 cm², hauteur 8 cm. Volume en cm³",
        120
      ]
    ],
    "check": [
      [
        "Pavé de 7 cm × 2 cm × 3 cm : volume en cm³",
        42
      ],
      [
        "Prisme : base 18 cm², hauteur 6 cm. Volume en cm³",
        108
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "6e"
  },
  {
    "id": "conversion-volume",
    "title": "Convertir volumes et contenances",
    "domain": "Géométrie",
    "prereqs": [
      "volume-prisme",
      "conversion-longueur"
    ],
    "scenes": [
      "1 dm³ = 1 000 cm³.",
      "1 dm³ = 1 L.",
      "1 m³ = 1 000 L."
    ],
    "diagnostic": [
      [
        "3 dm³ en cm³",
        3000
      ],
      [
        "2,5 m³ en litres",
        2500
      ]
    ],
    "check": [
      [
        "750 cm³ en litres",
        0.75
      ],
      [
        "4,2 dm³ en cm³",
        4200
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "6e"
  },
  {
    "id": "pyramide-hauteur",
    "title": "Retrouver la hauteur d'une pyramide",
    "domain": "Géométrie",
    "prereqs": [
      "volumes",
      "produit-en-croix"
    ],
    "scenes": [
      "V = B × h / 3.",
      "Donc 3V = B × h, et h = 3V/B si B est non nulle.",
      "Avec V = 60 cm³ et B = 20 cm² : h = 9 cm."
    ],
    "diagnostic": [
      [
        "Volume 120 cm³, base 40 cm². Hauteur en cm",
        9
      ],
      [
        "Volume 48 cm³, base 24 cm². Hauteur en cm",
        6
      ]
    ],
    "check": [
      [
        "Volume 90 m³, base 30 m². Hauteur en m",
        9
      ],
      [
        "Volume 72 cm³, base 18 cm². Hauteur en cm",
        12
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "expression",
    "title": "Écrire et évaluer une expression littérale",
    "domain": "Calcul",
    "prereqs": [
      "priorites"
    ],
    "scenes": [
      "Le produit 4 × x s'écrit 4x.",
      "Remplace la lettre par la valeur donnée, avec des parenthèses si nécessaire.",
      "Pour x = −2, 3x + 5 = −6 + 5 = −1."
    ],
    "diagnostic": [
      [
        "2x + 3 pour x = 7",
        17
      ],
      [
        "5x − 2 pour x = −3",
        -17
      ]
    ],
    "check": [
      [
        "4x + 1 pour x = −2",
        -7
      ],
      [
        "3x − 8 pour x = 6",
        10
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "5e"
  },
  {
    "id": "distributivite",
    "title": "Distributivité simple",
    "domain": "Calcul",
    "prereqs": [
      "expression",
      "relatifs-mult"
    ],
    "scenes": [
      "k(a + b) = ka + kb.",
      "3(x − 4) = 3x − 12.",
      "Distribue le facteur à chacun des termes."
    ],
    "diagnostic": [
      [
        "Coefficient de x dans 5(x + 2)",
        5
      ],
      [
        "Terme constant de 4(x − 3)",
        -12
      ]
    ],
    "check": [
      [
        "Coefficient de x dans −2(x + 6)",
        -2
      ],
      [
        "Terme constant de −3(x − 5)",
        15
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "equation",
    "title": "Résoudre une équation du premier degré",
    "domain": "Calcul",
    "prereqs": [
      "expression",
      "relatifs-add",
      "division"
    ],
    "scenes": [
      "Une équation est une égalité à rendre vraie.",
      "Effectue la même opération dans les deux membres.",
      "3x + 7 = 22 : 3x = 15, donc x = 5."
    ],
    "diagnostic": [
      [
        "Solution de 2x + 9 = 23",
        7
      ],
      [
        "Solution de 5x − 3 = 17",
        4
      ]
    ],
    "check": [
      [
        "Solution de 4x + 1 = 25",
        6
      ],
      [
        "Solution de 7x − 4 = 31",
        5
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "4e"
  },
  {
    "id": "double-distributivite",
    "title": "Double distributivité",
    "domain": "Calcul",
    "prereqs": [
      "distributivite"
    ],
    "scenes": [
      "(a + b)(c + d) = ac + ad + bc + bd.",
      "(x + 2)(x + 3) = x² + 3x + 2x + 6.",
      "Réduis : x² + 5x + 6."
    ],
    "diagnostic": [
      [
        "Coefficient de x dans (x + 4)(x + 2)",
        6
      ],
      [
        "Terme constant de (x − 3)(x + 5)",
        -15
      ]
    ],
    "check": [
      [
        "Coefficient de x dans (x − 2)(x + 7)",
        5
      ],
      [
        "Terme constant de (x − 4)(x − 6)",
        24
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "3e"
  },
  {
    "id": "identites",
    "title": "Identités remarquables",
    "domain": "Calcul",
    "prereqs": [
      "double-distributivite",
      "carres"
    ],
    "scenes": [
      "(a + b)² = a² + 2ab + b².",
      "(a − b)² = a² − 2ab + b².",
      "(a + b)(a − b) = a² − b²."
    ],
    "diagnostic": [
      [
        "Coefficient de x dans (x + 3)²",
        6
      ],
      [
        "Terme constant de (x + 5)(x − 5)",
        -25
      ]
    ],
    "check": [
      [
        "Coefficient de x dans (x − 4)²",
        -8
      ],
      [
        "Terme constant de (x − 7)²",
        49
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "3e"
  },
  {
    "id": "trigo-cotes",
    "title": "Côtés opposé et adjacent",
    "domain": "Géométrie",
    "prereqs": [
      "hypotenuse"
    ],
    "scenes": [
      "Dans ABC rectangle en A, BC est l'hypoténuse.",
      "Pour l'angle ABC, AC est le côté opposé et AB le côté adjacent.",
      "Le côté adjacent dépend de l'angle aigu choisi."
    ],
    "diagnostic": [
      [
        "ABC rectangle en A. Côté opposé à l’angle ABC",
        "AC"
      ],
      [
        "ABC rectangle en A. Côté adjacent à l’angle ABC",
        "AB"
      ]
    ],
    "check": [
      [
        "DEF rectangle en D. Côté opposé à l’angle DFE",
        "DE"
      ],
      [
        "DEF rectangle en D. Côté adjacent à l’angle DFE",
        "DF"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "3e"
  },
  {
    "id": "scratch-sequence",
    "title": "Instructions et séquences",
    "domain": "Algorithmique",
    "prereqs": [
      "addition"
    ],
    "scenes": [
      "Un programme exécute ses instructions dans l'ordre.",
      "Avancer de 10 puis de 20 donne un déplacement de 30 si le sens ne change pas.",
      "Une variable peut mémoriser une valeur qui change."
    ],
    "diagnostic": [
      [
        "x vaut 3. Ajouter 5 à x : nouvelle valeur ?",
        8
      ],
      [
        "x vaut 8. Multiplier x par 2 : nouvelle valeur ?",
        16
      ]
    ],
    "check": [
      [
        "x vaut 4. Ajouter 7 puis retirer 2 : résultat ?",
        9
      ],
      [
        "x vaut 5. Multiplier par 3 puis ajouter 1 : résultat ?",
        16
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "6e"
  },
  {
    "id": "scratch-boucles",
    "title": "Boucles et conditions",
    "domain": "Algorithmique",
    "prereqs": [
      "scratch-sequence",
      "multiplication"
    ],
    "scenes": [
      "Répéter 4 fois une instruction signifie l'exécuter quatre fois.",
      "Répéter 5 fois « avancer de 3 » donne 15 pas.",
      "Une condition permet de choisir une instruction selon qu'un test est vrai ou faux."
    ],
    "diagnostic": [
      [
        "Répéter 6 fois avancer de 4 : total des pas ?",
        24
      ],
      [
        "x=7. Si x>5 ajouter 2, sinon retirer 2. x final ?",
        9
      ]
    ],
    "check": [
      [
        "Répéter 8 fois avancer de 3 : total ?",
        24
      ],
      [
        "x=4. Si x>5 ajouter 3, sinon retirer 1. x final ?",
        3
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer",
    "repere": "5e"
  }
];
export const topicMap=Object.fromEntries(topics.map(t=>[t.id,t]));
export const gameTopic={pyramides:'volumes',alchimiste:'priorites',signes:'relatifs',pythagore:'pythagore',thales:'thales',decimaux:'decimaux',fractions:'fractions',scratch:'scratch-boucles',dnb:'pythagore'};
export function correct(value,expected){
 const num=x=>{const s=String(x).trim().replace(/−/g,'-').replace(/[\u00a0\u202f]/g,' ');if(!/^[+-]?(?:\d+|\d{1,3}(?: \d{3})+)(?:[.,]\d+)?$/.test(s))return NaN;return Number(s.replace(/ /g,'').replace(',','.'));};
 if(typeof expected==='number')return Math.abs(num(value)-expected)<1e-8;
 const norm=x=>String(x).trim().normalize('NFKC').toLowerCase().replace(/−/g,'-').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s*\/\s*/g,'/').replace(/\s+/g,' ');
 return !!norm(value)&&norm(value)===norm(expected);
}
export function diagnosticOrder(id,known=new Set()){
 const result=[],seen=new Set();
 function visit(k){if(seen.has(k)||!topicMap[k])return;seen.add(k);for(const pre of topicMap[k].prereqs)visit(pre);if(!known.has(k))result.push(k)}
 visit(id);return result;
}
