import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Layers,
  Package,
  Ruler,
} from 'lucide-react';
import { SIMULATOR_PRESETS } from '../data/merchandising';
import { calculateStockage } from '../utils/calculations';
import { GondolaVisualizer, ViewMode } from './GondolaVisualizer';

type StepNumber = 1 | 2 | 3 | 4;

interface StepCardMeta {
  num: StepNumber;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  cardBg: string;
  cardBorder: string;
  activeRing: string;
  titleColor: string;
  badgeBg: string;
}

const STEP_CARDS: StepCardMeta[] = [
  {
    num: 1,
    kicker: 'Étape n°1 : LE LINÉAIRE AU SOL',
    title: 'Longueur du meuble',
    subtitle: 'Mesure de base au sol',
    description: 'Mesurée au sol, en mètre(s) ou en centimètre(s).',
    cardBg: 'bg-rose-50/70 hover:bg-rose-50',
    cardBorder: 'border-rose-200',
    activeRing: 'ring-2 ring-rose-500 border-rose-500 bg-rose-50',
    titleColor: 'text-rose-700',
    badgeBg: 'bg-rose-100 text-rose-800 border-rose-200',
  },
  {
    num: 2,
    kicker: 'Étape n°2 : LE LINÉAIRE DÉVELOPPÉ',
    title: 'Longueur totale d’exposition',
    subtitle: 'Cumul des niveaux',
    description: 'Linéaire au sol multiplié par le nombre de niveaux.',
    cardBg: 'bg-emerald-50/70 hover:bg-emerald-50',
    cardBorder: 'border-emerald-200',
    activeRing: 'ring-2 ring-emerald-500 border-emerald-500 bg-emerald-50',
    titleColor: 'text-emerald-700',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  {
    num: 3,
    kicker: 'Étape n°3 : LE FACING',
    title: 'Produits vus de face',
    subtitle: 'Visibilité en rayon',
    description: 'Nombre de produits visibles de front sur 1 ou plusieurs niveaux.',
    cardBg: 'bg-sky-50/70 hover:bg-sky-50',
    cardBorder: 'border-sky-200',
    activeRing: 'ring-2 ring-sky-500 border-sky-500 bg-sky-50',
    titleColor: 'text-sky-700',
    badgeBg: 'bg-sky-100 text-sky-800 border-sky-200',
  },
  {
    num: 4,
    kicker: 'Étape n°4 : LA CAPACITÉ DE STOCKAGE',
    title: 'Quantité maximale de produits stockés sur un mobilier.',
    subtitle: 'Méthode en 2 étapes (L × H × P)',
    description: 'Capacité sur 1 niveau puis capacité totale du meuble.',
    cardBg: 'bg-violet-50/70 hover:bg-violet-50',
    cardBorder: 'border-violet-200',
    activeRing: 'ring-2 ring-violet-500 border-violet-500 bg-violet-50',
    titleColor: 'text-violet-700',
    badgeBg: 'bg-violet-100 text-violet-800 border-violet-200',
  },
];

export const CoursePage: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<StepNumber>(1);
  const [courseView, setCourseView] = useState<ViewMode>('isometric');

  const playmobil = SIMULATOR_PRESETS[0];
  const playmobilResult = calculateStockage(playmobil.gondole, playmobil.produit);

  const activeMeta = STEP_CARDS.find((s) => s.num === selectedStep) ?? STEP_CARDS[0];

  return (
    <div className="space-y-6">
      {/* Top Interactive Menu Card (matching the requested step-by-step layout) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
        <div className="max-w-4xl space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>Référentiel Bac Pro MCV</span>
            <span aria-hidden="true">·</span>
            <span>1CAPEPC</span>
            <span aria-hidden="true">·</span>
            <span>La gestion du linéaire</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            Maîtriser le calcul de la capacité de stockage et du linéaire
          </h1>

          <p className="text-sm md:text-base text-slate-700 leading-relaxed">
            En point de vente, connaître précisément combien de produits peuvent tenir sur une gondole permet d&apos;éviter les ruptures en rayon, de préparer efficacement le réassort et d&apos;optimiser l&apos;implantation marchande.
          </p>

          <p className="text-sm text-slate-600">
            Cliquez sur chaque étape ci-dessous pour afficher sa définition, ses formules, un exemple chiffré et son schéma explicatif :
          </p>
        </div>

        {/* 2x2 Grid of Interactive Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STEP_CARDS.map((card) => {
            const isSelected = selectedStep === card.num;
            return (
              <button
                key={card.num}
                type="button"
                onClick={() => setSelectedStep(card.num)}
                aria-pressed={isSelected}
                className={`text-left rounded-xl border p-4 md:p-5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isSelected ? card.activeRing : `${card.cardBg} ${card.cardBorder}`
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs md:text-sm font-bold ${card.titleColor}`}>{card.kicker}</span>
                  {isSelected && (
                    <span className="text-[11px] font-semibold text-slate-700">Affichée</span>
                  )}
                </div>
                <div className="text-base font-bold text-slate-900 mt-1">{card.title}</div>
                <div className="text-sm text-slate-600 mt-0.5">{card.description}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Step Detail Panel ("Fiche Notion Sélectionnée") */}
      <section
        aria-live="polite"
        className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6"
      >
        {/* Detail Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-semibold text-slate-500">Fiche notion sélectionnée</div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 mt-0.5">
              {activeMeta.kicker.replace(/^Étape n°\d+ : /, '')} — {activeMeta.title}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">{activeMeta.subtitle}</p>
          </div>
          <span className={`self-start sm:self-center px-3 py-1 rounded-md border text-xs font-bold whitespace-nowrap shrink-0 ${activeMeta.badgeBg}`}>
            Étape {activeMeta.num} / 4
          </span>
        </div>

        {/* STEP 1 CONTENT */}
        {selectedStep === 1 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <BookOpen className="w-4 h-4 text-rose-600" />
                    DÉFINITION COMMERCIALE
                  </div>
                  <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                    Le <strong className="text-rose-700">linéaire au sol</strong> correspond à la longueur d&apos;un mobilier de vente (gondole, tête de gondole, présentoir) mesurée directement au sol, d&apos;un montant à l&apos;autre. Il ne tient pas compte du nombre d&apos;étagères en hauteur.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="text-xs font-bold text-slate-500">FORMULE ET CONVERSION À CONNAÎTRE</div>
                  <div className="bg-white border border-rose-200 rounded-lg p-3.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    Linéaire au sol = Longueur du meuble au sol
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-3.5 font-mono text-sm text-slate-800 tabular-nums">
                    Conversion : <span className="font-bold text-rose-700">1 m = 100 cm</span> (on multiplie par 100 pour passer des m aux cm)
                  </div>
                </div>

                <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-950">
                    <span className="font-bold">Réflexe d&apos;examen :</span> dans les exercices de Bac Pro MCV et 1CAPEPC, le linéaire au sol est souvent donné en mètres (<span className="font-mono">2 m</span> ou <span className="font-mono">3,40 m</span>). Pensez toujours à le convertir en centimètres (<span className="font-mono">200 cm</span> ou <span className="font-mono">340 cm</span>) avant de calculer la capacité de stockage.
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-5 space-y-3">
                  <div className="text-xs font-bold text-rose-800">EXEMPLE D&apos;APPLICATION (COURS P.2)</div>
                  <p className="text-sm text-slate-700">
                    On mesure une gondole de <span className="font-mono font-bold text-slate-900">2 m</span> de long au sol, équipée de 4 niveaux.
                  </p>
                  <div className="bg-white border border-rose-200 rounded-lg p-3 font-mono text-sm font-bold text-rose-700 tabular-nums">
                    Linéaire au sol = 2 m = 200 cm
                  </div>
                </div>

                {/* Focused SVG for Linéaire au sol */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div className="text-xs font-semibold text-slate-600 mb-2">Schéma : mesure au sol de la gondole</div>
                  <svg viewBox="0 0 360 220" className="w-full h-auto" role="img" aria-label="Schéma du linéaire au sol de 2 mètres">
                    <rect x="0" y="0" width="360" height="220" rx="8" fill="#FFFFFF" />
                    {/* Gondola silhouette */}
                    <polygon points="90,150 280,115 280,30 90,65" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
                    {/* 4 shelves */}
                    {[0, 1, 2, 3].map((i) => {
                      const yOff = i * 26;
                      return (
                        <polygon
                          key={i}
                          points={`60,${162 - yOff} 250,${127 - yOff} 280,${115 - yOff} 90,${150 - yOff}`}
                          fill="#FFFFFF"
                          stroke="#64748B"
                          strokeWidth="1.3"
                        />
                      );
                    })}
                    {/* Red floor linear arrow */}
                    <line x1="60" y1="176" x2="250" y2="141" stroke="#DC2626" strokeWidth="3.5" />
                    <polygon points="56,177 67,170 69,180" fill="#DC2626" />
                    <polygon points="254,140 243,147 241,137" fill="#DC2626" />
                    <rect x="115" y="168" width="110" height="24" rx="5" fill="#FEF2F2" stroke="#FECACA" />
                    <text x="170" y="184" fontSize="12" fontWeight="700" fill="#DC2626" textAnchor="middle" className="font-mono">
                      2 m (200 cm)
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 CONTENT */}
        {selectedStep === 2 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <Ruler className="w-4 h-4 text-emerald-600" />
                    DÉFINITION COMMERCIALE
                  </div>
                  <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                    Le <strong className="text-emerald-700">linéaire développé</strong> mesure la longueur totale de présentation offerte aux produits en additionnant tous les niveaux (étagères) du meuble, ou uniquement les niveaux réservés à un produit donné.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="text-xs font-bold text-slate-500">FORMULES À CONNAÎTRE</div>
                  <div className="bg-white border border-emerald-200 rounded-lg p-3.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    Linéaire développé total = Linéaire au sol × Nombre de niveaux du meuble
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-3.5 font-mono text-sm text-slate-800 tabular-nums">
                    Linéaire développé attribué = Linéaire au sol × Niveaux réservés au produit
                  </div>
                </div>

                <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-950">
                    <span className="font-bold">Réflexe d&apos;examen :</span> vérifiez toujours si le sujet précise qu&apos;un produit n&apos;occupe qu&apos;une partie de la gondole (par exemple : <em>« 5 niveaux au total, dont 3 réservés aux Monopoly »</em>).
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5 space-y-3">
                  <div className="text-xs font-bold text-emerald-800">EXEMPLE D&apos;APPLICATION (COURS P.2)</div>
                  <p className="text-sm text-slate-700">
                    Une gondole de <span className="font-mono font-bold text-slate-900">2 m</span> au sol comporte <span className="font-mono font-bold text-slate-900">4 niveaux</span> d&apos;exposition.
                  </p>
                  <div className="bg-white border border-emerald-200 rounded-lg p-3 font-mono text-sm font-bold text-emerald-800 tabular-nums">
                    2 m × 4 niveaux = 8 m (800 cm)
                  </div>
                </div>

                {/* Visual stack of 4 shelves = 8 m */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                  <div className="text-xs font-semibold text-slate-600">Schéma : addition des 4 niveaux de 2 m</div>
                  {[4, 3, 2, 1].map((lvl) => (
                    <div key={lvl} className="flex items-center gap-3">
                      <span className="w-14 text-xs font-mono font-semibold text-slate-500">Niv. {lvl}</span>
                      <div className="flex-1 h-7 rounded-md bg-emerald-600/15 border border-emerald-500/40 flex items-center justify-center text-xs font-mono font-bold text-emerald-900">
                        2 m
                      </div>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs font-mono font-bold text-emerald-800">
                    <span>Total développé</span>
                    <span>2 + 2 + 2 + 2 = 8 m</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 CONTENT */}
        {selectedStep === 3 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <Layers className="w-4 h-4 text-sky-600" />
                    DÉFINITION COMMERCIALE
                  </div>
                  <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                    Le <strong className="text-sky-700">facing</strong> (ou frontale) correspond au nombre d&apos;unités d&apos;un même produit visibles directement de face par le client sur une tablette ou sur l&apos;ensemble des niveaux attribués.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="text-xs font-bold text-slate-500">FORMULES À CONNAÎTRE</div>
                  <div className="bg-white border border-sky-200 rounded-lg p-3.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    Facing sur 1 niveau = Linéaire au sol ÷ Longueur du produit
                  </div>
                  <div className="bg-white border border-indigo-200 rounded-lg p-3.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    Facing Total = Facing sur 1 niveau × Nombre de niveaux
                  </div>
                </div>

                <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-950">
                    <span className="font-bold">Réflexe d&apos;examen :</span> le facing ne prend en compte que la <strong>largeur frontale (longueur)</strong> du produit. Si la division donne un nombre à virgule (ex : <span className="font-mono">8,5</span>), on arrondit toujours à l&apos;entier inférieur (<span className="font-mono">8</span>).
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="bg-sky-50/60 border border-sky-200 rounded-xl p-5 space-y-3">
                  <div className="text-xs font-bold text-sky-800">EXEMPLE D&apos;APPLICATION (COURS P.2 — LAIT BÉBÉ)</div>
                  <p className="text-sm text-slate-700">
                    Une étagère mesure <span className="font-mono font-bold text-slate-900">40 cm</span> de long et compte <span className="font-mono font-bold text-slate-900">4 niveaux</span>. Chaque boîte de lait mesure <span className="font-mono font-bold text-slate-900">10 cm</span> de large.
                  </p>
                  <div className="space-y-1.5 font-mono text-sm font-bold text-sky-800 tabular-nums">
                    <div className="bg-white border border-sky-200 rounded-lg p-2.5">
                      Facing (1 niveau) : 40 cm ÷ 10 cm = 4 boîtes
                    </div>
                    <div className="bg-white border border-sky-200 rounded-lg p-2.5">
                      Facing Total : 4 boîtes × 4 niveaux = 16 boîtes
                    </div>
                  </div>
                </div>

                {/* 4x4 grid visual */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                    <span>Schéma vue de face (40 cm × 4 niveaux)</span>
                    <span className="font-mono text-sky-700">16 facings</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-9 rounded bg-sky-100 border border-sky-300 flex items-center justify-center text-[11px] font-mono font-semibold text-sky-900"
                      >
                        10 cm
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4 CONTENT */}
        {selectedStep === 4 && (
          <div className="space-y-6">
            {/* Given data reminder: Orange for Mobilier, Rose for Produit */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-orange-50/90 border border-orange-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-orange-950 mb-2">
                  <Layers className="w-4 h-4 text-orange-600" />
                  Mobilier de référence (Gondole)
                </div>
                <ul className="space-y-1 text-xs md:text-sm text-slate-800 font-mono tabular-nums">
                  <li>
                    Linéaire au sol (longueur) : <span className="font-bold text-rose-700">2 m (200 cm)</span>
                  </li>
                  <li>
                    Profondeur d&apos;un niveau : <span className="font-bold text-orange-700">60 cm</span>
                  </li>
                  <li>
                    Hauteur entre 2 niveaux : <span className="font-bold text-violet-700">50 cm</span>
                  </li>
                  <li>
                    Nombre de niveaux : <span className="font-bold text-slate-900">4 niveaux</span>
                  </li>
                </ul>
              </div>

              <div className="bg-rose-50/90 border border-rose-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-rose-950 mb-2">
                  <Package className="w-4 h-4 text-rose-600" />
                  Produit de référence (Boîte Playmobil)
                </div>
                <ul className="space-y-1 text-xs md:text-sm text-slate-800 font-mono tabular-nums">
                  <li>
                    Longueur du produit : <span className="font-bold text-rose-700">40 cm</span>
                  </li>
                  <li>
                    Profondeur du produit : <span className="font-bold text-orange-700">5 cm</span>
                  </li>
                  <li>
                    Hauteur du produit : <span className="font-bold text-violet-700">25 cm</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left: Detailed pedagogical methodology */}
              <div className="lg:col-span-6 space-y-4">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="text-xs font-bold text-slate-600">1ÈRE ÉTAPE : CAPACITÉ DE STOCKAGE SUR 1 NIVEAU</div>

                  <div className="space-y-3 text-xs md:text-sm">
                    {/* Sub-step 1: Longueur */}
                    <div className="bg-white border border-rose-200 rounded-lg p-3.5 space-y-1.5">
                      <div className="font-bold text-rose-800">1. Nombre de produits en longueur</div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        On cherche à savoir combien de produits entrent en longueur dans le meuble. On va donc diviser la longueur du meuble par la longueur du produit.
                      </p>
                      <div className="font-mono text-xs text-slate-700 bg-rose-50/70 rounded px-2.5 py-1.5">
                        Formule : Longueur du mobilier ÷ Longueur du produit
                      </div>
                      <div className="font-mono text-sm font-bold text-rose-700 tabular-nums">
                        200 cm ÷ 40 cm = 5 produits
                      </div>
                    </div>

                    {/* Sub-step 2: Hauteur */}
                    <div className="bg-white border border-violet-200 rounded-lg p-3.5 space-y-1.5">
                      <div className="font-bold text-violet-800">2. Nombre de produits en hauteur</div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        On cherche à savoir combien de produits peuvent être empilés entre deux étagères. On va donc diviser la hauteur entre deux niveaux par la hauteur du produit.
                      </p>
                      <div className="font-mono text-xs text-slate-700 bg-violet-50/70 rounded px-2.5 py-1.5">
                        Formule : Hauteur entre 2 niveaux ÷ Hauteur du produit
                      </div>
                      <div className="font-mono text-sm font-bold text-violet-700 tabular-nums">
                        50 cm ÷ 25 cm = 2 produits
                      </div>
                    </div>

                    {/* Sub-step 3: Profondeur */}
                    <div className="bg-white border border-orange-200 rounded-lg p-3.5 space-y-1.5">
                      <div className="font-bold text-orange-800">3. Nombre de produits en profondeur</div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        On cherche à savoir combien de produits entrent les uns derrière les autres sur une tablette. On va donc diviser la profondeur du niveau par la profondeur du produit.
                      </p>
                      <div className="font-mono text-xs text-slate-700 bg-orange-50/70 rounded px-2.5 py-1.5">
                        Formule : Profondeur du niveau ÷ Profondeur du produit
                      </div>
                      <div className="font-mono text-sm font-bold text-orange-700 tabular-nums">
                        60 cm ÷ 5 cm = 12 produits
                      </div>
                    </div>

                    {/* Sub-step 4: Capacité 1 niveau */}
                    <div className="bg-amber-50 border border-amber-300 rounded-lg p-3.5 space-y-1.5">
                      <div className="font-bold text-amber-900">4. Capacité de stockage sur 1 niveau</div>
                      <p className="text-xs text-amber-950 leading-relaxed">
                        On multiplie les trois résultats obtenus pour connaître le nombre total de produits que l&apos;on peut stocker sur un seul niveau.
                      </p>
                      <div className="font-mono text-xs text-slate-800 bg-white/80 border border-amber-200 rounded px-2.5 py-1.5">
                        Formule : Nbre en longueur × Nbre en hauteur × Nbre en profondeur
                      </div>
                      <div className="font-mono text-sm font-bold text-rose-700 tabular-nums">
                        5 × 2 × 12 = 120 produits sur 1 niveau
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-violet-50/70 border border-violet-200 rounded-xl p-5 space-y-2">
                  <div className="text-xs font-bold text-violet-800">2ÈME ÉTAPE : CAPACITÉ TOTALE DU MEUBLE</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    On multiplie la capacité obtenue pour 1 niveau par le nombre de niveaux occupés par le produit sur la gondole.
                  </p>
                  <div className="font-mono text-xs text-slate-800 bg-white/80 border border-violet-200 rounded px-2.5 py-1.5">
                    Formule : Capacité sur 1 niveau × Nombre de niveaux
                  </div>
                  <div className="bg-white border border-violet-200 rounded-lg p-3 font-mono text-base font-bold text-violet-900 tabular-nums">
                    120 produits × 4 niveaux = 480 produits
                  </div>
                </div>
              </div>

              {/* Right: Interactive Visualizer */}
              <div className="lg:col-span-6 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-600">Schéma interactif (Cours p.1)</span>
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    {(
                      [
                        { id: 'isometric', label: 'Vue 3D' },
                        { id: 'front', label: 'Vue face' },
                        { id: 'profile', label: 'Vue profil' },
                      ] as const
                    ).map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setCourseView(v.id)}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          courseView === v.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl bg-slate-50 p-4 space-y-4">
                  <GondolaVisualizer
                    gondole={playmobil.gondole}
                    produit={playmobil.produit}
                    result={playmobilResult}
                    viewMode={courseView}
                  />

                  {/* Clean legend & visual summary */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                    <div className="text-xs font-bold text-slate-700">Repères visuels des 3 dimensions</div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="bg-rose-50 border border-rose-200 rounded-lg p-2.5">
                        <div className="font-bold text-rose-700">Longueur (L)</div>
                        <div className="font-mono text-slate-800 mt-0.5 tabular-nums">5 produits / rang</div>
                      </div>
                      <div className="bg-violet-50 border border-violet-200 rounded-lg p-2.5">
                        <div className="font-bold text-violet-700">Hauteur (H)</div>
                        <div className="font-mono text-slate-800 mt-0.5 tabular-nums">2 étages / niveau</div>
                      </div>
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-2.5">
                        <div className="font-bold text-orange-700">Profondeur (P)</div>
                        <div className="font-mono text-slate-800 mt-0.5 tabular-nums">12 rangs de fond</div>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono tabular-nums">
                      <span className="text-slate-600 font-sans font-semibold">Bilan total sur 4 niveaux :</span>
                      <span className="font-bold text-indigo-700">
                        (5 × 2 × 12) × 4 = 480 boîtes Playmobil
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-950">
                    <span className="font-bold">Règle d&apos;or de l&apos;arrondi :</span> si une division donne un nombre décimal (ex : <span className="font-mono">340 ÷ 40 = 8,5</span>), on retient toujours <strong>l&apos;entier inférieur</strong> (<span className="font-mono">8</span>), car on ne peut pas couper un produit !
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </section>
    </div>
  );
};
