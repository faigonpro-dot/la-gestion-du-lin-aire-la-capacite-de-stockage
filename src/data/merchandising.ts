import { GondoleSpec, ProduitSpec } from '../utils/calculations';

export interface PresetScenario {
  id: string;
  titre: string;
  sousTitre: string;
  source: string;
  gondole: GondoleSpec;
  produit: ProduitSpec;
}

export const SIMULATOR_PRESETS: PresetScenario[] = [
  {
    id: 'playmobil',
    titre: 'Boîte Playmobil',
    sousTitre: 'Exemple de référence du cours · Divisions exactes',
    source: 'Cours page 1',
    gondole: {
      longueurCm: 200,
      profondeurCm: 60,
      hauteurNiveauCm: 50,
      nbNiveauxTotal: 4,
      nbNiveauxAlloues: 4,
    },
    produit: {
      nom: 'Boîte Playmobil',
      longueurCm: 40,
      profondeurCm: 5,
      hauteurCm: 25,
      couleur: '#0284C7',
    },
  },
  {
    id: 'lait-bebe',
    titre: 'Boîtes de lait infantile',
    sousTitre: 'Illustration du facing sur tête de gondole',
    source: 'Cours page 2',
    gondole: {
      longueurCm: 40,
      profondeurCm: 40,
      hauteurNiveauCm: 40,
      nbNiveauxTotal: 4,
      nbNiveauxAlloues: 4,
    },
    produit: {
      nom: 'Boîte de lait Nidal',
      longueurCm: 10,
      profondeurCm: 10,
      hauteurCm: 18,
      couleur: '#2563EB',
    },
  },
  {
    id: 'monopoly',
    titre: 'Jeu Monopoly',
    sousTitre: 'Gondole 3,40 m avec 3 niveaux réservés sur 5',
    source: 'Exercice page 3',
    gondole: {
      longueurCm: 340,
      profondeurCm: 60,
      hauteurNiveauCm: 50,
      nbNiveauxTotal: 5,
      nbNiveauxAlloues: 3,
    },
    produit: {
      nom: 'Boîte Monopoly',
      longueurCm: 40,
      profondeurCm: 9,
      hauteurCm: 32,
      couleur: '#DC2626',
    },
  },
  {
    id: 'cafe',
    titre: 'Paquets de café',
    sousTitre: 'Gondole épicerie standard 1,33 m',
    source: 'Mise en situation rayon',
    gondole: {
      longueurCm: 133,
      profondeurCm: 50,
      hauteurNiveauCm: 35,
      nbNiveauxTotal: 5,
      nbNiveauxAlloues: 2,
    },
    produit: {
      nom: 'Paquet de café 250g',
      longueurCm: 10,
      profondeurCm: 7,
      hauteurCm: 16,
      couleur: '#B45309',
    },
  },
];

export interface PracticeExercise {
  id: string;
  titre: string;
  categorie: 'exact' | 'arrondi' | 'facing';
  niveauLabel: string;
  contexte: string;
  uniteEnonce: 'cm' | 'm';
  gondole: GondoleSpec;
  produit: ProduitSpec;
}

