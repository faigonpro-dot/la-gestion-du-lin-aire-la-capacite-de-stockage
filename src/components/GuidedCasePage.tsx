import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, Info, RotateCcw, XCircle } from 'lucide-react';
import { GUIDED_CASES } from '../data/merchandising';
import { calculateStockage, formatFrNumber, numbersMatch } from '../utils/calculations';
import { GondolaVisualizer } from './GondolaVisualizer';

interface GuidedValues {
  // Step 1: Conversions & relevé
  gondoleLongueurCm: string;
  gondoleProfondeurCm: string;
  gondoleHauteurCm: string;
  gondoleNiveauxTotal: string;
  gondoleNiveauxReserves: string;
  prodLongueurCm: string;
  prodHauteurCm: string;
  prodProfondeurCm: string;
  // Step 2: Linéaires
  lineaireAuSolCm: string;
  lineaireDevTotalCm: string;
  lineaireDevProduitCm: string;
  // Step 3: Capacité 1 niveau
  nbLongueur: string;
  nbProfondeur: string;
  nbHauteur: string;
  capacite1Niveau: string;
  // Step 4: Capacité totale
  capaciteTotale: string;
}

const INITIAL_VALUES: GuidedValues = {
  gondoleLongueurCm: '',
  gondoleProfondeurCm: '',
  gondoleHauteurCm: '',
  gondoleNiveauxTotal: '',
  gondoleNiveauxReserves: '',
  prodLongueurCm: '',
  prodHauteurCm: '',
  prodProfondeurCm: '',
  lineaireAuSolCm: '',
  lineaireDevTotalCm: '',
  lineaireDevProduitCm: '',
  nbLongueur: '',
  nbProfondeur: '',
  nbHauteur: '',
  capacite1Niveau: '',
  capaciteTotale: '',
};

