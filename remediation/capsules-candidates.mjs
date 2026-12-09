// P12 — QR des leçons du professeur, re-décodés le 9 décembre 2026.
// Titres indicatifs et correspondances à vérifier. Aucune approbation automatique.
const rows=[
  [
    1,
    "ciWE2LXfSWU",
    "Rang des chiffres dans un nombre",
    "QR code.docx"
  ],
  [
    2,
    "sfYzgzLnEf4",
    "Rangs dans les nombres décimaux",
    "QR code.docx"
  ],
  [
    3,
    "Siz9f78x2Z4",
    "Connaître les grands nombres",
    "QR code.docx"
  ],
  [
    4,
    "MLYj3AfHUAU",
    "Reconnaître et comprendre un nombre décimal",
    "QR code.docx"
  ],
  [
    10,
    "BnB5xfAOijU",
    "Relier une fraction au résultat exact de la division",
    "6S3.docx"
  ],
  [
    11,
    "PSu95Dk20iE",
    "Définir le quotient d’un entier par un entier non nul",
    "6S3.docx"
  ],
  [
    12,
    "gBvkiBAXF1A",
    "Compléter des égalités à trous multiplicatives",
    "6S3.docx"
  ],
  [
    13,
    "VBZWCQEfDWs",
    "Placer une fraction sur une demi-droite graduée",
    "6S3.docx"
  ],
  [
    14,
    "UcmbhpNf9dk",
    "Graduer un segment de longueur donnée",
    "6S3.docx"
  ],
  [
    15,
    "47BhvyYS5cY",
    "Planifier une enquête et recueillir des données",
    "6S4.docx"
  ],
  [
    16,
    "0EMspDLHYN0",
    "Réaliser des mesures et les consigner dans un tableau",
    "6S4.docx"
  ],
  [
    17,
    "ZvDWycZzg4Q",
    "Présenter des données dans un tableau",
    "6S4.docx"
  ],
  [
    18,
    "FDGTwWL0B_g",
    "Filtrer les données d’un tableau selon un critère",
    "6S4.docx"
  ],
  [
    19,
    "Fv7ajUikIs4",
    "Les différentes écritures d’un même nombre",
    "6S5.docx"
  ],
  [
    20,
    "prnMnV-gTQM",
    "Placer un point sur une demi-droite graduée",
    "6S5.docx"
  ],
  [
    21,
    "u929B0Eyp_0",
    "Repérer un nombre décimal sur une demi-droite graduée",
    "6S5.docx"
  ],
  [
    22,
    "t3cvdcpTRvk",
    "Comparer deux nombres décimaux",
    "6S5.docx"
  ],
  [
    23,
    "6EVE-ZE1SiA",
    "Ordonner une liste de nombres décimaux",
    "6S5.docx"
  ],
  [
    24,
    "js-cVO-pWQ4",
    "Arrondir un nombre décimal",
    "6S5.docx"
  ],
  [
    25,
    "8vwjXoPmgkY",
    "Encadrer un nombre décimal",
    "6S5.docx"
  ],
  [
    31,
    "dafG1l5m5EU",
    "Définition de la médiatrice",
    "6S7.docx"
  ],
  [
    32,
    "XQs79gvt__w",
    "Propriété caractéristique de la médiatrice",
    "6S7.docx"
  ],
  [
    33,
    "-wTHUrYx6ic",
    "Résoudre des problèmes avec la médiatrice",
    "6S7.docx"
  ],
  [
    34,
    "l_JOchLkanA",
    "Construire des triangles",
    "6S7.docx"
  ],
  [
    35,
    "L7hsWzNR_Jc",
    "Probabilité d’un événement entre 0 et 1",
    "6S8.docx"
  ],
  [
    36,
    "F-_SS9ghPLI",
    "Calculer des probabilités en équiprobabilité",
    "6S8.docx"
  ],
  [
    37,
    "lZJXBuzey3g",
    "Comparer fréquence observée et probabilité",
    "6S8.docx"
  ],
  [
    38,
    "3-stY_3l79g",
    "Additionner et soustraire des nombres décimaux",
    "6S9.docx"
  ],
  [
    39,
    "e0VSYdehlBk",
    "Sens de la multiplication de deux décimaux",
    "6S9.docx"
  ],
  [
    40,
    "JgtiN9XE0gU",
    "Calculer le produit de deux décimaux",
    "6S9.docx"
  ],
  [
    41,
    "-bS0pRgdmA8",
    "Multiplier par 0,1 ; 0,01 ; 0,001",
    "6S9.docx"
  ],
  [
    42,
    "FvqMP6GKF6U",
    "Contrôler un résultat avec un ordre de grandeur",
    "6S9.docx"
  ],
  [
    43,
    "GeENIZO33YE",
    "Résoudre des problèmes de multiplication de décimaux",
    "6S9.docx"
  ],
  [
    44,
    "E9_3dedGW6M",
    "Angles : lexique et notations",
    "6S10.docx"
  ],
  [
    45,
    "CDsg12uEwd4",
    "Mesurer un angle",
    "6S10.docx"
  ],
  [
    46,
    "BPjeqb71X94",
    "Construire un angle de mesure donnée",
    "6S10.docx"
  ],
  [
    47,
    "BZIL1K-Q2ZE",
    "Bissectrice d’un angle saillant",
    "6S10.docx"
  ],
  [
    48,
    "jxcTQUdmIcU",
    "Construire une bissectrice",
    "6S10.docx"
  ],
  [
    49,
    "cKbJnwAflkg",
    "Que représente une fraction ?",
    "6S11.docx"
  ],
  [
    50,
    "qRWt1OQMvNk",
    "Appliquer une fraction à un entier",
    "6S11.docx"
  ],
  [
    51,
    "MqcWfIMK0ZI",
    "Établir des égalités de fractions",
    "6S11.docx"
  ],
  [
    52,
    "dGCLuX6hwUE",
    "Comparer, encadrer et ordonner des fractions",
    "6S11.docx"
  ],
  [
    53,
    "C01oCFYKgMQ",
    "Nombres mixtes",
    "6S11.docx"
  ]
];
export const candidates=Object.freeze(rows.map(([objective,id,topic,source])=>Object.freeze({objective,id,topic,source,qrVerified:true,playbackVerified:false,approved:false})));
export const missing=Object.freeze([5,6,7,8,9,26,27,28,29,30]);
export function candidateFor(objective){return candidates.find(v=>v.objective===Number(objective))??null;}
export function candidateUrl(v){if(!candidates.includes(v))throw Error('Capsule inconnue');return 'https://www.youtube.com/watch?v='+v.id;}
export function activeAssociations(v,videos){return videos.filter(x=>x.video_id===v.id&&Number(x.active)===1).map(x=>x.item_code);}
