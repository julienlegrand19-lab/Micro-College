export const attractions=[
  {
    "id": "cuisine",
    "title": "La Cuisine des fractions",
    "subtitle": "Composer des parts égales",
    "notions": [
      "fractions",
      "fraction-equivalente",
      "fraction-add",
      "proportions"
    ],
    "palette": [
      "#5e3028",
      "#a95b3d",
      "#f0c47e",
      "#9e5541"
    ],
    "kind": "parts",
    "missions": [
      {
        "title": "Le gâteau de la duchesse",
        "story": "Prépare trois quarts du gâteau en réunissant des parts égales.",
        "n": 8,
        "num": 3,
        "den": 4,
        "hint": "Un quart de huit parts représente deux parts."
      },
      {
        "title": "La tarte aux pommes",
        "story": "Prépare la moitié de la tarte pour un client.",
        "n": 12,
        "num": 1,
        "den": 2,
        "hint": "Partage les douze parts en deux groupes identiques."
      },
      {
        "title": "La commande du banquet",
        "story": "Réunis cinq sixièmes de la tarte.",
        "n": 12,
        "num": 5,
        "den": 6,
        "hint": "Un sixième de douze parts représente deux parts."
      },
      {
        "title": "Le banquet du château",
        "mode": "recipe",
        "story": "La recette pour 4 personnes contient 200 g de farine, 100 g de sucre et 80 g de beurre. Prépare-la pour 6 personnes en réglant chaque balance.",
        "base": 4,
        "guests": 6,
        "ingredients": [
          [
            "Farine",
            200
          ],
          [
            "Sucre",
            100
          ],
          [
            "Beurre",
            80
          ]
        ],
        "hint": "Multiplie chaque quantité par 6/4, soit 1,5."
      },
      {
        "title": "Le goûter des apprentis",
        "mode": "recipe",
        "story": "La recette pour 8 personnes contient 320 g de farine, 160 g de sucre et 120 g de beurre. Prépare-la pour 3 personnes.",
        "base": 8,
        "guests": 3,
        "ingredients": [
          [
            "Farine",
            320
          ],
          [
            "Sucre",
            160
          ],
          [
            "Beurre",
            120
          ]
        ],
        "hint": "Calcule la quantité pour une personne, puis multiplie par 3."
      }
    ]
  },
  {
    "id": "robots",
    "title": "L’Usine à robots",
    "subtitle": "Programmer des instructions",
    "notions": [
      "scratch-sequence",
      "scratch-boucles",
      "priorites",
      "expression"
    ],
    "palette": [
      "#153448",
      "#355c75",
      "#72d9d4",
      "#d0a76c"
    ],
    "kind": "program",
    "missions": [
      {
        "title": "Le convoyeur des pièces",
        "story": "Le robot part de 3. Programme les deux opérations pour atteindre 15. Utilise chacune une fois.",
        "start": 3,
        "target": 15,
        "ops": [
          [
            "+2",
            2
          ],
          [
            "×3",
            3
          ]
        ],
        "hint": "L’ordre des instructions change le résultat."
      },
      {
        "title": "La chaîne de tri",
        "story": "Le robot part de 8. Atteins 12 avec les deux instructions, une fois chacune.",
        "start": 8,
        "target": 12,
        "ops": [
          [
            "−2",
            -2
          ],
          [
            "×2",
            2
          ]
        ],
        "hint": "Essaie la soustraction avant la multiplication."
      },
      {
        "title": "Le réacteur miniature",
        "story": "Le robot part de 4. Atteins 19 en utilisant chaque instruction une fois.",
        "start": 4,
        "target": 19,
        "ops": [
          [
            "×4",
            4
          ],
          [
            "+3",
            3
          ]
        ],
        "hint": "Exécute le programme étape par étape."
      },
      {
        "title": "Le lot de pièces",
        "mode": "loop",
        "story": "Le robot part de 2. Répète le bloc constitué de +3 puis ×2 pour atteindre 58. Chaque instruction doit apparaître une seule fois dans le bloc.",
        "start": 2,
        "target": 58,
        "ops": [
          [
            "+3",
            3
          ],
          [
            "×2",
            2
          ]
        ],
        "hint": "Exécute le même bloc plusieurs fois : le résultat d’un tour devient le départ du suivant."
      },
      {
        "title": "Le calibrage automatique",
        "mode": "loop",
        "story": "Le robot part de 1. Utilise chacune des instructions −1 et ×3 une fois dans un bloc, puis répète-le pour atteindre 14.",
        "start": 1,
        "target": 14,
        "ops": [
          [
            "×3",
            3
          ],
          [
            "−1",
            -1
          ]
        ],
        "hint": "Teste l’ordre des opérations et le nombre de répétitions. Le premier tour donne 2 si tu multiplies avant de soustraire."
      }
    ]
  },
  {
    "id": "abyssia",
    "title": "Abyssia — Les profondeurs perdues",
    "subtitle": "Piloter avec les nombres relatifs",
    "notions": [
      "relatifs",
      "relatifs-add",
      "relatifs-comparer",
      "droite-graduee"
    ],
    "palette": [
      "#092b46",
      "#136278",
      "#9fe6d2",
      "#bda974"
    ],
    "kind": "depth",
    "missions": [
      {
        "title": "La grotte bleue",
        "story": "À −6 m, descends jusqu’au sonar situé à −15 m.",
        "start": -6,
        "target": -15,
        "hint": "Descendre revient à ajouter un nombre négatif."
      },
      {
        "title": "Les lanternes englouties",
        "story": "À −17 m, remonte jusqu’à −5 m.",
        "start": -17,
        "target": -5,
        "hint": "Remonter augmente la valeur de la profondeur signée."
      },
      {
        "title": "La porte de corail",
        "story": "À −3 m, descends jusqu’à −20 m.",
        "start": -3,
        "target": -20,
        "hint": "Compare la position de départ et celle d’arrivée."
      },
      {
        "title": "Les trois balises",
        "mode": "route",
        "story": "Depuis −4 m, relève les balises à −12 m puis −20 m, et retourne à −7 m pour transmettre tes mesures. Active chaque balise à sa profondeur exacte.",
        "start": -4,
        "target": -7,
        "route": [
          -12,
          -20,
          -7
        ],
        "hint": "Descends pour diminuer la profondeur signée, remonte pour l’augmenter."
      },
      {
        "title": "Le canyon des courants",
        "mode": "route",
        "story": "Depuis −22 m, relève les balises à −9 m puis −16 m puis −3 m, dans cet ordre.",
        "start": -22,
        "target": -3,
        "route": [
          -9,
          -16,
          -3
        ],
        "hint": "Calcule la différence entre chaque nouvelle profondeur et ta position actuelle."
      }
    ]
  },
  {
    "id": "enquetes",
    "title": "Le Bureau des énigmes",
    "subtitle": "Assembler une preuve géométrique",
    "notions": [
      "pythagore-reciproque",
      "pythagore-contraposee",
      "carres"
    ],
    "palette": [
      "#352c3f",
      "#68536e",
      "#f0d7a1",
      "#b97957"
    ],
    "kind": "proof",
    "missions": [
      {
        "title": "Le cadre du musée",
        "story": "Le cadre triangulaire a pour côtés 6, 8 et 10 cm. Construis le dossier : calcule les deux membres, puis déduis si le triangle est rectangle.",
        "a": 6,
        "b": 8,
        "c": 10,
        "hint": "Compare la somme des carrés des petits côtés au carré du plus grand."
      },
      {
        "title": "Le vitrail suspect",
        "story": "Trois longueurs : 5, 7 et 9 cm. Établis la preuve avant de conclure.",
        "a": 5,
        "b": 7,
        "c": 9,
        "hint": "Si les carrés ne sont pas égaux, utilise la contraposée."
      },
      {
        "title": "La charpente du grenier",
        "story": "Trois longueurs : 8, 15 et 17 cm. Établis la preuve.",
        "a": 8,
        "b": 15,
        "c": 17,
        "hint": "Une égalité des carrés permet d’utiliser la réciproque."
      },
      {
        "title": "Le dossier du pont ancien",
        "mode": "dossier",
        "story": "ABC est un triangle tel que AB = 24 cm, AC = 7 cm et BC = 25 cm. Identifie le plus grand côté, choisis les expressions en lettres, calcule et conclus.",
        "a": 7,
        "b": 24,
        "c": 25,
        "hint": "D’une part AB² + AC² ; d’autre part BC². Compare les résultats."
      },
      {
        "title": "La charpente falsifiée",
        "mode": "dossier",
        "story": "ABC est un triangle tel que AB = 10 cm, AC = 6 cm et BC = 13 cm. Rédige les deux calculs avant de déterminer si le triangle est rectangle.",
        "a": 6,
        "b": 10,
        "c": 13,
        "hint": "Le carré de 13 est différent de la somme des carrés de 10 et 6."
      }
    ]
  },
  {
    "id": "andromede",
    "title": "Mission Andromède",
    "subtitle": "Régler la notation scientifique",
    "notions": [
      "puissances",
      "notation-scientifique",
      "puissances-negatives"
    ],
    "palette": [
      "#151c43",
      "#424683",
      "#a8ccff",
      "#d9a7df"
    ],
    "kind": "power",
    "missions": [
      {
        "title": "La balise orbitale",
        "story": "Règle la distance de 72 000 km sous la forme a × 10ⁿ, avec 1 ≤ a < 10.",
        "target": 72000,
        "hint": "Déplace la virgule pour obtenir un coefficient entre 1 et 10."
      },
      {
        "title": "Le signal lointain",
        "story": "Règle la fréquence de 0,0048 MHz en notation scientifique.",
        "target": 0.0048,
        "hint": "Un nombre inférieur à 1 a ici un exposant négatif."
      },
      {
        "title": "Le relais stellaire",
        "story": "Règle la distance de 3 600 000 km en notation scientifique.",
        "target": 3600000,
        "hint": "Compte les déplacements nécessaires pour retrouver le nombre initial."
      },
      {
        "title": "Le signal du pulsar",
        "story": "Calibre le récepteur sur 0,000072 MHz en notation scientifique.",
        "target": 0.000072,
        "hint": "Un coefficient de 7,2 doit être multiplié par une puissance négative de 10."
      },
      {
        "title": "Le corridor interstellaire",
        "story": "Calibre le radar sur 850 000 000 km.",
        "target": 850000000,
        "hint": "Le coefficient doit être compris entre 1 inclus et 10 exclu."
      }
    ]
  },
  {
    "id": "city",
    "title": "Maths City",
    "subtitle": "Aménager les terrains sur une grille",
    "notions": [
      "aire-rectangle",
      "perimetre",
      "aires"
    ],
    "palette": [
      "#244e4b",
      "#65835c",
      "#f0d49a",
      "#d6a377"
    ],
    "kind": "city",
    "missions": [
      {
        "title": "Le jardin public",
        "story": "Construis un rectangle de 12 unités² et de périmètre 14 unités.",
        "area": 12,
        "perimeter": 14,
        "hint": "Aire = longueur × largeur ; périmètre = 2 × (longueur + largeur)."
      },
      {
        "title": "La place du marché",
        "story": "Construis un rectangle de 20 unités² et de périmètre 18 unités.",
        "area": 20,
        "perimeter": 18,
        "hint": "Recherche deux dimensions dont le produit et la somme conviennent."
      },
      {
        "title": "Le parc des fontaines",
        "story": "Construis un carré de 25 unités² et de périmètre 20 unités.",
        "area": 25,
        "perimeter": 20,
        "hint": "Dans un carré, les deux dimensions sont identiques."
      },
      {
        "title": "Le jardin des astronomes",
        "story": "Sélectionne directement un coin du terrain sur la grille. Construis un rectangle d’aire 24 unités² et de périmètre 22 unités.",
        "area": 24,
        "perimeter": 22,
        "hint": "Cherche deux dimensions dont le produit vaut 24 et la somme 11."
      },
      {
        "title": "Les serres suspendues",
        "story": "Aménage un terrain d’aire 28 unités² et de périmètre 22 unités.",
        "area": 28,
        "perimeter": 22,
        "hint": "Le produit vaut 28 et la somme vaut 11."
      }
    ]
  },
  {
    "id": "hasards",
    "title": "La Fête des hasards",
    "subtitle": "Composer une roue et expérimenter",
    "notions": [
      "probabilites",
      "evenement-contraire",
      "statistiques-effectif",
      "diagrammes"
    ],
    "palette": [
      "#442c62",
      "#875477",
      "#f3d48a",
      "#77d6cf"
    ],
    "kind": "chance",
    "missions": [
      {
        "title": "La roue des étoiles",
        "story": "Colorie les secteurs pour que la probabilité d’obtenir une étoile soit 1/4. Puis réalise vingt tirages.",
        "n": 8,
        "num": 1,
        "den": 4,
        "hint": "Tous les secteurs ont la même chance : compte ceux qui sont favorables."
      },
      {
        "title": "Le manège des couleurs",
        "story": "Construis une roue donnant une probabilité de 2/3, puis réalise vingt tirages.",
        "n": 12,
        "num": 2,
        "den": 3,
        "hint": "Deux tiers de douze représentent huit secteurs."
      },
      {
        "title": "La grande roue",
        "story": "Construis une roue donnant une probabilité de 3/5, puis réalise vingt tirages.",
        "n": 10,
        "num": 3,
        "den": 5,
        "hint": "Partage dix secteurs en cinq groupes de deux."
      },
      {
        "title": "Le carrousel des comètes",
        "story": "Construis une roue donnant une probabilité de 3/8, puis effectue 40 tirages. Observe l’écart entre fréquence et probabilité.",
        "n": 8,
        "num": 3,
        "den": 8,
        "drawCount": 40,
        "hint": "Trois secteurs favorables sur huit. La fréquence n’est pas nécessairement égale à 3/8."
      },
      {
        "title": "La loterie des lanternes",
        "story": "Construis une roue donnant une probabilité de 1/5, puis effectue 60 tirages.",
        "n": 10,
        "num": 1,
        "den": 5,
        "drawCount": 60,
        "hint": "Deux secteurs sur dix. Les résultats aléatoires ne déterminent pas la réussite."
      }
    ]
  },
  {
    "id": "miroirs",
    "title": "Le Palais des miroirs",
    "subtitle": "Transformer les sommets d’une figure",
    "notions": [
      "symetrie-axiale",
      "symetrie-centrale",
      "translations",
      "rotations",
      "reperage-plan"
    ],
    "palette": [
      "#263351",
      "#5e5481",
      "#c8e3f1",
      "#d7b6e4"
    ],
    "kind": "mirror",
    "missions": [
      {
        "title": "Le vitrail symétrique",
        "story": "Construis l’image du triangle par symétrie axiale d’axe x = 5.",
        "source": [
          [
            1,
            2
          ],
          [
            3,
            2
          ],
          [
            2,
            4
          ]
        ],
        "transform": "axial",
        "hint": "Chaque image se trouve de l’autre côté de l’axe, à la même distance."
      },
      {
        "title": "La mosaïque du jardin",
        "story": "Construis l’image du triangle par translation de 4 unités vers la droite et 2 vers le haut.",
        "source": [
          [
            1,
            1
          ],
          [
            3,
            1
          ],
          [
            2,
            3
          ]
        ],
        "transform": "translation",
        "hint": "Applique exactement le même déplacement à chaque sommet."
      },
      {
        "title": "Le salon du centre",
        "story": "Construis l’image du triangle par symétrie centrale de centre O(5 ; 5).",
        "source": [
          [
            2,
            1
          ],
          [
            4,
            2
          ],
          [
            2,
            4
          ]
        ],
        "transform": "central",
        "hint": "O est le milieu du segment reliant chaque sommet à son image."
      },
      {
        "title": "La galerie des quarts de tour",
        "story": "Construis l’image du triangle par rotation de centre O(5 ; 5), de 90° dans le sens inverse des aiguilles d’une montre.",
        "source": [
          [
            1,
            2
          ],
          [
            3,
            2
          ],
          [
            2,
            4
          ]
        ],
        "transform": "rotationCCW",
        "hint": "Un quart de tour conserve les distances au centre. Un point à gauche de O tourne vers le bas."
      },
      {
        "title": "Le cadran enchanté",
        "story": "Construis l’image du triangle par rotation de centre O(5 ; 5), de 90° dans le sens des aiguilles d’une montre.",
        "source": [
          [
            2,
            1
          ],
          [
            4,
            2
          ],
          [
            2,
            4
          ]
        ],
        "transform": "rotationCW",
        "hint": "Observe le sens de rotation : un point sous O tourne vers la gauche."
      }
    ]
  },
  {
    "id": "solides",
    "title": "Architectura — La cité des solides",
    "subtitle": "Construire un volume par couches",
    "notions": [
      "volume-prisme",
      "conversion-volume",
      "volumes",
      "pyramide-vocabulaire"
    ],
    "palette": [
      "#3e3648",
      "#8e765d",
      "#f4d0a0",
      "#83c3b9"
    ],
    "kind": "solid",
    "missions": [
      {
        "title": "Le bloc des archives",
        "story": "Construis un pavé droit de base 3 × 2 cubes et de volume 18 cubes unités.",
        "w": 3,
        "d": 2,
        "volume": 18,
        "hint": "Le volume est le nombre de cubes de la base multiplié par le nombre de couches."
      },
      {
        "title": "La tour des savants",
        "story": "Construis un pavé droit de base 4 × 3 cubes et de volume 48 cubes unités.",
        "w": 4,
        "d": 3,
        "volume": 48,
        "hint": "Compte les cubes d’une couche puis divise le volume par ce nombre."
      },
      {
        "title": "La réserve de pierre",
        "story": "Construis un pavé droit de base 2 × 4 cubes et de volume 40 cubes unités.",
        "w": 2,
        "d": 4,
        "volume": 40,
        "hint": "Chaque couche contient huit cubes."
      },
      {
        "title": "La tour des ingénieurs",
        "mode": "design",
        "story": "Construis un pavé droit dont la base a une aire de 12 unités² et dont le volume est 36 unités³. Choisis longueur, largeur et hauteur.",
        "w": 3,
        "d": 4,
        "baseArea": 12,
        "volume": 36,
        "hint": "Choisis deux dimensions dont le produit est 12, puis divise 36 par 12."
      },
      {
        "title": "L’atelier des architectes",
        "mode": "design",
        "story": "Construis un pavé droit de base d’aire 20 unités² et de volume 80 unités³. Choisis les trois dimensions.",
        "w": 4,
        "d": 5,
        "baseArea": 20,
        "volume": 80,
        "hint": "20 cubes par couche, et 80 cubes au total."
      }
    ]
  }
];
export const attractionMap=Object.fromEntries(attractions.map(w=>[w.id,w]));