export const CURATED_EXERCISES: PracticeExercise[] = [
  {
    id: 'ex-cereal',
    titre: 'Rayon Petit-Déjeuner — Boîtes de céréales',
    categorie: 'exact',
    niveauLabel: 'Niveau 1 · Divisions exactes',
    contexte:
      "Vous devez réimplanter le rayon petit-déjeuner. Les dimensions du meuble et des paquets de céréales permettent un remplissage exact sur chaque axe.",
    uniteEnonce: 'cm',
    gondole: {
      longueurCm: 240,
      profondeurCm: 50,
      hauteurNiveauCm: 60,
      nbNiveauxTotal: 4,
      nbNiveauxAlloues: 4,
    },
    produit: {
      nom: 'Boîte de céréales',
      longueurCm: 20,
      profondeurCm: 10,
      hauteurCm: 30,
      couleur: '#D97706',
    },
  },
  {
    id: 'ex-shampoing',
    titre: 'Rayon Hygiène — Flacons de shampoing',
    categorie: 'facing',
    niveauLabel: 'Niveau 1 · Linéaire & Facing',
    contexte:
      "Votre responsable vous demande de calculer le linéaire au sol, le linéaire développé et la capacité de stockage pour une référence de shampoing occupant 2 niveaux sur une gondole de 5 niveaux.",
    uniteEnonce: 'm',
    gondole: {
      longueurCm: 180,
      profondeurCm: 40,
      hauteurNiveauCm: 48,
      nbNiveauxTotal: 5,
      nbNiveauxAlloues: 2,
    },
    produit: {
      nom: 'Flacon de shampoing',
      longueurCm: 9,
      profondeurCm: 5,
      hauteurCm: 24,
      couleur: '#0EA5E9',
    },
  },
  {
    id: 'ex-confiture',
    titre: 'Rayon Épicerie Sucrée — Pots de confiture',
    categorie: 'arrondi',
    niveauLabel: 'Niveau 2 · Arrondi à l’entier inférieur',
    contexte:
      "Attention : toutes les dimensions sont en mètres dans l'énoncé et les divisions ne tombent pas juste ! Pensez à convertir en cm puis à arrondir à l'entier inférieur.",
    uniteEnonce: 'm',
    gondole: {
      longueurCm: 266,
      profondeurCm: 50,
      hauteurNiveauCm: 42,
      nbNiveauxTotal: 5,
      nbNiveauxAlloues: 3,
    },
    produit: {
      nom: 'Pot de confiture',
      longueurCm: 8,
      profondeurCm: 8,
      hauteurCm: 12,
      couleur: '#E11D48',
    },
  },
  {
    id: 'ex-puzzle',
    titre: 'Rayon Jouets — Boîtes de Puzzle 1000 pièces',
    categorie: 'arrondi',
    niveauLabel: 'Niveau 2 · Cas complet Bac Pro MCV',
    contexte:
      "Dans le cadre d'une opération saisonnière, vous implantez des boîtes de puzzle sur 4 niveaux d'une grande gondole de 6 niveaux.",
    uniteEnonce: 'm',
    gondole: {
      longueurCm: 375,
      profondeurCm: 65,
      hauteurNiveauCm: 55,
      nbNiveauxTotal: 6,
      nbNiveauxAlloues: 4,
    },
    produit: {
      nom: 'Boîte de puzzle',
      longueurCm: 37,
      profondeurCm: 7,
      hauteurCm: 27,
      couleur: '#4F46E5',
    },
  },
];