export const GuidedCasePage: React.FC = () => {
  const [caseIndex, setCaseIndex] = useState<number>(0);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [values, setValues] = useState<GuidedValues>(INITIAL_VALUES);
  const [stepChecked, setStepChecked] = useState<Record<number, boolean>>({});

  const activeCase = GUIDED_CASES[caseIndex];
  const res = calculateStockage(activeCase.gondole, activeCase.produit);

  const expectedMap: Record<keyof GuidedValues, number> = {
    gondoleLongueurCm: activeCase.gondole.longueurCm,
    gondoleProfondeurCm: activeCase.gondole.profondeurCm,
    gondoleHauteurCm: activeCase.gondole.hauteurNiveauCm,
    gondoleNiveauxTotal: activeCase.gondole.nbNiveauxTotal,
    gondoleNiveauxReserves: activeCase.gondole.nbNiveauxAlloues,
    prodLongueurCm: activeCase.produit.longueurCm,
    prodHauteurCm: activeCase.produit.hauteurCm,
    prodProfondeurCm: activeCase.produit.profondeurCm,
    lineaireAuSolCm: res.lineaireAuSolCm,
    lineaireDevTotalCm: res.lineaireDeveloppeTotalCm,
    lineaireDevProduitCm: res.lineaireDeveloppeAlloueCm,
    nbLongueur: res.nbLongueur,
    nbProfondeur: res.nbProfondeur,
    nbHauteur: res.nbHauteur,
    capacite1Niveau: res.capacite1Niveau,
    capaciteTotale: res.capaciteTotale,
  };

  const stepFields: Record<number, (keyof GuidedValues)[]> = {
    1: [
      'gondoleLongueurCm',
      'gondoleProfondeurCm',
      'gondoleHauteurCm',
      'gondoleNiveauxTotal',
      'gondoleNiveauxReserves',
      'prodLongueurCm',
      'prodHauteurCm',
      'prodProfondeurCm',
    ],
    2: ['lineaireAuSolCm', 'lineaireDevTotalCm', 'lineaireDevProduitCm'],
    3: ['nbLongueur', 'nbProfondeur', 'nbHauteur', 'capacite1Niveau'],
    4: ['capaciteTotale'],
  };

  const switchCase = (idx: number) => {
    setCaseIndex(idx);
    setStep(1);
    setValues(INITIAL_VALUES);
    setStepChecked({});
  };

  const updateVal = (key: keyof GuidedValues, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    setStepChecked((prev) => ({ ...prev, [step]: false }));
  };

  const validateCurrentStep = () => {
    setStepChecked((prev) => ({ ...prev, [step]: true }));
  };

  const isStepFullyValid = (s: number) =>
    stepChecked[s] && stepFields[s].every((k) => numbersMatch(values[k], expectedMap[k]));

  const fillCurrentStep = () => {
    const patch: Partial<GuidedValues> = {};
    stepFields[step].forEach((k) => {
      patch[k] = String(expectedMap[k]);
    });
    setValues((prev) => ({ ...prev, ...patch }));
    setStepChecked((prev) => ({ ...prev, [step]: true }));
  };

  const resetCase = () => {
    setValues(INITIAL_VALUES);
    setStepChecked({});
    setStep(1);
  };

  const renderInputRow = (
    key: keyof GuidedValues,
    label: string,
    unit: string,
    hint: string,
    bgClass = 'bg-slate-50'
  ) => {
    const checked = Boolean(stepChecked[step]);
    const isOk = checked && numbersMatch(values[key], expectedMap[key]);
    const isErr = checked && !isOk;

    return (
      <div
        key={key}
        className={`p-3 rounded-lg border transition-colors ${
          isOk
            ? 'bg-emerald-50 border-emerald-300'
            : isErr
            ? 'bg-rose-50 border-rose-300'
            : `${bgClass} border-slate-200`
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label htmlFor={`guided-${key}`} className="text-sm font-semibold text-slate-800">
            {label}
          </label>
          <div className="flex items-center gap-2 shrink-0">
            <input
              id={`guided-${key}`}
              type="text"
              inputMode="decimal"
              value={values[key]}
              onChange={(e) => updateVal(key, e.target.value)}
              placeholder="?"
              className="w-24 px-2.5 py-1.5 text-sm font-mono font-bold text-right bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
            />
            <span className="w-16 text-xs font-mono text-slate-500">{unit}</span>
          </div>
        </div>
        {checked && (
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-600 font-mono">{hint}</span>
            {isOk ? (
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Correct
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                <XCircle className="w-3.5 h-3.5" />
                Réponse attendue : {formatFrNumber(expectedMap[key])} {unit}
              </span>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Case selector header */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Étude de cas guidée pas à pas</h1>
            <p className="text-sm text-slate-600">
              Complétez le tableau méthodologique étape par étape, de la conversion en centimètres jusqu&apos;à la capacité totale.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            {GUIDED_CASES.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => switchCase(idx)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  caseIndex === idx ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {idx === 0 ? 'Cas 1 : Monopoly (PDF p.3)' : 'Cas 2 : Huile d’olive'}
              </button>
            ))}
          </div>
        </div>

        {/* Scenario Banner */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-semibold text-indigo-600">{activeCase.sousTitre}</div>
            <h2 className="text-lg font-bold text-slate-900">{activeCase.titre}</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{activeCase.contexte}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs font-mono">
              <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1">
                <div className="font-sans font-bold text-orange-700 mb-1">Dimensions de la gondole</div>
                <div>Longueur : {formatFrNumber(activeCase.gondole.longueurCm / 100, 2)} m</div>
                <div>Profondeur : {formatFrNumber(activeCase.gondole.profondeurCm / 100, 2)} m</div>
                <div>Hauteur entre 2 niveaux : {formatFrNumber(activeCase.gondole.hauteurNiveauCm / 100, 2)} m</div>
                <div>Nombre de niveaux : {activeCase.gondole.nbNiveauxTotal}</div>
                <div className="font-bold text-rose-700">
                  Niveaux réservés ({activeCase.produit.nom}) : {activeCase.gondole.nbNiveauxAlloues}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1">
                <div className="font-sans font-bold text-violet-700 mb-1">Dimensions du produit</div>
                <div>Longueur : {formatFrNumber(activeCase.produit.longueurCm / 100, 2)} m</div>
                <div>Hauteur : {formatFrNumber(activeCase.produit.hauteurCm / 100, 2)} m</div>
                <div>Profondeur : {formatFrNumber(activeCase.produit.profondeurCm / 100, 2)} m</div>
              </div>
            </div>

            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 flex items-start gap-2.5 text-xs text-indigo-950">
              <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <span>{activeCase.noteSpeciale}</span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-2">
            <GondolaVisualizer gondole={activeCase.gondole} produit={activeCase.produit} result={res} compact />
          </div>
        </div>
      </div>

      {/* Stepper */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { num: 1 as const, title: 'Étape 1 · Conversions en cm' },
          { num: 2 as const, title: 'Étape 2 · Linéaires (sol & dév.)' },
          { num: 3 as const, title: 'Étape 3 · Capacité sur 1 niveau' },
          { num: 4 as const, title: 'Étape 4 · Capacité totale' },
        ].map((item) => {
          const isCurrent = step === item.num;
          const isDone = isStepFullyValid(item.num);
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => setStep(item.num)}
              className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : isDone
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span>{item.title}</span>
                {isDone && <CheckCircle2 className={`w-4 h-4 shrink-0 ${isCurrent ? 'text-white' : 'text-emerald-600'}`} />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Step Worksheet */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Étape 1 : Compléter le tableau des dimensions en cm</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Rappel : pour passer des mètres (m) aux centimètres (cm), multipliez par 100.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {renderInputRow('gondoleLongueurCm', 'Longueur de la gondole', 'cm', `${formatFrNumber(activeCase.gondole.longueurCm / 100, 2)} m × 100`, 'bg-emerald-50/40')}
              {renderInputRow('gondoleProfondeurCm', 'Profondeur du niveau', 'cm', `${formatFrNumber(activeCase.gondole.profondeurCm / 100, 2)} m × 100`, 'bg-emerald-50/40')}
              {renderInputRow('gondoleHauteurCm', 'Hauteur entre 2 niveaux', 'cm', `${formatFrNumber(activeCase.gondole.hauteurNiveauCm / 100, 2)} m × 100`, 'bg-emerald-50/40')}
              {renderInputRow('gondoleNiveauxTotal', 'Nombre total de niveaux du meuble', 'niveaux', 'Donnée directe du meuble', 'bg-emerald-50/40')}
              {renderInputRow('gondoleNiveauxReserves', `Niveaux réservés aux ${activeCase.produit.nom}`, 'niveaux', 'Donnée spécifique au produit', 'bg-emerald-50/40')}
              {renderInputRow('prodLongueurCm', 'Longueur du produit', 'cm', `${formatFrNumber(activeCase.produit.longueurCm / 100, 2)} m × 100`, 'bg-amber-50/40')}
              {renderInputRow('prodHauteurCm', 'Hauteur du produit', 'cm', `${formatFrNumber(activeCase.produit.hauteurCm / 100, 2)} m × 100`, 'bg-amber-50/40')}
              {renderInputRow('prodProfondeurCm', 'Profondeur du produit', 'cm', `${formatFrNumber(activeCase.produit.profondeurCm / 100, 2)} m × 100`, 'bg-amber-50/40')}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Étape 2 : Calculer le linéaire au sol et le linéaire développé</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Exprimez les résultats en centimètres (cm), comme dans le tableau du cours.
              </p>
            </div>
            <div className="space-y-3">
              {renderInputRow(
                'lineaireAuSolCm',
                'Linéaire au sol',
                'cm',
                `Longueur de la gondole au sol = ${activeCase.gondole.longueurCm} cm`,
                'bg-orange-50/40'
              )}
              {renderInputRow(
                'lineaireDevTotalCm',
                `Linéaire développé total de la gondole (${activeCase.gondole.nbNiveauxTotal} niveaux)`,
                'cm',
                `${activeCase.gondole.longueurCm} cm × ${activeCase.gondole.nbNiveauxTotal} niveaux`,
                'bg-orange-50/40'
              )}
              {renderInputRow(
                'lineaireDevProduitCm',
                `Linéaire développé réservé aux ${activeCase.produit.nom} (${activeCase.gondole.nbNiveauxAlloues} niveaux)`,
                'cm',
                `${activeCase.gondole.longueurCm} cm × ${activeCase.gondole.nbNiveauxAlloues} niveaux réservés`,
                'bg-orange-50/40'
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Étape 3 : Calculer la capacité de stockage sur 1 niveau</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Pensez à arrondir chaque axe à l&apos;entier inférieur avant de multiplier les trois axes.
              </p>
            </div>
            <div className="space-y-3">
              {renderInputRow(
                'nbLongueur',
                'Nombre de produits en longueur',
                'produits',
                `${activeCase.gondole.longueurCm} ÷ ${activeCase.produit.longueurCm} = ${formatFrNumber(res.exactLongueur, 2)} → entier inférieur`,
                'bg-rose-50/40'
              )}
              {renderInputRow(
                'nbProfondeur',
                'Nombre de produits en profondeur',
                'produits',
                `${activeCase.gondole.profondeurCm} ÷ ${activeCase.produit.profondeurCm} = ${formatFrNumber(res.exactProfondeur, 2)} → entier inférieur`,
                'bg-rose-50/40'
              )}
              {renderInputRow(
                'nbHauteur',
                'Nombre de produits en hauteur',
                'produits',
                `${activeCase.gondole.hauteurNiveauCm} ÷ ${activeCase.produit.hauteurCm} = ${formatFrNumber(res.exactHauteur, 2)} → entier inférieur`,
                'bg-rose-50/40'
              )}
              {renderInputRow(
                'capacite1Niveau',
                'Capacité de stockage sur 1 niveau',
                'produits',
                `${res.nbLongueur} × ${res.nbProfondeur} × ${res.nbHauteur}`,
                'bg-amber-50/60'
              )}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Étape 4 : Calculer la capacité de stockage totale</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Multipliez la capacité sur 1 niveau ({res.capacite1Niveau} produits) par le nombre de niveaux réservés ({activeCase.gondole.nbNiveauxAlloues} niveaux).
              </p>
            </div>
            <div className="space-y-3">
              {renderInputRow(
                'capaciteTotale',
                `Capacité de stockage totale pour les ${activeCase.produit.nom}`,
                'produits',
                `${res.capacite1Niveau} produits × ${activeCase.gondole.nbNiveauxAlloues} niveaux réservés`,
                'bg-sky-50/60'
              )}
            </div>

            {isStepFullyValid(4) && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  Étude de cas terminée avec succès
                </div>
                <p className="text-sm text-emerald-800">
                  Cette gondole peut accueillir exactement <span className="font-mono font-bold">{res.capaciteTotale} {activeCase.produit.nom}</span> sur ses {activeCase.gondole.nbNiveauxAlloues} niveaux réservés (soit {res.capacite1Niveau} par niveau, avec un facing de {res.nbLongueur} par niveau).
                </p>
              </div>
            )}
          </div>
        )}

        {/* Action bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetCase}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Recommencer
            </button>
            <button
              type="button"
              onClick={fillCurrentStep}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Eye className="w-3.5 h-3.5" />
              Afficher le corrigé
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4) : s))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                Étape précédente
              </button>
            )}
            <button
              type="button"
              onClick={validateCurrentStep}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Vérifier l&apos;étape {step}
            </button>
            {step < 4 && (
              <button
                type="button"
                onClick={() => setStep((s) => (s < 4 ? ((s + 1) as 1 | 2 | 3 | 4) : s))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Étape suivante
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
