import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  FileText,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ASSESSMENT_EXERCISES, AssessmentSubQuestion } from '../data/merchandising';
import { formatFrNumber, numbersMatch } from '../utils/calculations';
import { generateEvaluationPdf } from '../utils/pdfExport';

const BEST_SCORE_KEY = 'mcv_stockage_best_eval_v2';

const CLASS_OPTIONS = [
  '1CAPEPC (Équipier Polyvalent de Commerce)',
  '2nde Bac Pro MRC (Métiers de la Relation Client)',
  '1ère Bac Professionnel MCV (Métiers du Commerce et de la Vente)',
  'Terminale Bac Professionnel MCV (Option A & B)',
];

const EXERCISE_COMPETENCE_LABELS: Record<string, { label: string; theme: string }> = {
  'eval-ex1': {
    label: 'Exercice n°1 — Calculer le linéaire, le facing et la capacité sur un cas simple',
    theme: 'Notions de base & divisions exactes (en cm)',
  },
  'eval-ex2': {
    label: 'Exercice n°2 — Convertir les unités (m ↔ cm) et calculer le linéaire développé attribué',
    theme: 'Conversions & niveaux réservés',
  },
  'eval-ex3': {
    label: 'Exercice n°3 — Appliquer la règle de l’arrondi à l’entier inférieur sur une gondole',
    theme: 'Arrondi à l’entier inférieur',
  },
  'eval-ex4': {
    label: 'Exercice n°4 — Déterminer le facing et la capacité multi-niveaux avec arrondi',
    theme: 'Facing & capacité multi-niveaux',
  },
  'eval-ex5': {
    label: 'Exercice n°5 — Résoudre un cas complet de capacité de stockage et de linéaire',
    theme: 'Cas de synthèse Bac Pro MCV',
  },
};

type Phase = 'intro' | 'active' | 'results';

