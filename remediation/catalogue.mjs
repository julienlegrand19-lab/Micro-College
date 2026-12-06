// Ressources pédagogiques locales, sans connexion ni validation de compétences.
export const channel='https://www.youtube.com/@julienlegrand8847';
export const topics=[
  {
    "id": "addition",
    "title": "Addition et soustraction",
    "domain": "Nombres",
    "prereqs": [],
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
    "videoId": null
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
    "videoId": null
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
    "videoId": null
  },
  {
    "id": "decimaux",
    "title": "Numération décimale",
    "domain": "Nombres",
    "prereqs": [
      "addition"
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
    "videoId": null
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
    "videoId": null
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
        "Nombre de côtés d’un triangle",
        3
      ]
    ],
    "videoId": null
  },
  {
    "id": "aires",
    "title": "Calculer une aire",
    "domain": "Géométrie",
    "prereqs": [
      "multiplication",
      "division"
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
    "videoId": null
  },
  {
    "id": "carres",
    "title": "Carrés et racines carrées",
    "domain": "Calcul",
    "prereqs": [
      "multiplication"
    ],
    "scenes": [
      "7² = 7 × 7 = 49 : pas 7 × 2.",
      "√49 = 7 : chercher le nombre positif dont le carré vaut 49.",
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
    "videoId": null
  },
  {
    "id": "relatifs",
    "title": "Nombres relatifs et signes",
    "domain": "Calcul",
    "prereqs": [
      "addition",
      "multiplication"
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
    "videoId": null
  },
  {
    "id": "priorites",
    "title": "Priorités des opérations",
    "domain": "Calcul",
    "prereqs": [
      "relatifs",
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
    "videoId": null
  },
  {
    "id": "proportions",
    "title": "Proportionnalité et échelles",
    "domain": "Calcul",
    "prereqs": [
      "division",
      "fractions"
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
    "videoId": null
  },
  {
    "id": "pythagore",
    "title": "Théorème de Pythagore",
    "domain": "Géométrie",
    "prereqs": [
      "angle-droit",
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
        "BC ?",
        13
      ]
    ],
    "check": [
      [
        "AB=8, AC=15, ABC rectangle en A. BC² ?",
        289
      ],
      [
        "BC ?",
        17
      ]
    ],
    "videoId": null
  },
  {
    "id": "thales",
    "title": "Théorème de Thalès",
    "domain": "Géométrie",
    "prereqs": [
      "proportions",
      "fractions"
    ],
    "scenes": [
      "M sur [AB], N sur [AC], et (MN)//(BC).",
      "AM/AB = AN/AC = MN/BC.",
      "AM=3, AB=9, AC=12 : AN = 3 × 12 ÷ 9 = 4."
    ],
    "diagnostic": [
      [
        "AM=2, AB=6, AC=15, droites parallèles. AN ?",
        5
      ],
      [
        "AM=3, AB=9, BC=21, droites parallèles. MN ?",
        7
      ]
    ],
    "check": [
      [
        "AM=4, AB=12, AC=18, droites parallèles. AN ?",
        6
      ],
      [
        "AM=5, AB=10, BC=14, droites parallèles. MN ?",
        7
      ]
    ],
    "videoId": null
  },
  {
    "id": "volumes",
    "title": "Volumes et pyramides",
    "domain": "Géométrie",
    "prereqs": [
      "aires",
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
    "videoId": null
  },
  {
    "id": "litteral",
    "title": "Expressions et équations",
    "domain": "Calcul",
    "prereqs": [
      "priorites"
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
    "videoId": null
  },
  {
    "id": "trigo",
    "title": "Trigonométrie dans le triangle rectangle",
    "domain": "Géométrie",
    "prereqs": [
      "pythagore",
      "fractions"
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
    "videoId": null
  }
];
export const topicMap=Object.fromEntries(topics.map(t=>[t.id,t]));
export const gameTopic={pyramides:'volumes',alchimiste:'priorites',signes:'relatifs',pythagore:'pythagore',thales:'thales',decimaux:'decimaux',fractions:'fractions',scratch:'litteral',dnb:'pythagore'};
export function correct(value,expected){
 const norm=x=>String(x).trim().replace(/\s/g,'').replace(/−/g,'-').replace(',','.');
 const a=norm(value),b=norm(expected);
 if(!a)return false;
 if(/^-?\d+(?:\.\d+)?$/.test(a)&&/^-?\d+(?:\.\d+)?$/.test(b))return Math.abs(Number(a)-Number(b))<1e-8;
 return a===b;
}
export function diagnosticOrder(id,known=new Set()){
 const result=[],seen=new Set();
 function visit(k){if(seen.has(k)||!topicMap[k])return;seen.add(k);for(const pre of topicMap[k].prereqs)visit(pre);if(!known.has(k))result.push(k)}
 visit(id);return result;
}
