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
    "prereqs": [
      "formes"
    ],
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
      "produit-en-croix",
      "angles"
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
    "prereqs": [
      "dizaines"
    ],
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
      "entiers",
      "dizaines"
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
      "multiplication",
      "divisibilite"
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
      "triangles",
      "angles"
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
      "aire-triangle",
      "conversion-longueur"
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
      "priorites",
      "relatifs-comparer"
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
  },
  {
    "id": "comptage",
    "title": "Dénombrer et compléter une suite",
    "domain": "Nombres",
    "repere": "CP",
    "prereqs": [],
    "scenes": [
      "Compter une collection : associe un nombre à chaque objet, une seule fois.",
      "Le dernier nombre prononcé indique la quantité totale.",
      "Dans 8, 9, 10, 11, on ajoute 1 pour avancer."
    ],
    "diagnostic": [
      [
        "Nombre suivant 19",
        20
      ],
      [
        "Nombre manquant : 11, 12, ?, 14",
        13
      ]
    ],
    "check": [
      [
        "Nombre précédent 30",
        29
      ],
      [
        "Nombre manquant : 24, 25, ?, 27",
        26
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "dizaines",
    "title": "Construire les dizaines et unités",
    "domain": "Nombres",
    "repere": "CP",
    "prereqs": [
      "comptage"
    ],
    "scenes": [
      "Dix unités forment une dizaine.",
      "34, c'est 3 dizaines et 4 unités.",
      "6 dizaines et 2 unités donnent 62."
    ],
    "diagnostic": [
      [
        "4 dizaines et 7 unités",
        47
      ],
      [
        "Nombre de dizaines entières dans 58",
        5
      ]
    ],
    "check": [
      [
        "7 dizaines et 3 unités",
        73
      ],
      [
        "Nombre d'unités restantes dans 86 après 8 dizaines",
        6
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "double-moitie",
    "title": "Doubles et moitiés",
    "domain": "Calcul",
    "repere": "CP",
    "prereqs": [
      "addition"
    ],
    "scenes": [
      "Le double de 6 est 6 + 6 = 12.",
      "La moitié de 12 est 6 : partage en deux parts égales.",
      "Double et moitié sont des opérations inverses."
    ],
    "diagnostic": [
      [
        "Double de 8",
        16
      ],
      [
        "Moitié de 14",
        7
      ]
    ],
    "check": [
      [
        "Double de 9",
        18
      ],
      [
        "Moitié de 18",
        9
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "monnaie",
    "title": "Calculer avec des euros et centimes",
    "domain": "Grandeurs et mesures",
    "repere": "CE1",
    "prereqs": [
      "addition"
    ],
    "scenes": [
      "1 € = 100 centimes.",
      "50 centimes + 50 centimes = 1 €.",
      "Pour rendre la monnaie, soustrais le prix de la somme donnée."
    ],
    "diagnostic": [
      [
        "3 € en centimes",
        300
      ],
      [
        "Prix 7 €, paiement 10 € : monnaie en euros",
        3
      ]
    ],
    "check": [
      [
        "2 € et 40 centimes en centimes",
        240
      ],
      [
        "Prix 8 €, paiement 20 € : monnaie en euros",
        12
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "temps",
    "title": "Lire et calculer des durées simples",
    "domain": "Grandeurs et mesures",
    "repere": "CE1",
    "prereqs": [
      "addition"
    ],
    "scenes": [
      "Une heure contient 60 minutes.",
      "Une demi-heure contient 30 minutes.",
      "Pour trouver une durée, compte les minutes entre le début et la fin."
    ],
    "diagnostic": [
      [
        "2 heures en minutes",
        120
      ],
      [
        "De 14 h 10 à 14 h 40 : durée en minutes",
        30
      ]
    ],
    "check": [
      [
        "1 heure et 15 minutes en minutes",
        75
      ],
      [
        "De 9 h 50 à 10 h 20 : durée en minutes",
        30
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "formes",
    "title": "Reconnaître les figures usuelles",
    "domain": "Géométrie",
    "repere": "CP",
    "prereqs": [],
    "scenes": [
      "Un triangle a trois côtés.",
      "Un carré a quatre côtés égaux et quatre angles droits.",
      "Un rectangle a quatre angles droits."
    ],
    "diagnostic": [
      [
        "Nombre de côtés d'un triangle",
        3
      ],
      [
        "Nombre de sommets d'un carré",
        4
      ]
    ],
    "check": [
      [
        "Nombre de côtés d'un rectangle",
        4
      ],
      [
        "Nombre de côtés d'un pentagone",
        5
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "quadrilateres",
    "title": "Propriétés des quadrilatères",
    "domain": "Géométrie",
    "repere": "CE2",
    "prereqs": [
      "formes",
      "angle-droit"
    ],
    "scenes": [
      "Un rectangle possède quatre angles droits.",
      "Un losange possède quatre côtés de même longueur.",
      "Un carré est à la fois un rectangle et un losange."
    ],
    "diagnostic": [
      [
        "Un carré est-il un rectangle ? (oui/non)",
        "oui"
      ],
      [
        "Nombre d'angles droits d'un rectangle",
        4
      ]
    ],
    "check": [
      [
        "Un losange a-t-il toujours quatre angles droits ? (oui/non)",
        "non"
      ],
      [
        "Nombre de côtés égaux d'un losange",
        4
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "masse",
    "title": "Convertir les masses",
    "domain": "Grandeurs et mesures",
    "repere": "CE2",
    "prereqs": [
      "entiers",
      "multiplication"
    ],
    "scenes": [
      "1 kg = 1 000 g.",
      "2 kg et 300 g font 2 300 g.",
      "Convertis dans la même unité avant de calculer."
    ],
    "diagnostic": [
      [
        "4 kg en g",
        4000
      ],
      [
        "2 kg et 80 g en g",
        2080
      ]
    ],
    "check": [
      [
        "5 kg en g",
        5000
      ],
      [
        "3 kg et 250 g en g",
        3250
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "contenance",
    "title": "Convertir les contenances",
    "domain": "Grandeurs et mesures",
    "repere": "CM1",
    "prereqs": [
      "entiers",
      "multiplication"
    ],
    "scenes": [
      "1 L = 100 cL = 1 000 mL.",
      "Une demi-bouteille de 1 L contient 500 mL.",
      "Pour comparer, exprime les contenances dans la même unité."
    ],
    "diagnostic": [
      [
        "3 L en cL",
        300
      ],
      [
        "2 L en mL",
        2000
      ]
    ],
    "check": [
      [
        "4 L et 20 cL en cL",
        420
      ],
      [
        "1 L et 250 mL en mL",
        1250
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "arrondis",
    "title": "Arrondir et estimer",
    "domain": "Nombres",
    "repere": "CM2",
    "prereqs": [
      "decimal-comparer"
    ],
    "scenes": [
      "Arrondir à l'unité : regarde le chiffre des dixièmes.",
      "À partir de 5, augmente d'une unité ; sinon garde l'unité.",
      "Un ordre de grandeur permet de vérifier un résultat."
    ],
    "diagnostic": [
      [
        "Arrondi à l'unité de 7,8",
        8
      ],
      [
        "Arrondi à la dizaine de 63",
        60
      ]
    ],
    "check": [
      [
        "Arrondi au dixième de 4,27",
        4.3
      ],
      [
        "Arrondi à la centaine de 752",
        800
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "decimal-division",
    "title": "Diviser un décimal par un entier",
    "domain": "Calcul",
    "repere": "6e",
    "prereqs": [
      "decimaux",
      "division-euclidienne"
    ],
    "scenes": [
      "Diviser 7,5 par 3 revient à partager 75 dixièmes en trois.",
      "75 ÷ 3 = 25 dixièmes, soit 2,5.",
      "Vérifie par multiplication du quotient par le diviseur."
    ],
    "diagnostic": [
      [
        "8,4 ÷ 4",
        2.1
      ],
      [
        "7,5 ÷ 5",
        1.5
      ]
    ],
    "check": [
      [
        "12,6 ÷ 3",
        4.2
      ],
      [
        "4,8 ÷ 8",
        0.6
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "fraction-decimale",
    "title": "Fractions décimales et écritures à virgule",
    "domain": "Nombres",
    "repere": "CM2",
    "prereqs": [
      "fractions",
      "decimal-position"
    ],
    "scenes": [
      "Une fraction décimale a pour dénominateur 10, 100, 1 000, etc.",
      "7/10 = 0,7 et 37/100 = 0,37.",
      "12,05 = 1 205/100."
    ],
    "diagnostic": [
      [
        "Écriture décimale de 7/100",
        0.07
      ],
      [
        "Numérateur de ?/100 = 2,35",
        235
      ]
    ],
    "check": [
      [
        "Écriture décimale de 84/1000",
        0.084
      ],
      [
        "Numérateur de ?/10 = 6,4",
        64
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "fraction-comparer",
    "title": "Comparer et ranger les fractions",
    "domain": "Nombres",
    "repere": "6e",
    "prereqs": [
      "fraction-equivalente"
    ],
    "scenes": [
      "Avec le même dénominateur positif, compare les numérateurs.",
      "Avec le même numérateur positif, la plus petite part correspond au plus grand dénominateur.",
      "Sinon, utilise un dénominateur commun ou un produit en croix."
    ],
    "diagnostic": [
      [
        "Plus grande fraction : 3/7 ou 5/7 (recopie la fraction)",
        "5/7"
      ],
      [
        "Plus petite fraction : 2/3 ou 2/5 (recopie la fraction)",
        "2/5"
      ]
    ],
    "check": [
      [
        "Plus grande fraction : 3/4 ou 2/3 (recopie la fraction)",
        "3/4"
      ],
      [
        "Plus petite fraction : 5/6 ou 7/9 (recopie la fraction)",
        "7/9"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "divisibilite",
    "title": "Multiples, diviseurs et critères",
    "domain": "Nombres",
    "repere": "6e",
    "prereqs": [
      "division-euclidienne"
    ],
    "scenes": [
      "a est divisible par b si le reste de sa division par b est zéro.",
      "Un entier est divisible par 2 si son dernier chiffre est pair.",
      "Il est divisible par 3 si la somme de ses chiffres est divisible par 3."
    ],
    "diagnostic": [
      [
        "42 est-il divisible par 7 ? (oui/non)",
        "oui"
      ],
      [
        "125 est-il divisible par 3 ? (oui/non)",
        "non"
      ]
    ],
    "check": [
      [
        "84 est-il divisible par 3 ? (oui/non)",
        "oui"
      ],
      [
        "46 est-il un multiple de 5 ? (oui/non)",
        "non"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "premiers",
    "title": "Reconnaître les nombres premiers",
    "domain": "Nombres",
    "repere": "4e",
    "prereqs": [
      "divisibilite"
    ],
    "scenes": [
      "Un nombre premier possède exactement deux diviseurs positifs : 1 et lui-même.",
      "1 n'est pas premier ; 2 est le seul nombre premier pair.",
      "Pour tester 29, cherche les diviseurs premiers ne dépassant pas √29."
    ],
    "diagnostic": [
      [
        "17 est-il premier ? (oui/non)",
        "oui"
      ],
      [
        "21 est-il premier ? (oui/non)",
        "non"
      ]
    ],
    "check": [
      [
        "29 est-il premier ? (oui/non)",
        "oui"
      ],
      [
        "49 est-il premier ? (oui/non)",
        "non"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "facteurs-premiers",
    "title": "Décomposer en facteurs premiers",
    "domain": "Nombres",
    "repere": "4e",
    "prereqs": [
      "premiers",
      "puissances"
    ],
    "scenes": [
      "36 = 2 × 18 = 2 × 2 × 9 = 2² × 3².",
      "Chaque facteur final doit être premier.",
      "La décomposition est unique à l'ordre des facteurs près."
    ],
    "diagnostic": [
      [
        "Exposant de 2 dans la décomposition de 48",
        4
      ],
      [
        "Exposant de 3 dans la décomposition de 45",
        2
      ]
    ],
    "check": [
      [
        "Exposant de 5 dans la décomposition de 100",
        2
      ],
      [
        "Exposant de 2 dans la décomposition de 72",
        3
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "pgcd",
    "title": "Simplifier une fraction avec les diviseurs",
    "domain": "Nombres",
    "repere": "3e",
    "prereqs": [
      "facteurs-premiers",
      "fraction-equivalente"
    ],
    "scenes": [
      "Le PGCD est le plus grand diviseur commun à deux entiers positifs.",
      "Pour 24 et 36, le PGCD vaut 12.",
      "24/36 = (24÷12)/(36÷12) = 2/3."
    ],
    "diagnostic": [
      [
        "PGCD de 18 et 24",
        6
      ],
      [
        "Fraction irréductible égale à 18/24",
        "3/4"
      ]
    ],
    "check": [
      [
        "PGCD de 35 et 49",
        7
      ],
      [
        "Fraction irréductible égale à 35/49",
        "5/7"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "puissances-negatives",
    "title": "Puissances d'exposants négatifs",
    "domain": "Calcul",
    "repere": "4e",
    "prereqs": [
      "puissances",
      "fraction-div"
    ],
    "scenes": [
      "Pour a non nul, a⁻ⁿ = 1/aⁿ.",
      "10⁻² = 1/100 = 0,01.",
      "2⁻³ = 1/8."
    ],
    "diagnostic": [
      [
        "Écriture décimale de 10⁻³",
        0.001
      ],
      [
        "Fraction irréductible égale à 3⁻²",
        "1/9"
      ]
    ],
    "check": [
      [
        "Écriture décimale de 10⁻⁴",
        0.0001
      ],
      [
        "Fraction irréductible égale à 2⁻⁴",
        "1/16"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "notation-scientifique",
    "title": "Écriture scientifique",
    "domain": "Calcul",
    "repere": "4e",
    "prereqs": [
      "puissances-negatives",
      "decimal-produit"
    ],
    "scenes": [
      "Un nombre positif s'écrit a × 10ⁿ avec 1 ≤ a < 10.",
      "45 000 = 4,5 × 10⁴.",
      "0,00072 = 7,2 × 10⁻⁴."
    ],
    "diagnostic": [
      [
        "Exposant de 10 dans l'écriture scientifique de 82 000",
        4
      ],
      [
        "Coefficient a de l'écriture scientifique de 0,00036",
        3.6
      ]
    ],
    "check": [
      [
        "Exposant de 10 dans l'écriture scientifique de 0,00009",
        -5
      ],
      [
        "Coefficient a de l'écriture scientifique de 510 000",
        5.1
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "relatifs-comparer",
    "title": "Comparer les nombres relatifs",
    "domain": "Nombres",
    "repere": "5e",
    "prereqs": [
      "droite-graduee"
    ],
    "scenes": [
      "Sur une droite graduée, le nombre le plus à droite est le plus grand.",
      "Tout nombre négatif est inférieur à zéro.",
      "Parmi deux négatifs, celui le plus proche de zéro est le plus grand."
    ],
    "diagnostic": [
      [
        "Plus grand : −8 ou −3 ?",
        -3
      ],
      [
        "Plus petit : −2 ou 1 ?",
        -2
      ]
    ],
    "check": [
      [
        "Plus grand : −4,5 ou −4,2 ?",
        -4.2
      ],
      [
        "Plus petit : 0 ou −7 ?",
        -7
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "angles",
    "title": "Mesurer et comparer des angles",
    "domain": "Géométrie",
    "repere": "6e",
    "prereqs": [
      "angle-droit"
    ],
    "scenes": [
      "Un angle aigu mesure moins de 90°.",
      "Un angle obtus mesure entre 90° et 180°, bornes exclues.",
      "Pour mesurer un angle au rapporteur, place le centre au sommet et aligne le zéro sur un côté."
    ],
    "diagnostic": [
      [
        "Un angle de 72° est-il aigu ? (oui/non)",
        "oui"
      ],
      [
        "Un angle de 120° est-il obtus ? (oui/non)",
        "oui"
      ]
    ],
    "check": [
      [
        "Mesure d'un angle plat en degrés",
        180
      ],
      [
        "Un angle de 90° est-il obtus ? (oui/non)",
        "non"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "angles-triangle",
    "title": "Somme des angles d'un triangle",
    "domain": "Géométrie",
    "repere": "5e",
    "prereqs": [
      "triangles",
      "angles"
    ],
    "scenes": [
      "La somme des trois angles d'un triangle vaut 180°.",
      "Si deux angles mesurent 40° et 65°, le troisième vaut 75°.",
      "Dans un triangle isocèle, les angles à la base ont la même mesure."
    ],
    "diagnostic": [
      [
        "Angles 35° et 75° : troisième angle en degrés",
        70
      ],
      [
        "Triangle isocèle : angle au sommet principal 50°. Angle à la base ?",
        65
      ]
    ],
    "check": [
      [
        "Angles 60° et 48° : troisième angle en degrés",
        72
      ],
      [
        "Triangle rectangle : angle aigu 27°. Autre angle aigu ?",
        63
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "inegalite-triangulaire",
    "title": "Construire un triangle : inégalité triangulaire",
    "domain": "Géométrie",
    "repere": "5e",
    "prereqs": [
      "triangles"
    ],
    "scenes": [
      "Pour trois longueurs positives, compare la plus grande à la somme des deux autres.",
      "Un vrai triangle exige une somme strictement supérieure au plus grand côté.",
      "En cas d'égalité, les trois points sont alignés."
    ],
    "diagnostic": [
      [
        "Côtés 3, 4, 8 : triangle non aplati possible ? (oui/non)",
        "non"
      ],
      [
        "Côtés 5, 6, 8 : triangle non aplati possible ? (oui/non)",
        "oui"
      ]
    ],
    "check": [
      [
        "Côtés 4, 6, 10 : triangle non aplati possible ? (oui/non)",
        "non"
      ],
      [
        "Côtés 7, 9, 12 : triangle non aplati possible ? (oui/non)",
        "oui"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "cercle",
    "title": "Rayon, diamètre et cercle",
    "domain": "Géométrie",
    "repere": "6e",
    "prereqs": [
      "formes",
      "multiplication"
    ],
    "scenes": [
      "Tous les points du cercle sont à la même distance du centre.",
      "Le rayon relie le centre à un point du cercle.",
      "Le diamètre vaut deux fois le rayon."
    ],
    "diagnostic": [
      [
        "Rayon 4 cm : diamètre en cm",
        8
      ],
      [
        "Diamètre 18 cm : rayon en cm",
        9
      ]
    ],
    "check": [
      [
        "Rayon 6,5 cm : diamètre en cm",
        13
      ],
      [
        "Diamètre 25 cm : rayon en cm",
        12.5
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "disque",
    "title": "Périmètre du cercle et aire du disque",
    "domain": "Géométrie",
    "repere": "6e",
    "prereqs": [
      "cercle",
      "carres"
    ],
    "scenes": [
      "Périmètre du cercle : P = 2πr.",
      "Aire du disque : A = πr².",
      "Une longueur et une aire ne s'expriment pas dans la même unité."
    ],
    "diagnostic": [
      [
        "Rayon 5 cm : coefficient de π dans le périmètre",
        10
      ],
      [
        "Rayon 5 cm : coefficient de π dans l'aire",
        25
      ]
    ],
    "check": [
      [
        "Diamètre 14 cm : coefficient de π dans le périmètre",
        14
      ],
      [
        "Rayon 3 cm : coefficient de π dans l'aire",
        9
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "symetrie-axiale",
    "title": "Symétrie axiale",
    "domain": "Géométrie",
    "repere": "6e",
    "prereqs": [
      "paralleles",
      "formes"
    ],
    "scenes": [
      "L'axe est la médiatrice du segment joignant un point à son image si le point est hors de l'axe.",
      "Un point de l'axe est sa propre image.",
      "La symétrie conserve les longueurs et les angles."
    ],
    "diagnostic": [
      [
        "A est à 3 cm de l'axe. Distance de A à son image en cm ?",
        6
      ],
      [
        "Un point sur l'axe reste-t-il fixe ? (oui/non)",
        "oui"
      ]
    ],
    "check": [
      [
        "B est à 7 cm de l'axe. Distance de B à son image en cm ?",
        14
      ],
      [
        "Un segment de 8 cm a une image de quelle longueur (cm) ?",
        8
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "symetrie-centrale",
    "title": "Symétrie centrale",
    "domain": "Géométrie",
    "repere": "5e",
    "prereqs": [
      "symetrie-axiale"
    ],
    "scenes": [
      "O est le milieu du segment joignant un point A à son image A'.",
      "La symétrie centrale correspond à un demi-tour autour de O.",
      "Elle conserve longueurs, angles et parallélisme."
    ],
    "diagnostic": [
      [
        "OA = 5 cm. AA' en cm ?",
        10
      ],
      [
        "Angle de rotation d'un demi-tour en degrés",
        180
      ]
    ],
    "check": [
      [
        "OB = 8 cm. BB' en cm ?",
        16
      ],
      [
        "Le centre O reste-t-il fixe ? (oui/non)",
        "oui"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "reperage-plan",
    "title": "Coordonnées dans un repère",
    "domain": "Géométrie",
    "repere": "5e",
    "prereqs": [
      "droite-graduee",
      "relatifs-comparer"
    ],
    "scenes": [
      "Un point se note A(x ; y).",
      "x est l'abscisse horizontale et y l'ordonnée verticale.",
      "Sur l'axe des abscisses, l'ordonnée est nulle."
    ],
    "diagnostic": [
      [
        "Abscisse de A(−3 ; 5)",
        -3
      ],
      [
        "Ordonnée de B(7 ; −2)",
        -2
      ]
    ],
    "check": [
      [
        "Abscisse de C(4 ; −6)",
        4
      ],
      [
        "Ordonnée de D situé sur l'axe des abscisses",
        0
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "parallelogramme",
    "title": "Propriétés et aire du parallélogramme",
    "domain": "Géométrie",
    "repere": "5e",
    "prereqs": [
      "quadrilateres",
      "paralleles",
      "aire-rectangle"
    ],
    "scenes": [
      "Un parallélogramme a ses côtés opposés parallèles.",
      "Ses diagonales se coupent en leur milieu.",
      "Aire = longueur d'une base × hauteur correspondante."
    ],
    "diagnostic": [
      [
        "Base 9 cm, hauteur 4 cm : aire en cm²",
        36
      ],
      [
        "Diagonale AC = 12 cm, O son milieu : AO en cm",
        6
      ]
    ],
    "check": [
      [
        "Base 7 cm, hauteur 6 cm : aire en cm²",
        42
      ],
      [
        "Diagonale BD = 18 cm : distance de B au centre en cm",
        9
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "cylindre",
    "title": "Volume du cylindre",
    "domain": "Géométrie",
    "repere": "5e",
    "prereqs": [
      "disque",
      "volume-prisme"
    ],
    "scenes": [
      "La base d'un cylindre de révolution est un disque.",
      "Son aire de base est πr².",
      "Le volume est V = πr²h."
    ],
    "diagnostic": [
      [
        "Rayon 3 cm, hauteur 5 cm : coefficient de π dans V",
        45
      ],
      [
        "Rayon 2 cm, hauteur 8 cm : coefficient de π dans V",
        32
      ]
    ],
    "check": [
      [
        "Rayon 4 cm, hauteur 3 cm : coefficient de π dans V",
        48
      ],
      [
        "Diamètre 10 cm, hauteur 2 cm : coefficient de π dans V",
        50
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "cone",
    "title": "Volume d'un cône",
    "domain": "Géométrie",
    "repere": "4e",
    "prereqs": [
      "cylindre",
      "volumes"
    ],
    "scenes": [
      "La base d'un cône de révolution est un disque.",
      "Le volume est V = πr²h/3.",
      "À base et hauteur égales, le cône a un tiers du volume du cylindre."
    ],
    "diagnostic": [
      [
        "Rayon 3 cm, hauteur 6 cm : coefficient de π dans V",
        18
      ],
      [
        "Rayon 4 cm, hauteur 9 cm : coefficient de π dans V",
        48
      ]
    ],
    "check": [
      [
        "Rayon 2 cm, hauteur 12 cm : coefficient de π dans V",
        16
      ],
      [
        "Diamètre 10 cm, hauteur 3 cm : coefficient de π dans V",
        25
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "sphere-boule",
    "title": "Aire d'une sphère et volume d'une boule",
    "domain": "Géométrie",
    "repere": "3e",
    "prereqs": [
      "disque",
      "puissances",
      "fraction-mult"
    ],
    "scenes": [
      "Une sphère est une surface ; une boule comprend son intérieur.",
      "Aire de la sphère : A = 4πr².",
      "Volume de la boule : V = 4πr³/3."
    ],
    "diagnostic": [
      [
        "Rayon 3 cm : coefficient de π dans l'aire",
        36
      ],
      [
        "Rayon 3 cm : coefficient de π dans le volume",
        36
      ]
    ],
    "check": [
      [
        "Rayon 6 cm : coefficient de π dans l'aire",
        144
      ],
      [
        "Rayon 6 cm : coefficient de π dans le volume",
        288
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "translations",
    "title": "Translations",
    "domain": "Géométrie",
    "repere": "4e",
    "prereqs": [
      "reperage-plan",
      "paralleles"
    ],
    "scenes": [
      "Une translation déplace tous les points dans la même direction, le même sens et de la même distance.",
      "Elle conserve longueurs et angles.",
      "Dans un repère, ajoute le même déplacement aux coordonnées."
    ],
    "diagnostic": [
      [
        "A(2 ; 3), translation de 4 vers la droite : nouvelle abscisse",
        6
      ],
      [
        "A(2 ; 3), translation de 5 vers le bas : nouvelle ordonnée",
        -2
      ]
    ],
    "check": [
      [
        "B(−2 ; 1), déplacement de 3 vers la gauche : abscisse",
        -5
      ],
      [
        "B(−2 ; 1), déplacement de 6 vers le haut : ordonnée",
        7
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "rotations",
    "title": "Rotations autour d'un point",
    "domain": "Géométrie",
    "repere": "3e",
    "prereqs": [
      "angles",
      "cercle",
      "symetrie-centrale"
    ],
    "scenes": [
      "Une rotation est déterminée par un centre, un angle et un sens.",
      "Un point et son image sont à la même distance du centre.",
      "Une rotation de 180° est une symétrie centrale."
    ],
    "diagnostic": [
      [
        "OA = 7 cm. Distance du centre à l'image de A en cm ?",
        7
      ],
      [
        "Rotation de 180° : est-ce une symétrie centrale ? (oui/non)",
        "oui"
      ]
    ],
    "check": [
      [
        "Rotation de 360° : l'image est-elle le point initial ? (oui/non)",
        "oui"
      ],
      [
        "OB = 4 cm. Distance du centre à l'image en cm ?",
        4
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "homothetie",
    "title": "Homothéties et agrandissements",
    "domain": "Géométrie",
    "repere": "3e",
    "prereqs": [
      "proportions",
      "thales"
    ],
    "scenes": [
      "Une homothétie de rapport k multiplie les longueurs par |k|.",
      "Pour k positif, les points et leurs images sont du même côté du centre.",
      "Pour k négatif, ils sont de part et d'autre du centre."
    ],
    "diagnostic": [
      [
        "Longueur 7 cm, rapport 3 : image en cm",
        21
      ],
      [
        "Longueur 12 cm, rapport −0,5 : image en cm",
        6
      ]
    ],
    "check": [
      [
        "Longueur 5 cm, rapport −2 : image en cm",
        10
      ],
      [
        "Longueur 20 cm, rapport 0,25 : image en cm",
        5
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "agrandissement-aires-volumes",
    "title": "Effets d'un agrandissement sur les aires et volumes",
    "domain": "Géométrie",
    "repere": "3e",
    "prereqs": [
      "homothetie",
      "puissances",
      "volume-prisme"
    ],
    "scenes": [
      "Quand les longueurs sont multipliées par k positif, les aires sont multipliées par k².",
      "Les volumes sont multipliés par k³.",
      "Doubler les dimensions multiplie les aires par 4 et les volumes par 8."
    ],
    "diagnostic": [
      [
        "Longueurs ×3 : coefficient des aires",
        9
      ],
      [
        "Longueurs ×3 : coefficient des volumes",
        27
      ]
    ],
    "check": [
      [
        "Longueurs ×0,5 : coefficient des aires",
        0.25
      ],
      [
        "Longueurs ×2 : coefficient des volumes",
        8
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "vitesse",
    "title": "Vitesse, distance et durée",
    "domain": "Grandeurs et mesures",
    "repere": "4e",
    "prereqs": [
      "proportions",
      "temps",
      "decimal-division"
    ],
    "scenes": [
      "Pour une vitesse constante, v = d/t.",
      "Avec v en km/h et t en h, d = v × t en km.",
      "Pour trouver la durée, calcule t = d/v."
    ],
    "diagnostic": [
      [
        "120 km en 2 h : vitesse en km/h",
        60
      ],
      [
        "80 km/h pendant 3 h : distance en km",
        240
      ]
    ],
    "check": [
      [
        "150 km en 2,5 h : vitesse en km/h",
        60
      ],
      [
        "90 km à 60 km/h : durée en h",
        1.5
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "echelles",
    "title": "Échelles et plans",
    "domain": "Grandeurs et mesures",
    "repere": "5e",
    "prereqs": [
      "proportions",
      "conversion-longueur"
    ],
    "scenes": [
      "Une échelle 1/100 signifie 1 cm sur le plan pour 100 cm en réalité.",
      "Utilise des unités identiques pour le rapport.",
      "Convertis ensuite dans l'unité demandée."
    ],
    "diagnostic": [
      [
        "Échelle 1/200, plan 4 cm : réalité en m",
        8
      ],
      [
        "Échelle 1/1000, plan 3 cm : réalité en m",
        30
      ]
    ],
    "check": [
      [
        "Échelle 1/500, réalité 20 m : plan en cm",
        4
      ],
      [
        "Échelle 1/2000, plan 6 cm : réalité en m",
        120
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "pourcentages-evolution",
    "title": "Augmentations et réductions en pourcentage",
    "domain": "Calcul",
    "repere": "3e",
    "prereqs": [
      "pourcentages"
    ],
    "scenes": [
      "Augmenter de t % revient à multiplier par 1 + t/100.",
      "Diminuer de t % revient à multiplier par 1 − t/100.",
      "Une hausse de 20 % suivie d'une baisse de 20 % ne s'annule pas."
    ],
    "diagnostic": [
      [
        "80 € augmenté de 25 % : prix en euros",
        100
      ],
      [
        "120 € réduit de 15 % : prix en euros",
        102
      ]
    ],
    "check": [
      [
        "200 € réduit de 30 % : prix en euros",
        140
      ],
      [
        "100 € augmenté de 10 % puis réduit de 10 % : prix en euros",
        99
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "statistiques-effectif",
    "title": "Effectifs et fréquences",
    "domain": "Données et probabilités",
    "repere": "6e",
    "prereqs": [
      "addition",
      "fractions"
    ],
    "scenes": [
      "L'effectif d'une valeur est son nombre d'apparitions.",
      "L'effectif total est le nombre total de données.",
      "La fréquence est l'effectif de la valeur divisé par l'effectif total."
    ],
    "diagnostic": [
      [
        "Effectifs 4, 7, 9 : total",
        20
      ],
      [
        "5 élèves sur 20 : fréquence en fraction irréductible",
        "1/4"
      ]
    ],
    "check": [
      [
        "Effectifs 3, 12, 5 : total",
        20
      ],
      [
        "8 élèves sur 20 : fréquence en fraction irréductible",
        "2/5"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "moyenne",
    "title": "Moyenne simple et pondérée",
    "domain": "Données et probabilités",
    "repere": "5e",
    "prereqs": [
      "statistiques-effectif",
      "decimal-division"
    ],
    "scenes": [
      "La moyenne simple est la somme des valeurs divisée par leur nombre.",
      "Avec effectifs : somme des produits valeur × effectif divisée par l'effectif total.",
      "La moyenne est comprise entre la plus petite et la plus grande valeur."
    ],
    "diagnostic": [
      [
        "Moyenne de 8, 12 et 16",
        12
      ],
      [
        "Deux notes de 10 et une de 16 : moyenne",
        12
      ]
    ],
    "check": [
      [
        "Moyenne de 5, 7, 12 et 16",
        10
      ],
      [
        "Trois notes de 8 et une de 16 : moyenne",
        10
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "mediane",
    "title": "Médiane et étendue",
    "domain": "Données et probabilités",
    "repere": "4e",
    "prereqs": [
      "statistiques-effectif",
      "decimal-comparer"
    ],
    "scenes": [
      "Range d'abord les valeurs dans l'ordre croissant.",
      "Pour un effectif impair, prends la valeur centrale ; pour un effectif pair, la moyenne des deux centrales convient.",
      "L'étendue est la différence entre le maximum et le minimum."
    ],
    "diagnostic": [
      [
        "Médiane de 3, 9, 5, 7, 1",
        5
      ],
      [
        "Étendue de 3, 9, 5, 7, 1",
        8
      ]
    ],
    "check": [
      [
        "Médiane de 2, 4, 8, 10",
        6
      ],
      [
        "Étendue de 4, 12, 8, 20",
        16
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "diagrammes",
    "title": "Lire tableaux et diagrammes",
    "domain": "Données et probabilités",
    "repere": "6e",
    "prereqs": [
      "statistiques-effectif",
      "proportions"
    ],
    "scenes": [
      "Dans un diagramme en bâtons, la hauteur représente l'effectif ou la fréquence.",
      "Un diagramme circulaire représente le total par 360°.",
      "Une moitié correspond à 180° et un quart à 90°."
    ],
    "diagnostic": [
      [
        "Un quart des données : angle du secteur en degrés",
        90
      ],
      [
        "Bâtons d'effectifs 5, 8, 2 : total",
        15
      ]
    ],
    "check": [
      [
        "Un tiers des données : angle du secteur en degrés",
        120
      ],
      [
        "Bâtons d'effectifs 6, 9, 3 : total",
        18
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "probabilites",
    "title": "Probabilités en situation équiprobable",
    "domain": "Données et probabilités",
    "repere": "5e",
    "prereqs": [
      "fractions",
      "fraction-equivalente"
    ],
    "scenes": [
      "Un événement impossible a une probabilité 0 ; un événement certain a une probabilité 1.",
      "Si les issues sont équiprobables, P = nombre d'issues favorables / nombre d'issues possibles.",
      "Les probabilités sont comprises entre 0 et 1."
    ],
    "diagnostic": [
      [
        "Dé équilibré : probabilité d'obtenir un 6 (fraction irréductible)",
        "1/6"
      ],
      [
        "Dé équilibré : probabilité d'obtenir un nombre pair (fraction irréductible)",
        "1/2"
      ]
    ],
    "check": [
      [
        "Urne : 3 boules rouges, 5 bleues, tirage uniforme. P(rouge) irréductible",
        "3/8"
      ],
      [
        "Dé équilibré : P(nombre supérieur à 4), fraction irréductible",
        "1/3"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "evenement-contraire",
    "title": "Événement contraire",
    "domain": "Données et probabilités",
    "repere": "4e",
    "prereqs": [
      "probabilites",
      "fraction-add"
    ],
    "scenes": [
      "L'événement contraire de A se réalise exactement lorsque A ne se réalise pas.",
      "P(non A) = 1 − P(A).",
      "Si P(A) = 3/10, alors P(non A) = 7/10."
    ],
    "diagnostic": [
      [
        "P(A)=0,3. P(non A) en décimal",
        0.7
      ],
      [
        "P(A)=1/4. P(non A) irréductible",
        "3/4"
      ]
    ],
    "check": [
      [
        "P(A)=0,65. P(non A) en décimal",
        0.35
      ],
      [
        "P(A)=2/5. P(non A) irréductible",
        "3/5"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "probabilites-arbre",
    "title": "Expériences aléatoires successives",
    "domain": "Données et probabilités",
    "repere": "3e",
    "prereqs": [
      "probabilites",
      "fraction-mult"
    ],
    "scenes": [
      "Un arbre de probabilités décrit les étapes d'une expérience.",
      "Pour un chemin, multiplie les probabilités des branches, conditionnelles si nécessaire.",
      "Pour des chemins incompatibles donnant le même événement, additionne leurs probabilités."
    ],
    "diagnostic": [
      [
        "Deux pièces équilibrées lancées indépendamment : P(deux piles) irréductible",
        "1/4"
      ],
      [
        "Deux dés équilibrés indépendants : P(deux 6) irréductible",
        "1/36"
      ]
    ],
    "check": [
      [
        "Pièce et dé équilibrés indépendants : P(pile et 6) irréductible",
        "1/12"
      ],
      [
        "Deux pièces équilibrées indépendantes : P(exactement une pile) irréductible",
        "1/2"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "reduire",
    "title": "Réduire une expression littérale",
    "domain": "Calcul",
    "repere": "5e",
    "prereqs": [
      "expression",
      "relatifs-add"
    ],
    "scenes": [
      "3x + 5x = 8x : additionne les coefficients des termes semblables.",
      "3x + 5 ne se réduit pas en 8x.",
      "Regroupe séparément les termes en x et les nombres."
    ],
    "diagnostic": [
      [
        "Coefficient de x dans 7x − 3x",
        4
      ],
      [
        "Terme constant de 4x + 7 − 2",
        5
      ]
    ],
    "check": [
      [
        "Coefficient de x dans −2x + 9x",
        7
      ],
      [
        "Terme constant de 8x − 6 + 2",
        -4
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "factoriser",
    "title": "Factoriser par un facteur commun",
    "domain": "Calcul",
    "repere": "3e",
    "prereqs": [
      "distributivite",
      "reduire"
    ],
    "scenes": [
      "Factoriser, c'est transformer une somme en produit.",
      "6x + 9 = 3(2x + 3).",
      "x² + 4x = x(x + 4)."
    ],
    "diagnostic": [
      [
        "Dans 8x + 12 = 4(ax + b), valeur de a",
        2
      ],
      [
        "Dans x² + 7x = x(x + b), valeur de b",
        7
      ]
    ],
    "check": [
      [
        "Dans 15x − 10 = 5(ax + b), valeur de a",
        3
      ],
      [
        "Dans x² − 6x = x(x + b), valeur de b",
        -6
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "produit-nul",
    "title": "Équations produits nuls",
    "domain": "Calcul",
    "repere": "3e",
    "prereqs": [
      "factoriser",
      "equation"
    ],
    "scenes": [
      "Un produit de deux nombres est nul si au moins un facteur est nul.",
      "(x−3)(x+2)=0 donne x=3 ou x=−2.",
      "Résous séparément les deux équations et réunis les solutions."
    ],
    "diagnostic": [
      [
        "Solution positive de (x−4)(x+5)=0",
        4
      ],
      [
        "Solution négative de (x−4)(x+5)=0",
        -5
      ]
    ],
    "check": [
      [
        "Solution positive de (2x−6)(x+8)=0",
        3
      ],
      [
        "Solution négative de (2x−6)(x+8)=0",
        -8
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "fonctions",
    "title": "Images et antécédents",
    "domain": "Calcul",
    "repere": "3e",
    "prereqs": [
      "expression",
      "equation"
    ],
    "scenes": [
      "Une fonction associe à chaque nombre de son domaine une unique image.",
      "Si f(x)=2x+3, l'image de 4 est f(4)=11.",
      "Un antécédent de 11 vérifie f(x)=11."
    ],
    "diagnostic": [
      [
        "f(x)=3x−2 : image de 5",
        13
      ],
      [
        "f(x)=2x+1 : antécédent de 9",
        4
      ]
    ],
    "check": [
      [
        "g(x)=4x+2 : image de −3",
        -10
      ],
      [
        "g(x)=5x−1 : antécédent de 14",
        3
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "fonction-lineaire",
    "title": "Fonction linéaire et proportionnalité",
    "domain": "Calcul",
    "repere": "3e",
    "prereqs": [
      "fonctions",
      "proportions"
    ],
    "scenes": [
      "Une fonction linéaire est de la forme f(x)=ax.",
      "Sa représentation graphique est une droite passant par l'origine.",
      "Le coefficient a est le coefficient de proportionnalité."
    ],
    "diagnostic": [
      [
        "f(x)=4x : image de 7",
        28
      ],
      [
        "f(x)=ax et f(3)=15 : coefficient a",
        5
      ]
    ],
    "check": [
      [
        "g(x)=−2x : image de 6",
        -12
      ],
      [
        "g(x)=ax et g(4)=10 : coefficient a",
        2.5
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "fonction-affine",
    "title": "Fonction affine",
    "domain": "Calcul",
    "repere": "3e",
    "prereqs": [
      "fonctions",
      "fonction-lineaire"
    ],
    "scenes": [
      "Une fonction affine est de la forme f(x)=ax+b.",
      "Sa représentation est une droite de coefficient directeur a et d'ordonnée à l'origine b.",
      "Pour deux abscisses distinctes, a = variation des images / variation des abscisses."
    ],
    "diagnostic": [
      [
        "f(x)=3x+5 : ordonnée à l'origine",
        5
      ],
      [
        "f(2)=7 et f(5)=16 : coefficient directeur",
        3
      ]
    ],
    "check": [
      [
        "g(x)=−4x+2 : coefficient directeur",
        -4
      ],
      [
        "g(1)=5 et g(3)=9 : coefficient directeur",
        2
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "trigo-longueurs",
    "title": "Calculer une longueur par trigonométrie",
    "domain": "Géométrie",
    "repere": "3e",
    "prereqs": [
      "trigo",
      "produit-en-croix",
      "arrondis"
    ],
    "scenes": [
      "Précise le triangle rectangle et l'angle choisi.",
      "Choisis la formule en fonction des côtés connus et cherchés.",
      "Si cos(angle)=adjacent/hypoténuse, alors adjacent=hypoténuse × cos(angle)."
    ],
    "diagnostic": [
      [
        "Hypoténuse 10 cm, cos(angle)=0,8 : adjacent en cm",
        8
      ],
      [
        "Adjacent 6 cm, cos(angle)=0,75 : hypoténuse en cm",
        8
      ]
    ],
    "check": [
      [
        "Hypoténuse 15 cm, sin(angle)=0,6 : opposé en cm",
        9
      ],
      [
        "Adjacent 12 cm, tan(angle)=0,5 : opposé en cm",
        6
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "trigo-angles",
    "title": "Calculer un angle par trigonométrie",
    "domain": "Géométrie",
    "repere": "3e",
    "prereqs": [
      "trigo-longueurs"
    ],
    "scenes": [
      "Commence par le rapport de deux longueurs.",
      "Utilise la fonction inverse cos⁻¹, sin⁻¹ ou tan⁻¹ de la calculatrice.",
      "Vérifie que la calculatrice est en degrés."
    ],
    "diagnostic": [
      [
        "Angle aigu dont le cosinus vaut 0,5 (degrés)",
        60
      ],
      [
        "Angle aigu dont le sinus vaut 0,5 (degrés)",
        30
      ]
    ],
    "check": [
      [
        "Angle aigu dont la tangente vaut 1 (degrés)",
        45
      ],
      [
        "Angle aigu dont le cosinus vaut √2/2 (degrés)",
        45
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "scratch-variables",
    "title": "Variables et programmes de calcul",
    "domain": "Algorithmique",
    "repere": "4e",
    "prereqs": [
      "scratch-boucles",
      "expression"
    ],
    "scenes": [
      "Une variable contient une valeur qui peut changer.",
      "Mettre x à x+3 remplace x par son ancienne valeur augmentée de 3.",
      "Dans une boucle, la variable évolue à chaque répétition."
    ],
    "diagnostic": [
      [
        "x=2 ; répéter 4 fois ajouter 3 à x : x final",
        14
      ],
      [
        "x=5 ; mettre x à 2x puis ajouter 1 : x final",
        11
      ]
    ],
    "check": [
      [
        "x=10 ; répéter 3 fois retirer 2 : x final",
        4
      ],
      [
        "x=3 ; répéter 2 fois doubler x : x final",
        12
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
  },
  {
    "id": "tableur",
    "title": "Formules et références dans un tableur",
    "domain": "Algorithmique",
    "repere": "4e",
    "prereqs": [
      "expression",
      "statistiques-effectif"
    ],
    "scenes": [
      "Une formule de tableur commence par =.",
      "A1 et B1 désignent deux cellules ; =A1+B1 additionne leurs valeurs.",
      "En recopiant une formule vers le bas, les références relatives s'adaptent."
    ],
    "diagnostic": [
      [
        "A1=7 et B1=12 : valeur de =A1+B1",
        19
      ],
      [
        "A2=6 et B2=4 : valeur de =A2*B2",
        24
      ]
    ],
    "check": [
      [
        "A3=15 et B3=3 : valeur de =A3/B3",
        5
      ],
      [
        "Formule =A1+B1 recopiée une ligne vers le bas (écris la formule)",
        "=A2+B2"
      ]
    ],
    "videoId": null,
    "videoStatus": "a_preparer"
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