export const AssessmentPage: React.FC = () => {
  const [phase, setPhase] = useState<Phase>('intro');
  const [lastName, setLastName] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [studentClass, setStudentClass] = useState<string>(CLASS_OPTIONS[2]);
  const [introError, setIntroError] = useState<string>('');
  const [evalDateStr, setEvalDateStr] = useState<string>('');

  const [currentExIdx, setCurrentExIdx] = useState<number>(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [bestScore, setBestScore] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem(BEST_SCORE_KEY);
      return saved ? Number(saved) : null;
    } catch {
      return null;
    }
  });

  const allQuestions = ASSESSMENT_EXERCISES.flatMap((ex) => ex.questions);

  const isQuestionCorrect = (q: AssessmentSubQuestion): boolean => {
    const raw = responses[q.id];
    if (!raw || !raw.trim()) return false;
    return numbersMatch(raw, q.expected);
  };

  const answeredCount = allQuestions.filter((q) => {
    const val = responses[q.id];
    return val !== undefined && val.trim() !== '';
  }).length;

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lastName.trim() || !firstName.trim()) {
      setIntroError('Veuillez renseigner votre nom et votre prénom avant de commencer.');
      return;
    }
    setIntroError('');
    setCurrentExIdx(0);
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinish = () => {
    const score = allQuestions.filter(isQuestionCorrect).length;
    if (bestScore === null || score > bestScore) {
      setBestScore(score);
      try {
        localStorage.setItem(BEST_SCORE_KEY, String(score));
      } catch {
        // Ignore storage errors
      }
    }
    setEvalDateStr(new Date().toLocaleDateString('fr-FR'));
    setPhase('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setResponses({});
    setCurrentExIdx(0);
    setPhase('intro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getMasteryLevel = (okCount: number) => {
    if (okCount === 4) {
      return {
        label: 'Totalement maîtrisé',
        badgeClass: 'bg-emerald-600 text-white border-emerald-700',
      };
    }
    if (okCount === 3) {
      return {
        label: 'Correctement maîtrisé',
        badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      };
    }
    if (okCount === 2) {
      return {
        label: 'Insuffisamment maîtrisé',
        badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
      };
    }
    return {
      label: 'Non maîtrisé',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
    };
  };

  const handleDownloadPdf = () => {
    const totalScore = allQuestions.filter(isQuestionCorrect).length;
    generateEvaluationPdf({
      firstName,
      lastName,
      studentClass,
      dateStr: evalDateStr || new Date().toLocaleDateString('fr-FR'),
      totalScore,
      responses,
      isQuestionCorrect,
      getMasteryLabel: (okCount) => getMasteryLevel(okCount).label,
      exerciseLabels: EXERCISE_COMPETENCE_LABELS,
    });
  };

  // PHASE 1: INTRO SCREEN
  if (phase === 'intro') {
    return (
      <div className="py-4 md:py-8 flex justify-center">
        <form
          onSubmit={handleStart}
          className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mx-auto">
              <Award className="w-6 h-6" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 [text-wrap:balance]">
              Évaluation de 5 exercices de capacité de stockage
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Test de compétences professionnelles évalué par compétences, accompagné d&apos;une note indicative de profil sur 20 points (4 questions par exercice).
            </p>
            {bestScore !== null && (
              <div className="text-xs font-semibold text-indigo-700 tabular-nums">
                Meilleure note indicative enregistrée : <span className="font-mono font-bold">{bestScore} / 20</span>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="eval-lastname" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Nom de l&apos;élève :
                </label>
                <input
                  id="eval-lastname"
                  type="text"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (introError) setIntroError('');
                  }}
                  placeholder="Ex : Dubois"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="eval-firstname" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Prénom de l&apos;élève :
                </label>
                <input
                  id="eval-firstname"
                  type="text"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (introError) setIntroError('');
                  }}
                  placeholder="Ex : Thomas"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="eval-class" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Classe / Section :
              </label>
              <select
                id="eval-class"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {CLASS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {introError && (
              <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 flex items-center gap-2 text-xs font-semibold text-rose-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{introError}</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#543BF7] text-white text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer"
          >
            Commencer l&apos;évaluation
          </button>
        </form>
      </div>
    );
  }

  // PHASE 2: ACTIVE 5 EXERCISES (4 QUESTIONS EACH)
  if (phase === 'active') {
    const activeEx = ASSESSMENT_EXERCISES[currentExIdx];

    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-indigo-600">
                {firstName.trim()} {lastName.trim().toUpperCase()} · {studentClass}
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                Exercice {activeEx.numero} sur 5 — {activeEx.titre}
              </h1>
            </div>
            <div className="text-xs font-semibold text-slate-600 tabular-nums shrink-0">
              Réponses saisies : <span className="font-mono font-bold text-indigo-700">{answeredCount} / 20</span>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {ASSESSMENT_EXERCISES.map((ex, idx) => {
              const isCurrent = idx === currentExIdx;
              const filledInEx = ex.questions.filter((q) => (responses[q.id] ?? '').trim() !== '').length;
              const allFilled = filledInEx === ex.questions.length;

              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setCurrentExIdx(idx)}
                  className={`py-2 px-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer text-center ${
                    isCurrent
                      ? 'bg-[#543BF7] text-white border-[#543BF7]'
                      : allFilled
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div>Ex. {ex.numero}</div>
                  <div className={`text-[11px] font-mono ${isCurrent ? 'text-indigo-100' : 'text-slate-500'}`}>
                    {filledInEx}/4
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <div className="text-xs font-bold text-indigo-600">ÉNONCÉ DE L&apos;EXERCICE {activeEx.numero}</div>
              <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{activeEx.contexte}</p>
            </div>

            <div className="bg-orange-50/80 border border-orange-200 rounded-xl p-4 space-y-2">
              <div className="text-xs font-bold text-orange-950">Dimensions de la gondole</div>
              <dl className="space-y-1.5 text-sm">
                {activeEx.gondoleSpecs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between gap-2">
                    <dt className="text-slate-700">{spec.label} :</dt>
                    <dd className="font-mono font-bold text-slate-900 tabular-nums">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-rose-50/80 border border-rose-200 rounded-xl p-4 space-y-2">
              <div className="text-xs font-bold text-rose-950">Dimensions du produit</div>
              <dl className="space-y-1.5 text-sm">
                {activeEx.produitSpecs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between gap-2">
                    <dt className="text-slate-700">{spec.label} :</dt>
                    <dd className="font-mono font-bold text-slate-900 tabular-nums">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">Questions de l&apos;exercice {activeEx.numero}</h2>
              <span className="text-xs font-semibold text-slate-500">4 questions</span>
            </div>

            <div className="space-y-3.5">
              {activeEx.questions.map((q, qIdx) => (
                <div key={q.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                    <span>Question {qIdx + 1} / 4</span>
                    <span className="text-indigo-700">{q.competence}</span>
                  </div>
                  <label htmlFor={`q-${q.id}`} className="block text-sm font-semibold text-slate-900">
                    {q.enonce}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id={`q-${q.id}`}
                      type="text"
                      inputMode="decimal"
                      value={responses[q.id] ?? ''}
                      onChange={(e) => setResponses((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      placeholder="Votre réponse"
                      className="w-40 px-3 py-2 text-sm font-mono font-bold bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
                    />
                    <span className="text-xs font-mono text-slate-600">{q.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200">
              <button
                type="button"
                disabled={currentExIdx === 0}
                onClick={() => setCurrentExIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Exercice précédent
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {currentExIdx < ASSESSMENT_EXERCISES.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentExIdx((i) => Math.min(ASSESSMENT_EXERCISES.length - 1, i + 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer"
                  >
                    Exercice suivant
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Terminer et voir les résultats
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PHASE 3: RESULTS, COMPETENCY TABLE (4 LEVELS), DOWNLOAD & CORRIGÉ DÉTAILLÉ
  const totalScore = allQuestions.filter(isQuestionCorrect).length;
  const scoreCardColors =
    totalScore >= 16
      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
      : totalScore >= 10
      ? 'bg-amber-50 border-amber-200 text-amber-800'
      : 'bg-rose-50 border-rose-200 text-rose-700';

  const scoreComment =
    totalScore >= 16
      ? 'Très bonne maîtrise des calculs de linéaire, de facing et de capacité de stockage.'
      : totalScore >= 10
      ? 'Ensemble encourageant. Consultez le corrigé détaillé ci-dessous pour consolider les points fragiles.'
      : 'Des difficultés persistent. Consultez le corrigé détaillé ci-dessous et reprenez le simulateur et les exercices.';

  return (
    <div className="space-y-8">
      {/* Main Results & Competency Matrix Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs print-break-avoid">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mx-auto">
            <Award className="w-6 h-6" />
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Résultats de l&apos;évaluation</h1>
            <p className="text-sm text-slate-600">
              {firstName.trim()} {lastName.trim()} ({studentClass}) - {evalDateStr || new Date().toLocaleDateString('fr-FR')}
            </p>
          </div>

          {/* Indicative Score */}
          <div className="flex flex-col items-center gap-1.5 pt-1">
            <span className="text-xs font-semibold text-slate-600">Note indicative de profil</span>
            <div className={`px-7 py-3 rounded-2xl border text-3xl font-bold font-mono tabular-nums ${scoreCardColors}`}>
              {totalScore} / 20
            </div>
            <p className="text-xs text-slate-500 max-w-lg">
              Cette note est donnée uniquement à titre indicatif de profil : dans une évaluation par compétences, le niveau de maîtrise ci-dessous fait foi.
            </p>
          </div>

          <p className="text-sm text-slate-600 max-w-xl mx-auto pt-1">{scoreComment}</p>
        </div>

        {/* Competency Matrix Header + 4 Levels Legend */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-slate-900">Évaluation par compétences</h2>
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
              <span className="px-2.5 py-1 rounded-md border bg-rose-100 text-rose-800 border-rose-300">
                Non maîtrisé
              </span>
              <span className="px-2.5 py-1 rounded-md border bg-amber-100 text-amber-900 border-amber-300">
                Insuffisamment maîtrisé
              </span>
              <span className="px-2.5 py-1 rounded-md border bg-emerald-100 text-emerald-900 border-emerald-300">
                Correctement maîtrisé
              </span>
              <span className="px-2.5 py-1 rounded-md border bg-emerald-600 text-white border-emerald-700">
                Totalement maîtrisé
              </span>
            </div>
          </div>

          {/* Dark-header Competency Grid */}
          <div className="border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#0F172A] text-white text-xs font-semibold">
                  <th className="py-3 px-4">L&apos;élève est capable de :</th>
                  <th className="py-3 px-2.5 text-center w-14">Q1</th>
                  <th className="py-3 px-2.5 text-center w-14">Q2</th>
                  <th className="py-3 px-2.5 text-center w-14">Q3</th>
                  <th className="py-3 px-2.5 text-center w-14">Q4</th>
                  <th className="py-3 px-4 text-center w-48">Niveau de maîtrise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {ASSESSMENT_EXERCISES.map((ex) => {
                  const okCount = ex.questions.filter(isQuestionCorrect).length;
                  const mastery = getMasteryLevel(okCount);
                  const meta = EXERCISE_COMPETENCE_LABELS[ex.id]?.label ?? ex.titre;

                  return (
                    <tr key={ex.id} className="bg-white hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-medium text-slate-800">{meta}</td>
                      {ex.questions.map((q) => {
                        const ok = isQuestionCorrect(q);
                        return (
                          <td key={q.id} className="py-3.5 px-2 text-center">
                            <span
                              className={`inline-flex items-center justify-center min-w-[30px] px-1.5 py-0.5 rounded border text-xs font-mono font-bold ${
                                ok
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                                  : 'bg-rose-50 text-rose-700 border-rose-300'
                              }`}
                            >
                              {ok ? 'OK' : 'X'}
                            </span>
                          </td>
                        );
                      })}
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-block px-3 py-1 rounded-md border text-xs font-semibold whitespace-nowrap ${mastery.badgeClass}`}
                        >
                          {mastery.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Buttons: Download PDF & New Evaluation */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 no-print">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#543BF7] text-white text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            Télécharger l&apos;évaluation et le corrigé (PDF)
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 text-sm font-bold hover:bg-amber-500 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Nouvelle évaluation
          </button>
        </div>
      </section>

      {/* Detailed Correction of all 5 Exercises */}
      <section className="space-y-5">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900">Corrigé détaillé des 5 exercices</h2>

        <div className="space-y-5">
          {ASSESSMENT_EXERCISES.map((ex) => {
            const exScore = ex.questions.filter(isQuestionCorrect).length;
            const theme = EXERCISE_COMPETENCE_LABELS[ex.id]?.theme ?? 'Gestion du linéaire';

            return (
              <div
                key={ex.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs print-break-avoid"
              >
                {/* Dark Slate Header */}
                <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-amber-400">
                      Exercice n°{ex.numero} · Compétence évaluée
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">{ex.titre}</h3>
                  </div>
                  <div className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-sm font-mono font-bold tabular-nums shrink-0">
                    {exScore} / 4
                  </div>
                </div>

                {/* Metadata strip (unboxed text with · separators) */}
                <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  <span>
                    <strong className="text-slate-800">Thème :</strong> {theme}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-slate-800">Format :</strong> 4 questions de calcul
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-slate-800">Gondole :</strong> {ex.gondoleSpecs[0].value} ×{' '}
                    {ex.gondoleSpecs[1].value} × {ex.gondoleSpecs[2].value}
                  </span>
                </div>

                {/* Questions & Corrections */}
                <div className="p-5 space-y-3">
                  {ex.questions.map((q, qIdx) => {
                    const ok = isQuestionCorrect(q);
                    const userVal = (responses[q.id] ?? '').trim();

                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-xl border text-sm space-y-1.5 ${
                          ok ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-slate-900">
                            {qIdx + 1}. {q.enonce}
                          </span>
                          {ok ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                              <CheckCircle2 className="w-4 h-4" />
                              Correct (1 pt)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 shrink-0">
                              <XCircle className="w-4 h-4" />
                              Incorrect (0 pt)
                            </span>
                          )}
                        </div>

                        <div className="text-xs sm:text-sm text-slate-700 font-mono tabular-nums">
                          <span>
                            Votre réponse : <strong className={ok ? 'text-emerald-800' : 'text-rose-800'}>{userVal || 'Aucune réponse'}</strong>
                          </span>
                          <span className="mx-2 text-slate-400">|</span>
                          <span>
                            Réponse attendue :{' '}
                            <strong className="text-indigo-700">
                              {formatFrNumber(q.expected)} {q.unit}
                            </strong>
                          </span>
                        </div>

                        <div className="text-xs text-slate-600 pt-0.5">
                          <strong className="text-slate-800">Correction : </strong>
                          {q.explication}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