const RANDOM_PRODUCTS = [
  { nom: 'Paquet de pâtes 500g', lRange: [11, 16], pRange: [6, 9], hRange: [18, 24], couleur: '#EAB308' },
  { nom: 'Brique de jus d’orange 1L', lRange: [8, 10], pRange: [7, 9], hRange: [20, 25], couleur: '#F97316' },
  { nom: 'Boîte de biscuits', lRange: [18, 25], pRange: [6, 9], hRange: [14, 20], couleur: '#DC2626' },
  { nom: 'Boîte de lessive capsule', lRange: [20, 26], pRange: [12, 16], hRange: [15, 22], couleur: '#0284C7' },
  { nom: 'Tablette de chocolat (lot)', lRange: [16, 22], pRange: [4, 7], hRange: [9, 13], couleur: '#78350F' },
  { nom: 'Jeu de cartes collector', lRange: [12, 16], pRange: [4, 6], hRange: [16, 22], couleur: '#7C3AED' },
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateRandomExercise(): PracticeExercise {
  const prodTemplate = RANDOM_PRODUCTS[randInt(0, RANDOM_PRODUCTS.length - 1)];
  const nbNiveauxTotal = randInt(4, 6);
  const nbNiveauxAlloues = randInt(2, nbNiveauxTotal);
  const uniteEnonce: 'cm' | 'm' = Math.random() > 0.45 ? 'm' : 'cm';

  // Longueur multiple of 5 or 10 cm for realistic retail gondola modules (133 cm, 200 cm, 266 cm, 300 cm, 340 cm...)
  const possibleLengths = [133, 200, 250, 266, 300, 340, 380];
  const longueurCm = possibleLengths[randInt(0, possibleLengths.length - 1)];
  const profondeurCm = [40, 50, 60][randInt(0, 2)];
  const hauteurNiveauCm = [35, 40, 45, 50, 55][randInt(0, 4)];

  const prodL = randInt(prodTemplate.lRange[0], prodTemplate.lRange[1]);
  const prodP = randInt(prodTemplate.pRange[0], prodTemplate.pRange[1]);
  const prodH = randInt(prodTemplate.hRange[0], prodTemplate.hRange[1]);

  return {
    id: `random-${Date.now()}`,
    titre: `Exercice aléatoire — ${prodTemplate.nom}`,
    categorie: 'arrondi',
    niveauLabel: 'Entraînement généré',
    contexte: `Vous êtes chargé(e) de préparer le réassort pour les « ${prodTemplate.nom} ». Calculez les indicateurs demandés en arrondissant chaque nombre de produits à l'entier inférieur.`,
    uniteEnonce,
    gondole: {
      longueurCm,
      profondeurCm,
      hauteurNiveauCm,
      nbNiveauxTotal,
      nbNiveauxAlloues,
    },
    produit: {
      nom: prodTemplate.nom,
      longueurCm: prodL,
      profondeurCm: prodP,
      hauteurCm: prodH,
      couleur: prodTemplate.couleur,
    },
  };
}

export interface GuidedCaseStudy {
  id: string;
  titre: string;
  sousTitre: string;
  badgeText: string;
  contexte: string;
  noteSpeciale: string;
  gondole: GondoleSpec;
  produit: ProduitSpec;
}

export const GUIDED_CASES: GuidedCaseStudy[] = [
  {
    id: 'monopoly-pdf',
    titre: 'Étude de cas n°1 : Rayon Jeux — Le cas Monopoly',
    sousTitre: 'Activité issue du support de cours (Page 3)',
    badgeText: 'Cas officiel du cours',
    contexte:
      "Le responsable du rayon Loisirs & Jeux vous confie l'implantation des boîtes de jeu Monopoly sur une gondole de 3,40 m comportant 5 niveaux. Seuls 3 niveaux sont réservés aux boîtes de Monopoly.",
    noteSpeciale:
      "Attention : l'énoncé indique 5 niveaux pour la gondole, mais seulement 3 niveaux réservés aux Monopoly. Le linéaire développé du meuble se calcule sur 5 niveaux, tandis que la capacité de stockage des Monopoly se calcule sur 3 niveaux.",
    gondole: {
      longueurCm: 340,
      profondeurCm: 60,
      hauteurNiveauCm: 50,
      nbNiveauxTotal: 5,
      nbNiveauxAlloues: 3,
    },
    produit: {
      nom: 'Monopoly',
      longueurCm: 40,
      profondeurCm: 9,
      hauteurCm: 32,
      couleur: '#DC2626',
    },
  },
  {
    id: 'epicerie-huile',
    titre: 'Étude de cas n°2 : Rayon Épicerie — Bidons d’huile d’olive',
    sousTitre: 'Cas complémentaire Bac Pro MCV / 1CAPEPC',
    badgeText: 'Cas complémentaire',
    contexte:
      "Vous préparez une tête de gondole promotionnelle pour des bidons métalliques d'huile d'olive de 1 L. Le meuble mesure 1,33 m de long sur 4 niveaux, dont 2 niveaux complets sont attribués à cette référence.",
    noteSpeciale:
      "Vérifiez bien la conversion de 1,33 m en centimètres (133 cm) et appliquez l'arrondi à l'entier inférieur sur les trois axes.",
    gondole: {
      longueurCm: 133,
      profondeurCm: 50,
      hauteurNiveauCm: 45,
      nbNiveauxTotal: 4,
      nbNiveauxAlloues: 2,
    },
    produit: {
      nom: 'Bidon huile d’olive 1L',
      longueurCm: 12,
      profondeurCm: 8,
      hauteurCm: 21,
      couleur: '#65A30D',
    },
  },
];

export interface AssessmentQuestion {
  id: string;
  competence: 'Conversions' | 'Linéaire' | 'Facing' | 'Capacité de stockage';
  type: 'qcm' | 'numeric';
  enonce: string;
  contexte?: string;
  options?: string[];
  correctOptionIndex?: number;
  expectedNumeric?: number;
  unit?: string;
  explication: string;
}

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'q1',
    competence: 'Conversions',
    type: 'numeric',
    enonce: "Convertissez une longueur de gondole de 2,65 m en centimètres (cm).",
    expectedNumeric: 265,
    unit: 'cm',
    explication: "Pour passer des mètres aux centimètres, on multiplie par 100 : 2,65 × 100 = 265 cm.",
  },
  {
    id: 'q2',
    competence: 'Linéaire',
    type: 'numeric',
    contexte: "Une gondole a un linéaire au sol de 3,20 m et possède 5 niveaux de présentation.",
    enonce: "Quel est son linéaire développé total (en mètres) ?",
    expectedNumeric: 16,
    unit: 'm',
    explication: "Linéaire développé = Linéaire au sol × Nombre de niveaux = 3,20 m × 5 = 16 m.",
  },
  {
    id: 'q3',
    competence: 'Linéaire',
    type: 'qcm',
    enonce: "Quelle formule permet de calculer le linéaire au sol ?",
    options: [
      "Longueur du meuble au sol × Nombre de niveaux",
      "Longueur du meuble au sol (mesurée sur 1 niveau)",
      "Longueur du produit × Profondeur du produit",
      "Linéaire développé × Nombre de produits",
    ],
    correctOptionIndex: 1,
    explication: "Le linéaire au sol correspond simplement à la longueur du meuble mesurée au sol, indépendamment du nombre d'étagères.",
  },
  {
    id: 'q4',
    competence: 'Facing',
    type: 'numeric',
    contexte: "Un niveau mesure 120 cm de long. Vous y disposez des boîtes de conserve de 10 cm de longueur sur 3 niveaux.",
    enonce: "Quel est le facing sur 1 seul niveau ?",
    expectedNumeric: 12,
    unit: 'produits',
    explication: "Facing sur 1 niveau = Linéaire au sol ÷ Longueur du produit = 120 ÷ 10 = 12 produits visibles de face.",
  },
  {
    id: 'q5',
    competence: 'Facing',
    type: 'numeric',
    contexte: "En reprenant les données précédentes (facing de 12 sur 1 niveau, 3 niveaux attribués au produit).",
    enonce: "Quel est le facing total ?",
    expectedNumeric: 36,
    unit: 'produits',
    explication: "Facing total = Facing sur 1 niveau × Nombre de niveaux attribués = 12 × 3 = 36 produits.",
  },
  {
    id: 'q6',
    competence: 'Capacité de stockage',
    type: 'qcm',
    enonce: "En divisant la longueur du niveau par la longueur du produit, vous obtenez 8,85. Combien de produits pouvez-vous placer en longueur ?",
    options: [
      "9 produits (on arrondit au plus proche)",
      "8,85 produits",
      "8 produits (on arrondit toujours à l'entier inférieur)",
      "7 produits par sécurité",
    ],
    correctOptionIndex: 2,
    explication: "En gestion du linéaire, on arrondit toujours à l'entier inférieur (partie entière) car il est impossible de couper un produit pour faire rentrer le neuvième.",
  },
  {
    id: 'q7',
    competence: 'Capacité de stockage',
    type: 'numeric',
    contexte: "Cas pratique : Gondole de 200 cm de long, 50 cm de profondeur, 40 cm de hauteur entre niveaux (4 niveaux). Produit : L = 25 cm, P = 10 cm, H = 20 cm.",
    enonce: "Calculez le nombre de produits en profondeur sur un niveau.",
    expectedNumeric: 5,
    unit: 'produits',
    explication: "Profondeur du niveau ÷ Profondeur du produit = 50 ÷ 10 = 5 produits en profondeur.",
  },
  {
    id: 'q8',
    competence: 'Capacité de stockage',
    type: 'numeric',
    contexte: "Même cas : Gondole 200 × 50 × 40 cm (4 niveaux). Produit : L = 25 cm, P = 10 cm, H = 20 cm.",
    enonce: "Quelle est la capacité de stockage sur 1 seul niveau ?",
    expectedNumeric: 80,
    unit: 'produits',
    explication: "Longueur : 200 ÷ 25 = 8. Hauteur : 40 ÷ 20 = 2. Profondeur : 50 ÷ 10 = 5. Capacité 1 niveau = 8 × 2 × 5 = 80 produits.",
  },
  {
    id: 'q9',
    competence: 'Capacité de stockage',
    type: 'numeric',
    contexte: "Même cas : Capacité de 80 produits sur 1 niveau, mais seuls 3 niveaux sur 4 sont attribués à ce produit.",
    enonce: "Quelle est la capacité de stockage totale attribuée à ce produit ?",
    expectedNumeric: 240,
    unit: 'produits',
    explication: "Capacité totale = Capacité sur 1 niveau × Nombre de niveaux attribués = 80 × 3 = 240 produits.",
  },
  {
    id: 'q10',
    competence: 'Conversions',
    type: 'numeric',
    contexte: "Un produit mesure 0,08 m de profondeur et l'étagère a une profondeur de 0,60 m.",
    enonce: "Combien de produits tiennent en profondeur sur cette étagère ?",
    expectedNumeric: 7,
    unit: 'produits',
    explication: "En cm : 60 cm ÷ 8 cm = 7,5 → on garde l'entier inférieur, soit 7 produits en profondeur.",
  },
];

