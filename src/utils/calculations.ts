export interface GondoleSpec {
  longueurCm: number;
  profondeurCm: number;
  hauteurNiveauCm: number;
  nbNiveauxTotal: number;
  nbNiveauxAlloues: number;
}

export interface ProduitSpec {
  nom: string;
  longueurCm: number;
  profondeurCm: number;
  hauteurCm: number;
  couleur: string;
}

export interface StockageResult {
  lineaireAuSolCm: number;
  lineaireAuSolM: number;
  lineaireDeveloppeTotalCm: number;
  lineaireDeveloppeTotalM: number;
  lineaireDeveloppeAlloueCm: number;
  lineaireDeveloppeAlloueM: number;
  exactLongueur: number;
  exactHauteur: number;
  exactProfondeur: number;
  nbLongueur: number;
  nbHauteur: number;
  nbProfondeur: number;
  facing1Niveau: number;
  facingTotal: number;
  capacite1Niveau: number;
  capaciteTotale: number;
  perteLongueurCm: number;
  perteHauteurCm: number;
  perteProfondeurCm: number;
}

export function calculateStockage(gondole: GondoleSpec, produit: ProduitSpec): StockageResult {
  const safeProdL = Math.max(1, produit.longueurCm);
  const safeProdH = Math.max(1, produit.hauteurCm);
  const safeProdP = Math.max(1, produit.profondeurCm);

  const lineaireAuSolCm = gondole.longueurCm;
  const lineaireAuSolM = lineaireAuSolCm / 100;
  const lineaireDeveloppeTotalCm = lineaireAuSolCm * gondole.nbNiveauxTotal;
  const lineaireDeveloppeTotalM = lineaireDeveloppeTotalCm / 100;
  const lineaireDeveloppeAlloueCm = lineaireAuSolCm * gondole.nbNiveauxAlloues;
  const lineaireDeveloppeAlloueM = lineaireDeveloppeAlloueCm / 100;

  const exactLongueur = gondole.longueurCm / safeProdL;
  const exactHauteur = gondole.hauteurNiveauCm / safeProdH;
  const exactProfondeur = gondole.profondeurCm / safeProdP;

  const nbLongueur = Math.floor(exactLongueur + 1e-9);
  const nbHauteur = Math.floor(exactHauteur + 1e-9);
  const nbProfondeur = Math.floor(exactProfondeur + 1e-9);

  const facing1Niveau = nbLongueur;
  const facingTotal = nbLongueur * gondole.nbNiveauxAlloues;

  const capacite1Niveau = nbLongueur * nbHauteur * nbProfondeur;
  const capaciteTotale = capacite1Niveau * gondole.nbNiveauxAlloues;

  const perteLongueurCm = Math.round((gondole.longueurCm - nbLongueur * safeProdL) * 100) / 100;
  const perteHauteurCm = Math.round((gondole.hauteurNiveauCm - nbHauteur * safeProdH) * 100) / 100;
  const perteProfondeurCm = Math.round((gondole.profondeurCm - nbProfondeur * safeProdP) * 100) / 100;

  return {
    lineaireAuSolCm,
    lineaireAuSolM,
    lineaireDeveloppeTotalCm,
    lineaireDeveloppeTotalM,
    lineaireDeveloppeAlloueCm,
    lineaireDeveloppeAlloueM,
    exactLongueur,
    exactHauteur,
    exactProfondeur,
    nbLongueur,
    nbHauteur,
    nbProfondeur,
    facing1Niveau,
    facingTotal,
    capacite1Niveau,
    capaciteTotale,
    perteLongueurCm,
    perteHauteurCm,
    perteProfondeurCm,
  };
}

export function formatFrNumber(value: number, maxDecimals = 2): string {
  return new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

export function parseFrNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

export function numbersMatch(userInput: string, expected: number, tolerance = 0.01): boolean {
  const val = parseFrNumber(userInput);
  if (val === null) return false;
  return Math.abs(val - expected) <= tolerance;
}
