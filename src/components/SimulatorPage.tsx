import React, { useState } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { SIMULATOR_PRESETS } from '../data/merchandising';
import { GondoleSpec, ProduitSpec, calculateStockage, formatFrNumber } from '../utils/calculations';
import { GondolaVisualizer, ViewMode } from './GondolaVisualizer';

export const SimulatorPage: React.FC = () => {
  const defaultPreset = SIMULATOR_PRESETS[0];
  const [gondole, setGondole] = useState<GondoleSpec>(defaultPreset.gondole);
  const [produit, setProduit] = useState<ProduitSpec>(defaultPreset.produit);
  const [activePresetId, setActivePresetId] = useState<string>(defaultPreset.id);
  const [viewMode, setViewMode] = useState<ViewMode>('isometric');
  const [displayUnit, setDisplayUnit] = useState<'cm' | 'm'>('cm');

  const result = calculateStockage(gondole, produit);

  const applyPreset = (presetId: string) => {
    const found = SIMULATOR_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePresetId(found.id);
    setGondole({ ...found.gondole });
    setProduit({ ...found.produit });
  };

  const updateGondole = (patch: Partial<GondoleSpec>) => {
    setActivePresetId('custom');
    setGondole((prev) => {
      const next = { ...prev, ...patch };
      if (next.nbNiveauxAlloues > next.nbNiveauxTotal) {
        next.nbNiveauxAlloues = next.nbNiveauxTotal;
      }
      return next;
    });
  };

  const updateProduit = (patch: Partial<ProduitSpec>) => {
    setActivePresetId('custom');
    setProduit((prev) => ({ ...prev, ...patch }));
  };

  const formatDim = (cm: number) =>
    displayUnit === 'cm' ? `${formatFrNumber(cm)} cm` : `${formatFrNumber(cm / 100, 2)} m`;

  const hasZeroFit = result.nbLongueur === 0 || result.nbHauteur === 0 || result.nbProfondeur === 0;

  return (
    <div className="space-y-6">
      {/* Top header & toolbar: Title + Presets & Unit Toggle */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="space-y-1">
          <h1 className="text-lg md:text-xl font-bold text-indigo-600">
            Simuler le fonctionnement des calculs liés à la capacité de stockage.
          </h1>
          <p className="text-sm text-slate-700">
            Aidez-vous des exemples ci-dessous et ajustez vos données pour comprendre les mécanismes.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 pt-1">
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-600 mr-0.5 whitespace-nowrap">Exemples prêts à l&apos;emploi :</span>
            {SIMULATOR_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  activePresetId === preset.id
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {preset.titre}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto shrink-0">
            <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
              <button
                type="button"
                onClick={() => setDisplayUnit('cm')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  displayUnit === 'cm'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-emerald-800 hover:bg-emerald-50'
                }`}
              >
                Affichage en cm
              </button>
              <button
                type="button"
                onClick={() => setDisplayUnit('m')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  displayUnit === 'm'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-sky-800 hover:bg-sky-50'
                }`}
              >
                Affichage en m
              </button>
            </div>
            <button
              type="button"
              onClick={() => applyPreset(defaultPreset.id)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-amber-200 bg-amber-50/70 text-xs font-semibold text-slate-700 hover:bg-amber-100/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
              Réinitialiser
            </button>
          </div>
        </div>
      </div>

      {/* Main Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone (7 cols): Interactive Visual Stage & Live Step-by-Step Formula Breakdown */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Visualisation dynamique de la gondole</h2>
                <p className="text-xs text-slate-500">
                  Produit simulé : <span className="font-semibold text-slate-700">{produit.nom}</span>
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { id: 'isometric', label: 'Vue 3D' },
                    { id: 'front', label: 'Vue de face' },
                    { id: 'profile', label: 'Vue de profil' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setViewMode(mode.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      viewMode === mode.id ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {hasZeroFit && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3.5 flex items-start gap-2.5 text-sm text-red-800">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Produit trop grand pour ce rayon :</span> au moins une dimension du produit dépasse celle du niveau ({result.nbLongueur === 0 ? 'longueur' : result.nbHauteur === 0 ? 'hauteur' : 'profondeur'}). La capacité est donc nulle.
                </div>
              </div>
            )}

            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
              <GondolaVisualizer gondole={gondole} produit={produit} result={result} viewMode={viewMode} />
            </div>

            {/* 4 KPI Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div className="text-xs font-medium text-slate-500">Linéaire au sol</div>
                <div className="text-lg font-bold font-mono text-rose-600 tabular-nums mt-0.5">
                  {formatFrNumber(result.lineaireAuSolM, 2)} m
                </div>
                <div className="text-xs font-mono text-slate-500 tabular-nums">{result.lineaireAuSolCm} cm</div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div className="text-xs font-medium text-slate-500">Linéaire développé</div>
                <div className="text-lg font-bold font-mono text-emerald-700 tabular-nums mt-0.5">
                  {formatFrNumber(result.lineaireDeveloppeTotalM, 2)} m
                </div>
                <div className="text-xs font-mono text-slate-500 tabular-nums">
                  Alloué : {formatFrNumber(result.lineaireDeveloppeAlloueM, 2)} m
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div className="text-xs font-medium text-slate-500">Facing total</div>
                <div className="text-lg font-bold font-mono text-indigo-700 tabular-nums mt-0.5">
                  {result.facingTotal}
                </div>
                <div className="text-xs font-mono text-slate-500 tabular-nums">
                  {result.facing1Niveau} / niveau × {gondole.nbNiveauxAlloues}
                </div>
              </div>

              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
                <div className="text-xs font-semibold text-indigo-700">Capacité totale</div>
                <div className="text-lg font-bold font-mono text-indigo-900 tabular-nums mt-0.5">
                  {result.capaciteTotale} produits
                </div>
                <div className="text-xs font-mono text-indigo-700 tabular-nums">
                  {result.capacite1Niveau} / niveau × {gondole.nbNiveauxAlloues}
                </div>
              </div>
            </div>
          </div>

          {/* Live detailed calculation card */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Détail des calculs en temps réel (en cm)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th className="py-2 pr-3">Étape de calcul</th>
                    <th className="py-2 px-3">Opération</th>
                    <th className="py-2 px-3 text-right">Résultat brut</th>
                    <th className="py-2 pl-3 text-right">Retenu (entier inf.)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-xs md:text-sm tabular-nums">
                  <tr>
                    <td className="py-2.5 pr-3 font-sans font-semibold text-rose-700">Produits en longueur</td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {gondole.longueurCm} ÷ {produit.longueurCm}
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-500">{formatFrNumber(result.exactLongueur, 2)}</td>
                    <td className="py-2.5 pl-3 text-right font-bold text-slate-900">{result.nbLongueur}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-sans font-semibold text-violet-700">Produits en hauteur</td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {gondole.hauteurNiveauCm} ÷ {produit.hauteurCm}
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-500">{formatFrNumber(result.exactHauteur, 2)}</td>
                    <td className="py-2.5 pl-3 text-right font-bold text-slate-900">{result.nbHauteur}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-sans font-semibold text-orange-700">Produits en profondeur</td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {gondole.profondeurCm} ÷ {produit.profondeurCm}
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-500">{formatFrNumber(result.exactProfondeur, 2)}</td>
                    <td className="py-2.5 pl-3 text-right font-bold text-slate-900">{result.nbProfondeur}</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="py-2.5 pr-3 font-sans font-bold text-slate-900">Capacité sur 1 niveau</td>
                    <td className="py-2.5 px-3 text-slate-700" colSpan={2}>
                      {result.nbLongueur} × {result.nbHauteur} × {result.nbProfondeur}
                    </td>
                    <td className="py-2.5 pl-3 text-right font-bold text-indigo-700">{result.capacite1Niveau}</td>
                  </tr>
                  <tr className="bg-indigo-50/60">
                    <td className="py-2.5 pr-3 font-sans font-bold text-indigo-900">Capacité totale ({gondole.nbNiveauxAlloues} niv.)</td>
                    <td className="py-2.5 px-3 text-indigo-800" colSpan={2}>
                      {result.capacite1Niveau} × {gondole.nbNiveauxAlloues} niveau{gondole.nbNiveauxAlloues > 1 ? 'x' : ''}
                    </td>
                    <td className="py-2.5 pl-3 text-right font-bold text-indigo-900">{result.capaciteTotale}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Zone (5 cols): Sliders & Controls */}
        <div className="lg:col-span-5 space-y-5">
          {/* Gondola Parameters */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-base font-bold text-slate-900">1. Paramètres du mobilier (Gondole)</h2>
              <p className="text-xs text-slate-500 mt-0.5">Ajustez les dimensions de l&apos;étagère et le nombre de niveaux.</p>
            </div>

            <SliderControl
              label="Linéaire au sol (longueur)"
              valueLabel={formatDim(gondole.longueurCm)}
              value={gondole.longueurCm}
              min={40}
              max={400}
              step={5}
              accentClass="accent-rose-600"
              badgeClass="text-rose-700 bg-rose-50 border-rose-200"
              onChange={(val) => updateGondole({ longueurCm: val })}
            />

            <SliderControl
              label="Profondeur d'un niveau"
              valueLabel={formatDim(gondole.profondeurCm)}
              value={gondole.profondeurCm}
              min={20}
              max={100}
              step={5}
              accentClass="accent-orange-600"
              badgeClass="text-orange-700 bg-orange-50 border-orange-200"
              onChange={(val) => updateGondole({ profondeurCm: val })}
            />

            <SliderControl
              label="Hauteur entre 2 niveaux"
              valueLabel={formatDim(gondole.hauteurNiveauCm)}
              value={gondole.hauteurNiveauCm}
              min={15}
              max={90}
              step={1}
              accentClass="accent-violet-600"
              badgeClass="text-violet-700 bg-violet-50 border-violet-200"
              onChange={(val) => updateGondole({ hauteurNiveauCm: val })}
            />

            <SliderControl
              label="Nombre total de niveaux du meuble"
              valueLabel={`${gondole.nbNiveauxTotal} niveaux`}
              value={gondole.nbNiveauxTotal}
              min={1}
              max={7}
              step={1}
              accentClass="accent-slate-700"
              badgeClass="text-slate-700 bg-slate-100 border-slate-200"
              onChange={(val) => updateGondole({ nbNiveauxTotal: val })}
            />

            <SliderControl
              label="Niveaux réservés au produit"
              valueLabel={`${gondole.nbNiveauxAlloues} / ${gondole.nbNiveauxTotal}`}
              value={gondole.nbNiveauxAlloues}
              min={1}
              max={gondole.nbNiveauxTotal}
              step={1}
              accentClass="accent-indigo-600"
              badgeClass="text-indigo-700 bg-indigo-50 border-indigo-200"
              onChange={(val) => updateGondole({ nbNiveauxAlloues: val })}
            />
          </div>

          {/* Product Parameters */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-base font-bold text-slate-900">2. Dimensions du produit</h2>
              <p className="text-xs text-slate-500 mt-0.5">Modifiez la taille du conditionnement (boîte, flacon, paquet).</p>
            </div>

            <SliderControl
              label="Longueur du produit (largeur face)"
              valueLabel={formatDim(produit.longueurCm)}
              value={produit.longueurCm}
              min={4}
              max={80}
              step={1}
              accentClass="accent-rose-600"
              badgeClass="text-rose-700 bg-rose-50 border-rose-200"
              onChange={(val) => updateProduit({ longueurCm: val })}
            />

            <SliderControl
              label="Profondeur du produit"
              valueLabel={formatDim(produit.profondeurCm)}
              value={produit.profondeurCm}
              min={3}
              max={50}
              step={1}
              accentClass="accent-orange-600"
              badgeClass="text-orange-700 bg-orange-50 border-orange-200"
              onChange={(val) => updateProduit({ profondeurCm: val })}
            />

            <SliderControl
              label="Hauteur du produit"
              valueLabel={formatDim(produit.hauteurCm)}
              value={produit.hauteurCm}
              min={5}
              max={60}
              step={1}
              accentClass="accent-violet-600"
              badgeClass="text-violet-700 bg-violet-50 border-violet-200"
              onChange={(val) => updateProduit({ hauteurCm: val })}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

interface SliderControlProps {
  label: string;
  valueLabel: string;
  value: number;
  min: number;
  max: number;
  step: number;
  accentClass: string;
  badgeClass: string;
  onChange: (val: number) => void;
}

const SliderControl: React.FC<SliderControlProps> = ({
  label,
  valueLabel,
  value,
  min,
  max,
  step,
  accentClass,
  badgeClass,
  onChange,
}) => {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-semibold text-slate-700">{label}</label>
        <span className={`px-2 py-0.5 rounded border text-xs font-mono font-bold tabular-nums ${badgeClass}`}>
          {valueLabel}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={`w-full h-2 bg-slate-200 rounded-lg cursor-pointer ${accentClass}`}
        />
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-label={label}
          onChange={(e) => {
            const parsed = Number(e.target.value);
            if (!Number.isNaN(parsed)) {
              onChange(Math.min(max, Math.max(min, parsed)));
            }
          }}
          className="w-16 px-2 py-1 text-xs font-mono font-semibold text-right border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
        />
      </div>
    </div>
  );
};