export interface AssessmentSubQuestion {
  id: string;
  competence: 'Conversions' | 'Linéaire' | 'Facing' | 'Capacité de stockage';
  enonce: string;
  expected: number;
  unit: string;
  explication: string;
}

export interface AssessmentExercise {
  id: string;
  numero: number;
  titre: string;
  contexte: string;
  gondoleSpecs: { label: string; value: string }[];
  produitSpecs: { label: string; value: string }[];
  questions: AssessmentSubQuestion[];
}

export const ASSESSMENT_EXERCISES: AssessmentExercise[] = [
  {
    id: 'eval-ex1',
    numero: 1,
    titre: 'Rayon Boissons — Packs de jus d’orange 1L',
    contexte:
      "Vous préparez l'implantation d'une tête de gondole dédiée aux briques de jus d'orange. Calculez les 4 indicateurs demandés.",
    gondoleSpecs: [
      { label: 'Longueur au sol', value: '200 cm' },
      { label: 'Profondeur d’un niveau', value: '50 cm' },
      { label: 'Hauteur entre 2 niveaux', value: '40 cm' },
      { label: 'Nombre total de niveaux', value: '4 niveaux' },
      { label: 'Niveaux réservés au produit', value: '4 niveaux' },
    ],
    produitSpecs: [
      { label: 'Longueur du produit', value: '10 cm' },
      { label: 'Profondeur du produit', value: '10 cm' },
      { label: 'Hauteur du produit', value: '20 cm' },
    ],
    questions: [
      {
        id: 'e1-q1',
        competence: 'Conversions',
        enonce: "Convertissez le linéaire au sol de la gondole en mètres (m).",
        expected: 2,
        unit: 'm',
        explication: "200 cm ÷ 100 = 2 m.",
      },
      {
        id: 'e1-q2',
        competence: 'Linéaire',
        enonce: "Calculez le linéaire développé total de la gondole (en mètres).",
        expected: 8,
        unit: 'm',
        explication: "Linéaire développé = 2 m × 4 niveaux = 8 m.",
      },
      {
        id: 'e1-q3',
        competence: 'Facing',
        enonce: "Calculez le facing sur 1 seul niveau.",
        expected: 20,
        unit: 'produits',
        explication: "Facing (1 niveau) = 200 cm ÷ 10 cm = 20 produits.",
      },
      {
        id: 'e1-q4',
        competence: 'Capacité de stockage',
        enonce: "Calculez la capacité de stockage totale sur les 4 niveaux.",
        expected: 800,
        unit: 'produits',
        explication: "1 niveau : (200 ÷ 10) × (40 ÷ 20) × (50 ÷ 10) = 20 × 2 × 5 = 200. Total : 200 × 4 = 800 produits.",
      },
    ],
  },
  {
    id: 'eval-ex2',
    numero: 2,
    titre: 'Rayon Épicerie — Paquets de pâtes 500 g',
    contexte:
      "Attention : les dimensions sont exprimées en mètres. Sur cette gondole de 5 niveaux, seuls 3 niveaux sont réservés aux pâtes.",
    gondoleSpecs: [
      { label: 'Longueur au sol', value: '2,40 m' },
      { label: 'Profondeur d’un niveau', value: '0,60 m' },
      { label: 'Hauteur entre 2 niveaux', value: '0,50 m' },
      { label: 'Nombre total de niveaux', value: '5 niveaux' },
      { label: 'Niveaux réservés aux pâtes', value: '3 niveaux' },
    ],
    produitSpecs: [
      { label: 'Longueur du produit', value: '0,12 m' },
      { label: 'Profondeur du produit', value: '0,06 m' },
      { label: 'Hauteur du produit', value: '0,25 m' },
    ],
    questions: [
      {
        id: 'e2-q1',
        competence: 'Conversions',
        enonce: "Convertissez la longueur de la gondole en centimètres (cm).",
        expected: 240,
        unit: 'cm',
        explication: "2,40 m × 100 = 240 cm.",
      },
      {
        id: 'e2-q2',
        competence: 'Linéaire',
        enonce: "Calculez le linéaire développé attribué aux pâtes (3 niveaux réservés, en mètres).",
        expected: 7.2,
        unit: 'm',
        explication: "2,40 m × 3 niveaux réservés = 7,2 m.",
      },
      {
        id: 'e2-q3',
        competence: 'Facing',
        enonce: "Calculez le facing total des pâtes (sur les 3 niveaux réservés).",
        expected: 60,
        unit: 'produits',
        explication: "Facing (1 niveau) = 240 ÷ 12 = 20. Facing total = 20 × 3 = 60 paquets.",
      },
      {
        id: 'e2-q4',
        competence: 'Capacité de stockage',
        enonce: "Calculez la capacité de stockage sur 1 seul niveau.",
        expected: 400,
        unit: 'produits',
        explication: "Longueur : 240 ÷ 12 = 20. Hauteur : 50 ÷ 25 = 2. Profondeur : 60 ÷ 6 = 10. Capacité 1 niveau = 20 × 2 × 10 = 400 paquets.",
      },
    ],
  },
  {
    id: 'eval-ex3',
    numero: 3,
    titre: 'Rayon Jouets — Boîtes de jeu de société',
    contexte:
      "Votre responsable implante des jeux de société sur 2 niveaux d'une gondole de 4 niveaux. Pensez à appliquer la règle de l'arrondi à l'entier inférieur.",
    gondoleSpecs: [
      { label: 'Longueur au sol', value: '3,00 m' },
      { label: 'Profondeur d’un niveau', value: '0,60 m' },
      { label: 'Hauteur entre 2 niveaux', value: '0,50 m' },
      { label: 'Nombre total de niveaux', value: '4 niveaux' },
      { label: 'Niveaux réservés aux jeux', value: '2 niveaux' },
    ],
    produitSpecs: [
      { label: 'Longueur du produit', value: '40 cm' },
      { label: 'Profondeur du produit', value: '8 cm' },
      { label: 'Hauteur du produit', value: '30 cm' },
    ],
    questions: [
      {
        id: 'e3-q1',
        competence: 'Conversions',
        enonce: "Convertissez la profondeur d'un niveau de la gondole en centimètres (cm).",
        expected: 60,
        unit: 'cm',
        explication: "0,60 m × 100 = 60 cm.",
      },
      {
        id: 'e3-q2',
        competence: 'Facing',
        enonce: "Calculez le facing sur 1 niveau (arrondi à l'entier inférieur).",
        expected: 7,
        unit: 'boîtes',
        explication: "300 cm ÷ 40 cm = 7,5 → on retient l'entier inférieur, soit 7 boîtes.",
      },
      {
        id: 'e3-q3',
        competence: 'Capacité de stockage',
        enonce: "Combien de boîtes tiennent en profondeur sur 1 niveau ?",
        expected: 7,
        unit: 'boîtes',
        explication: "60 cm ÷ 8 cm = 7,5 → on retient l'entier inférieur, soit 7 boîtes en profondeur.",
      },
      {
        id: 'e3-q4',
        competence: 'Capacité de stockage',
        enonce: "Calculez la capacité de stockage totale sur les 2 niveaux réservés.",
        expected: 98,
        unit: 'boîtes',
        explication: "Hauteur : 50 ÷ 30 = 1,66 → 1. 1 niveau : 7 × 1 × 7 = 49 boîtes. Total (2 niveaux) : 49 × 2 = 98 boîtes.",
      },
    ],
  },
  {
    id: 'eval-ex4',
    numero: 4,
    titre: 'Rayon Hygiène — Flacons de gel douche',
    contexte:
      "Sur une gondole standard de 1,33 m, vous disposez des flacons de gel douche sur 4 niveaux sur les 5 disponibles.",
    gondoleSpecs: [
      { label: 'Longueur au sol', value: '1,33 m' },
      { label: 'Profondeur d’un niveau', value: '0,45 m' },
      { label: 'Hauteur entre 2 niveaux', value: '0,40 m' },
      { label: 'Nombre total de niveaux', value: '5 niveaux' },
      { label: 'Niveaux réservés aux flacons', value: '4 niveaux' },
    ],
    produitSpecs: [
      { label: 'Longueur du produit', value: '8 cm' },
      { label: 'Profondeur du produit', value: '5 cm' },
      { label: 'Hauteur du produit', value: '18 cm' },
    ],
    questions: [
      {
        id: 'e4-q1',
        competence: 'Conversions',
        enonce: "Convertissez la longueur de la gondole en centimètres (cm).",
        expected: 133,
        unit: 'cm',
        explication: "1,33 m × 100 = 133 cm.",
      },
      {
        id: 'e4-q2',
        competence: 'Facing',
        enonce: "Calculez le facing total sur les 4 niveaux réservés.",
        expected: 64,
        unit: 'flacons',
        explication: "133 ÷ 8 = 16,625 → 16 facings par niveau. Total : 16 × 4 = 64 flacons.",
      },
      {
        id: 'e4-q3',
        competence: 'Capacité de stockage',
        enonce: "Calculez la capacité de stockage sur 1 seul niveau.",
        expected: 288,
        unit: 'flacons',
        explication: "Longueur : 16. Hauteur : 40 ÷ 18 = 2,22 → 2. Profondeur : 45 ÷ 5 = 9. Capacité 1 niveau = 16 × 2 × 9 = 288 flacons.",
      },
      {
        id: 'e4-q4',
        competence: 'Capacité de stockage',
        enonce: "Calculez la capacité de stockage totale sur les 4 niveaux réservés.",
        expected: 1152,
        unit: 'flacons',
        explication: "Capacité totale = 288 × 4 niveaux réservés = 1 152 flacons.",
      },
    ],
  },
  {
    id: 'eval-ex5',
    numero: 5,
    titre: 'Rayon Petit-Déjeuner — Boîtes de café capsule',
    contexte:
      "Dernier cas complet : vérifiez toutes les conversions en centimètres et l'arrondi à l'entier inférieur avant de calculer la capacité finale.",
    gondoleSpecs: [
      { label: 'Longueur au sol', value: '2,50 m' },
      { label: 'Profondeur d’un niveau', value: '0,50 m' },
      { label: 'Hauteur entre 2 niveaux', value: '0,45 m' },
      { label: 'Nombre total de niveaux', value: '5 niveaux' },
      { label: 'Niveaux réservés au café', value: '3 niveaux' },
    ],
    produitSpecs: [
      { label: 'Longueur du produit', value: '0,15 m' },
      { label: 'Profondeur du produit', value: '0,12 m' },
      { label: 'Hauteur du produit', value: '0,20 m' },
    ],
    questions: [
      {
        id: 'e5-q1',
        competence: 'Linéaire',
        enonce: "Calculez le linéaire développé total de la gondole (5 niveaux, en mètres).",
        expected: 12.5,
        unit: 'm',
        explication: "Linéaire développé total = 2,50 m × 5 niveaux = 12,5 m.",
      },
      {
        id: 'e5-q2',
        competence: 'Conversions',
        enonce: "Convertissez la hauteur d'une boîte de café en centimètres (cm).",
        expected: 20,
        unit: 'cm',
        explication: "0,20 m × 100 = 20 cm.",
      },
      {
        id: 'e5-q3',
        competence: 'Facing',
        enonce: "Calculez le facing sur 1 niveau.",
        expected: 16,
        unit: 'boîtes',
        explication: "250 cm ÷ 15 cm = 16,66 → on retient 16 boîtes.",
      },
      {
        id: 'e5-q4',
        competence: 'Capacité de stockage',
        enonce: "Calculez la capacité de stockage totale sur les 3 niveaux réservés.",
        expected: 384,
        unit: 'boîtes',
        explication: "Longueur : 16. Hauteur : 45 ÷ 20 = 2,25 → 2. Profondeur : 50 ÷ 12 = 4,16 → 4. 1 niveau : 16 × 2 × 4 = 128. Total (3 niv.) : 128 × 3 = 384 boîtes.",
      },
    ],
  },
];

