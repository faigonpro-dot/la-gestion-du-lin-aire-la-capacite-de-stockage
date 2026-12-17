import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, HelpCircle, RefreshCw, RotateCcw, XCircle } from 'lucide-react';
import { CURATED_EXERCISES, PracticeExercise, generateRandomExercise } from '../data/merchandising';
import { calculateStockage, formatFrNumber, numbersMatch } from '../utils/calculations';

interface FieldAnswer {
  key: keyof ExerciseAnswers;
  label: string;
  unit: string;
  expected: number;
  formulaHint: string;
}

interface ExerciseAnswers {
  lineaireAuSolCm: string;
  lineaireDevCm: string;
  nbLongueur: string;
  nbHauteur: string;
  nbProfondeur: string;
  facingTotal: string;
  capacite1Niveau: string;
  capaciteTotale: string;
}

const EMPTY_ANSWERS: ExerciseAnswers = {
  lineaireAuSolCm: '',
  lineaireDevCm: '',
  nbLongueur: '',
  nbHauteur: '',
  nbProfondeur: '',
  facingTotal: '',
  capacite1Niveau: '',
  capaciteTotale: '',
};

const STORAGE_KEY = 'mcv_stockage_completed_exercises';

export const ExercisesPage: React.FC = () => {
  const [exercises, setExercises] = useState<PracticeExercise[]>(CURATED_EXERCISES);
  const [activeId, setActiveId] = useState<string>(CURATED_EXERCISES[0].id);
  const [answers, setAnswers] = useState<ExerciseAnswers>(EMPTY_ANSWERS);
  const [checked, setChecked] = useState<boolean>(false);
  const [showHints, setShowHints] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const activeEx = exercises.find((e) => e.id === activeId) ?? exercises[0];
  const expectedResult = calculateStockage(activeEx.gondole, activeEx.produit);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  const fields: FieldAnswer[] = [
    {
      key: 'lineaireAuSolCm',
      label: 'Linéaire au sol du meuble (en cm)',
      unit: 'cm',
      expected: expectedResult.lineaireAuSolCm,
      formulaHint:
        activeEx.uniteEnonce === 'm'
          ? `Longueur du meuble convertie en cm : ${formatFrNumber(activeEx.gondole.longueurCm / 100, 2)} m × 100`
          : `Longueur directe du meuble au sol : ${activeEx.gondole.longueurCm} cm`,
    },
    {
      key: 'lineaireDevCm',
      label: `Linéaire développé total du meuble (${activeEx.gondole.nbNiveauxTotal} niveaux, en cm)`,
      unit: 'cm',
      expected: expectedResult.lineaireDeveloppeTotalCm,
      formulaHint: `Linéaire au sol (${expectedResult.lineaireAuSolCm} cm) × ${activeEx.gondole.nbNiveauxTotal} niveaux`,
    },
    {
      key: 'nbLongueur',
      label: 'Nombre de produits en longueur (sur 1 niveau)',
      unit: 'produits',
      expected: expectedResult.nbLongueur,
      formulaHint: `${activeEx.gondole.longueurCm} ÷ ${activeEx.produit.longueurCm} = ${formatFrNumber(expectedResult.exactLongueur, 2)} → entier inférieur`,
    },
    {
      key: 'nbHauteur',
      label: 'Nombre de produits en hauteur (sur 1 niveau)',
      unit: 'produits',
      expected: expectedResult.nbHauteur,
      formulaHint: `${activeEx.gondole.hauteurNiveauCm} ÷ ${activeEx.produit.hauteurCm} = ${formatFrNumber(expectedResult.exactHauteur, 2)} → entier inférieur`,
    },
    {
      key: 'nbProfondeur',
      label: 'Nombre de produits en profondeur (sur 1 niveau)',
      unit: 'produits',
      expected: expectedResult.nbProfondeur,
      formulaHint: `${activeEx.gondole.profondeurCm} ÷ ${activeEx.produit.profondeurCm} = ${formatFrNumber(expectedResult.exactProfondeur, 2)} → entier inférieur`,
    },
    {
      key: 'facingTotal',
      label: `Facing total (sur les ${activeEx.gondole.nbNiveauxAlloues} niveaux réservés)`,
      unit: 'produits',
      expected: expectedResult.facingTotal,
      formulaHint: `Facing sur 1 niveau (${expectedResult.nbLongueur}) × ${activeEx.gondole.nbNiveauxAlloues} niveaux réservés`,
    },
    {
      key: 'capacite1Niveau',
      label: 'Capacité de stockage sur 1 niveau',
      unit: 'produits',
      expected: expectedResult.capacite1Niveau,
      formulaHint: `${expectedResult.nbLongueur} × ${expectedResult.nbHauteur} × ${expectedResult.nbProfondeur}`,
    },
    {
      key: 'capaciteTotale',
      label: `Capacité de stockage totale (${activeEx.gondole.nbNiveauxAlloues} niveaux réservés)`,
      unit: 'produits',
      expected: expectedResult.capaciteTotale,
      formulaHint: `Capacité sur 1 niveau (${expectedResult.capacite1Niveau}) × ${activeEx.gondole.nbNiveauxAlloues} niveaux réservés`,
    },
  ];

  const selectExercise = (id: string) => {
    setActiveId(id);
    setAnswers(EMPTY_ANSWERS);
    setChecked(false);
    setShowHints(false);
    setShowSolution(false);
  };

  const handleGenerateRandom = () => {
    const newEx = generateRandomExercise();
    setExercises((prev) => [...prev.slice(0, CURATED_EXERCISES.length), newEx]);
    selectExercise(newEx.id);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setChecked(true);
    const allCorrect = fields.every((f) => numbersMatch(answers[f.key], f.expected));
    if (allCorrect && !completedIds.includes(activeEx.id)) {
      setCompletedIds((prev) => [...prev, activeEx.id]);
    }
  };

  const handleReset = () => {
    setAnswers(EMPTY_ANSWERS);
    setChecked(false);
    setShowSolution(false);
  };

  const handleRevealSolution = () => {
    setShowSolution(true);
    setChecked(true);
    setAnswers({
      lineaireAuSolCm: String(expectedResult.lineaireAuSolCm),
      lineaireDevCm: String(expectedResult.lineaireDeveloppeTotalCm),
      nbLongueur: String(expectedResult.nbLongueur),
      nbHauteur: String(expectedResult.nbHauteur),
      nbProfondeur: String(expectedResult.nbProfondeur),
      facingTotal: String(expectedResult.facingTotal),
      capacite1Niveau: String(expectedResult.capacite1Niveau),
      capaciteTotale: String(expectedResult.capaciteTotale),
    });
  };

  const formatDim = (cm: number) =>
    activeEx.uniteEnonce === 'm' ? `${formatFrNumber(cm / 100, 2)} m` : `${formatFrNumber(cm)} cm`;

  const scoreCount = checked ? fields.filter((f) => numbersMatch(answers[f.key], f.expected)).length : 0;

  return (
    <div className="space-y-6">
      {/* Exercise Selector Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Exercices d&apos;entraînement progressifs</h1>
            <p className="text-sm text-slate-600">
              Choisissez un cas de rayon ou générez un exercice aléatoire pour vous entraîner aux calculs.
            </p>
          </div>
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="text-xs font-semibold text-slate-600 tabular-nums">
              Réussis : <span className="font-mono text-indigo-700">{completedIds.length}</span>
            </span>
            <button
              type="button"
              onClick={handleGenerateRandom}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Générer un exercice aléatoire
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {exercises.map((ex) => {
            const isSelected = ex.id === activeEx.id;
            const isDone = completedIds.includes(ex.id);
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => selectExercise(ex.id)}
                className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-50 border-indigo-500 ring-1 ring-indigo-500'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className={isSelected ? 'text-indigo-700' : 'text-slate-500'}>{ex.niveauLabel}</span>
                  {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
                <div className="text-sm font-bold text-slate-900 mt-1 line-clamp-2">{ex.titre}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Exercise Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Statement / Data sheet */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <div className="text-xs font-semibold text-indigo-600">{activeEx.niveauLabel}</div>
            <h2 className="text-lg font-bold text-slate-900 mt-1">{activeEx.titre}</h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{activeEx.contexte}</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5">
            <h3 className="text-xs font-bold text-slate-700">Dimensions de la gondole</h3>
            <dl className="grid grid-cols-2 gap-y-2 text-sm">
              <dt className="text-slate-600">Longueur au sol :</dt>
              <dd className="font-mono font-bold text-rose-700 text-right tabular-nums">{formatDim(activeEx.gondole.longueurCm)}</dd>

              <dt className="text-slate-600">Profondeur d&apos;un niveau :</dt>
              <dd className="font-mono font-bold text-orange-700 text-right tabular-nums">{formatDim(activeEx.gondole.profondeurCm)}</dd>

              <dt className="text-slate-600">Hauteur entre 2 niveaux :</dt>
              <dd className="font-mono font-bold text-violet-700 text-right tabular-nums">{formatDim(activeEx.gondole.hauteurNiveauCm)}</dd>

              <dt className="text-slate-600">Nombre total de niveaux :</dt>
              <dd className="font-mono font-bold text-slate-900 text-right tabular-nums">{activeEx.gondole.nbNiveauxTotal}</dd>

              <dt className="text-slate-900 font-semibold">Niveaux réservés au produit :</dt>
              <dd className="font-mono font-bold text-indigo-700 text-right tabular-nums">{activeEx.gondole.nbNiveauxAlloues}</dd>
            </dl>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5">
            <h3 className="text-xs font-bold text-slate-700">Dimensions du produit ({activeEx.produit.nom})</h3>
            <dl className="grid grid-cols-2 gap-y-2 text-sm">
              <dt className="text-slate-600">Longueur :</dt>
              <dd className="font-mono font-bold text-rose-700 text-right tabular-nums">{formatDim(activeEx.produit.longueurCm)}</dd>

              <dt className="text-slate-600">Profondeur :</dt>
              <dd className="font-mono font-bold text-orange-700 text-right tabular-nums">{formatDim(activeEx.produit.profondeurCm)}</dd>

              <dt className="text-slate-600">Hauteur :</dt>
              <dd className="font-mono font-bold text-violet-700 text-right tabular-nums">{formatDim(activeEx.produit.hauteurCm)}</dd>
            </dl>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowHints((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-indigo-600" />
              {showHints ? 'Masquer les indices' : 'Afficher les indices'}
            </button>
            <button
              type="button"
              onClick={handleRevealSolution}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4 text-slate-600" />
              Afficher le corrigé
            </button>
          </div>
        </div>

        {/* Right: Answer Form */}
        <form onSubmit={handleVerify} className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Feuille de calcul élève</h2>
              <p className="text-xs text-slate-500">Saisissez vos résultats en nombres entiers (arrondi à l&apos;entier inférieur).</p>
            </div>
            {checked && (
              <div
                className={`px-3 py-1.5 rounded-lg text-xs font-bold tabular-nums border ${
                  scoreCount === fields.length
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-amber-50 text-amber-900 border-amber-200'
                }`}
              >
                Score : {scoreCount} / {fields.length}
              </div>
            )}
          </div>

          <div className="space-y-3">
            {fields.map((field) => {
              const userVal = answers[field.key];
              const isCorrect = checked && numbersMatch(userVal, field.expected);
              const isWrong = checked && !isCorrect;

              return (
                <div
                  key={field.key}
                  className={`p-3.5 rounded-lg border transition-colors ${
                    isCorrect
                      ? 'bg-emerald-50/60 border-emerald-300'
                      : isWrong
                      ? 'bg-rose-50/60 border-rose-300'
                      : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <label htmlFor={`field-${field.key}`} className="text-sm font-semibold text-slate-800 flex-1">
                      {field.label}
                    </label>
                    <div className="flex items-center gap-2 shrink-0">
                      <input
                        id={`field-${field.key}`}
                        type="text"
                        inputMode="decimal"
                        value={userVal}
                        onChange={(e) => {
                          setAnswers((prev) => ({ ...prev, [field.key]: e.target.value }));
                          if (checked) setChecked(false);
                        }}
                        placeholder="?"
                        className="w-28 px-3 py-1.5 text-sm font-mono font-bold text-right bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
                      />
                      <span className="w-16 text-xs font-mono text-slate-500">{field.unit}</span>
                    </div>
                  </div>

                  {(showHints || isWrong || showSolution) && (
                    <div className="mt-2 pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-600 font-mono">Méthode : {field.formulaHint}</span>
                      {isCorrect && (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Correct
                        </span>
                      )}
                      {isWrong && (
                        <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                          <XCircle className="w-3.5 h-3.5" />
                          Attendu : {formatFrNumber(field.expected)} {field.unit}
                        </span>
                      )}
                    </div>
                  )}

                  {isCorrect && !showHints && !showSolution && (
                    <div className="mt-1.5 flex items-center justify-end text-xs font-semibold text-emerald-700 gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Validé
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Effacer mes réponses
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Vérifier mes réponses
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
