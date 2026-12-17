import React from 'react';
import { GondoleSpec, ProduitSpec, StockageResult, formatFrNumber } from '../utils/calculations';

export type ViewMode = 'isometric' | 'front' | 'profile';

interface GondolaVisualizerProps {
  gondole: GondoleSpec;
  produit: ProduitSpec;
  result: StockageResult;
  viewMode?: ViewMode;
  compact?: boolean;
}

export const GondolaVisualizer: React.FC<GondolaVisualizerProps> = ({
  gondole,
  produit,
  result,
  viewMode = 'isometric',
  compact = false,
}) => {
  const levels = Math.min(Math.max(1, gondole.nbNiveauxTotal), 7);
  const allocated = Math.min(Math.max(0, gondole.nbNiveauxAlloues), levels);

  return (
    <div className="w-full space-y-3">
      <div className="text-center space-y-1 pt-1">
        <div className="text-sm md:text-base font-bold text-slate-900">
          Gondole : {levels} niveau{levels > 1 ? 'x' : ''} (dont {allocated} réservé{allocated > 1 ? 's' : ''} au produit)
        </div>
        <div className="text-xs md:text-sm font-mono font-normal text-slate-700 tabular-nums">
          1 niveau = {result.nbLongueur} × {result.nbHauteur} × {result.nbProfondeur} = {result.capacite1Niveau} produits
        </div>
      </div>
      {viewMode === 'front' ? (
        <FrontShelfView gondole={gondole} produit={produit} result={result} />
      ) : viewMode === 'profile' ? (
        <ProfileShelfView gondole={gondole} produit={produit} result={result} />
      ) : (
        <IsometricGondolaView gondole={gondole} produit={produit} result={result} compact={compact} />
      )}
    </div>
  );
};

const IsometricGondolaView: React.FC<{
  gondole: GondoleSpec;
  produit: ProduitSpec;
  result: StockageResult;
  compact?: boolean;
}> = ({ gondole, produit, result, compact }) => {
  const levels = Math.min(Math.max(1, gondole.nbNiveauxTotal), 7);
  const allocated = Math.min(Math.max(0, gondole.nbNiveauxAlloues), levels);

  // Isometric projection vectors
  // Width along (+dxW, -dyW), Depth along (-dxD, -dyD), Height along (0, -h)
  const originX = 180;
  const originY = compact ? 375 : 435;

  // Maximize visual scale inside the 560x465 SVG viewport
  const wLen = Math.min(268, Math.max(230, (gondole.longueurCm / 380) * 268));
  const dLen = Math.min(125, Math.max(95, (gondole.profondeurCm / 80) * 125));
  const totalHeightPx = compact ? 240 : 280;
  const levelStepY = totalHeightPx / levels;

  const wx = wLen * 0.92;
  const wy = -wLen * 0.25;
  const dx = -dLen * 0.72;
  const dy = -dLen * 0.44;

  // Helper to project (u in [0,1] along length, v in [0,1] along depth, zPx up)
  const pt = (u: number, v: number, zPx: number): [number, number] => [
    originX + u * wx + v * dx,
    originY + u * wy + v * dy - zPx,
  ];

  const toPoints = (coords: [number, number][]) => coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  // Caps for visual rendering of product boxes so SVG stays crisp and fast
  const maxDrawL = Math.min(result.nbLongueur, 14);
  const maxDrawH = Math.min(result.nbHauteur, 5);
  const maxDrawD = Math.min(result.nbProfondeur, 6);

  const uRatioPerProd = result.nbLongueur > 0 ? Math.min(1, (result.nbLongueur * produit.longueurCm) / gondole.longueurCm) / maxDrawL : 0;
  const vRatioPerProd = result.nbProfondeur > 0 ? Math.min(1, (result.nbProfondeur * produit.profondeurCm) / gondole.profondeurCm) / maxDrawD : 0;
  const hRatioTotal = result.nbHauteur > 0 ? Math.min(0.86, ((result.nbHauteur * produit.hauteurCm) / Math.max(1, gondole.hauteurNiveauCm)) * 0.86) : 0;
  const boxHeightPx = maxDrawH > 0 ? (levelStepY * hRatioTotal) / maxDrawH : 0;

  const svgHeight = compact ? 405 : 465;

  return (
    <svg
      viewBox={`0 0 560 ${svgHeight}`}
      className="w-full h-auto select-none"
      role="img"
      aria-label={`Schéma isométrique d'une gondole à ${levels} niveaux avec ${result.capaciteTotale} produits`}
    >
      <defs>
        <marker id="arrowRed" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626" />
        </marker>
        <marker id="arrowRedStart" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
          <path d="M7,1 L0,4 L7,7 Z" fill="#DC2626" />
        </marker>
        <marker id="arrowOrange" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#EA580C" />
        </marker>
        <marker id="arrowOrangeStart" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
          <path d="M7,1 L0,4 L7,7 Z" fill="#EA580C" />
        </marker>
        <marker id="arrowViolet" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#7C3AED" />
        </marker>
        <marker id="arrowVioletStart" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
          <path d="M7,1 L0,4 L7,7 Z" fill="#7C3AED" />
        </marker>
      </defs>

      {/* Subtle blueprint grid backdrop */}
      <rect x="0" y="0" width="560" height={svgHeight} rx="12" fill="#F8FAFC" />

      {/* Back panel of the gondola */}
      <polygon
        points={toPoints([
          pt(0, 1, 0),
          pt(1, 1, 0),
          pt(1, 1, totalHeightPx + 14),
          pt(0, 1, totalHeightPx + 14),
        ])}
        fill="#E2E8F0"
        stroke="#94A3B8"
        strokeWidth="1.5"
      />

      {/* Left vertical upright post */}
      <polygon
        points={toPoints([
          pt(0, 0.95, 0),
          pt(0, 1.03, 0),
          pt(0, 1.03, totalHeightPx + 16),
          pt(0, 0.95, totalHeightPx + 16),
        ])}
        fill="#64748B"
      />
      {/* Right vertical upright post */}
      <polygon
        points={toPoints([
          pt(0.98, 0.95, 0),
          pt(1.01, 1.03, 0),
          pt(1.01, 1.03, totalHeightPx + 16),
          pt(0.98, 0.95, totalHeightPx + 16),
        ])}
        fill="#475569"
      />

      {/* Draw each shelf level from bottom (0) to top (levels - 1) */}
      {Array.from({ length: levels }).map((_, idx) => {
        const z = idx * levelStepY;
        const isAllocated = idx < allocated;
        const shelfThickness = 5;

        return (
          <g key={idx}>
            {/* Shelf top surface */}
            <polygon
              points={toPoints([pt(0, 0, z), pt(1, 0, z), pt(1, 1, z), pt(0, 1, z)])}
              fill={isAllocated ? '#EEF2FF' : '#F1F5F9'}
              stroke="#64748B"
              strokeWidth="1.2"
            />
            {/* Shelf front edge */}
            <polygon
              points={toPoints([
                pt(0, 0, z),
                pt(1, 0, z),
                pt(1, 0, z - shelfThickness),
                pt(0, 0, z - shelfThickness),
              ])}
              fill={isAllocated ? '#4F46E5' : '#94A3B8'}
            />
            {/* Shelf left side edge */}
            <polygon
              points={toPoints([
                pt(0, 0, z),
                pt(0, 1, z),
                pt(0, 1, z - shelfThickness),
                pt(0, 0, z - shelfThickness),
              ])}
              fill="#CBD5E1"
              stroke="#64748B"
              strokeWidth="0.8"
            />

            {/* Level number label on the left */}
            <text
              x={pt(0, 1, z + 6)[0] - 18}
              y={pt(0, 1, z + 6)[1] + 4}
              fontSize="12"
              fontWeight="700"
              fill={isAllocated ? '#4F46E5' : '#94A3B8'}
              textAnchor="end"
            >
              Niv. {idx + 1}
            </text>

            {/* Draw product boxes on allocated shelves (draw back-to-front, bottom-to-top, right-to-left for correct occlusion) */}
            {isAllocated &&
              result.capacite1Niveau > 0 &&
              Array.from({ length: maxDrawD }).map((__, dInv) => {
                const dIdx = maxDrawD - 1 - dInv;
                const v0 = dIdx * vRatioPerProd + 0.015;
                const v1 = (dIdx + 1) * vRatioPerProd - 0.015;

                return Array.from({ length: maxDrawH }).map((___, hIdx) => {
                  const z0 = z + hIdx * boxHeightPx + 0.5;
                  const z1 = z + (hIdx + 1) * boxHeightPx - 1;

                  return Array.from({ length: maxDrawL }).map((____, lIdx) => {
                    const u0 = lIdx * uRatioPerProd + 0.008;
                    const u1 = (lIdx + 1) * uRatioPerProd - 0.008;

                    return (
                      <g key={`${dIdx}-${hIdx}-${lIdx}`}>
                        {/* Top face */}
                        <polygon
                          points={toPoints([pt(u0, v0, z1), pt(u1, v0, z1), pt(u1, v1, z1), pt(u0, v1, z1)])}
                          fill={produit.couleur}
                          fillOpacity="0.72"
                          stroke="#FFFFFF"
                          strokeWidth="0.6"
                        />
                        {/* Front face */}
                        <polygon
                          points={toPoints([pt(u0, v0, z0), pt(u1, v0, z0), pt(u1, v0, z1), pt(u0, v0, z1)])}
                          fill={produit.couleur}
                          fillOpacity="0.95"
                          stroke="#FFFFFF"
                          strokeWidth="0.6"
                        />
                        {/* Left face */}
                        <polygon
                          points={toPoints([pt(u0, v0, z0), pt(u0, v1, z0), pt(u0, v1, z1), pt(u0, v0, z1)])}
                          fill={produit.couleur}
                          fillOpacity="0.55"
                          stroke="#FFFFFF"
                          strokeWidth="0.6"
                        />
                      </g>
                    );
                  });
                });
              })}
          </g>
        );
      })}

      {/* Dimension Arrow: Longueur (Linéaire au sol) - RED */}
      {(() => {
        const p1 = pt(0, -0.18, -12);
        const p2 = pt(1, -0.18, -12);
        const midX = (p1[0] + p2[0]) / 2;
        const midY = (p1[1] + p2[1]) / 2;
        return (
          <g>
            <line
              x1={p1[0]}
              y1={p1[1]}
              x2={p2[0]}
              y2={p2[1]}
              stroke="#DC2626"
              strokeWidth="2.5"
              markerStart="url(#arrowRedStart)"
              markerEnd="url(#arrowRed)"
            />
            <rect x={midX - 54} y={midY + 6} width="108" height="22" rx="4" fill="#FEF2F2" stroke="#FECACA" />
            <text x={midX} y={midY + 21} fontSize="11.5" fontWeight="700" fill="#DC2626" textAnchor="middle" className="font-mono">
              L = {formatFrNumber(gondole.longueurCm)} cm
            </text>
          </g>
        );
      })()}

      {/* Dimension Arrow: Profondeur - ORANGE */}
      {(() => {
        const p1 = pt(-0.08, 0, -10);
        const p2 = pt(-0.08, 1, -10);
        const midX = (p1[0] + p2[0]) / 2 - 42;
        const midY = (p1[1] + p2[1]) / 2 + 12;
        return (
          <g>
            <line
              x1={p1[0]}
              y1={p1[1]}
              x2={p2[0]}
              y2={p2[1]}
              stroke="#EA580C"
              strokeWidth="2.5"
              markerStart="url(#arrowOrangeStart)"
              markerEnd="url(#arrowOrange)"
            />
            <rect x={midX - 46} y={midY - 8} width="92" height="22" rx="4" fill="#FFF7ED" stroke="#FED7AA" />
            <text x={midX} y={midY + 7} fontSize="11.5" fontWeight="700" fill="#EA580C" textAnchor="middle" className="font-mono">
              P = {formatFrNumber(gondole.profondeurCm)} cm
            </text>
          </g>
        );
      })()}

      {/* Dimension Arrow: Hauteur entre 2 niveaux - VIOLET */}
      {levels >= 2 &&
        (() => {
          const p1 = pt(1.06, 0, 0);
          const p2 = pt(1.06, 0, levelStepY);
          const midX = p1[0] + 10;
          const midY = (p1[1] + p2[1]) / 2;
          return (
            <g>
              <line
                x1={p1[0]}
                y1={p1[1]}
                x2={p2[0]}
                y2={p2[1]}
                stroke="#7C3AED"
                strokeWidth="2.5"
                markerStart="url(#arrowVioletStart)"
                markerEnd="url(#arrowViolet)"
              />
              <rect x={midX} y={midY - 11} width="92" height="22" rx="4" fill="#F5F3FF" stroke="#DDD6FE" />
              <text x={midX + 46} y={midY + 4} fontSize="11.5" fontWeight="700" fill="#7C3AED" textAnchor="middle" className="font-mono">
                H = {formatFrNumber(gondole.hauteurNiveauCm)} cm
              </text>
            </g>
          );
        })()}

    </svg>
  );
};

const FrontShelfView: React.FC<{
  gondole: GondoleSpec;
  produit: ProduitSpec;
  result: StockageResult;
}> = ({ gondole, produit, result }) => {
  const shelfW = 440;
  const shelfH = 200;
  const startX = 60;
  const startY = 60;

  const prodPxW = (produit.longueurCm / Math.max(1, gondole.longueurCm)) * shelfW;
  const prodPxH = (produit.hauteurCm / Math.max(1, gondole.hauteurNiveauCm)) * shelfH;

  const drawL = Math.min(result.nbLongueur, 40);
  const drawH = Math.min(result.nbHauteur, 15);
  const usedW = result.nbLongueur * prodPxW;
  const usedH = result.nbHauteur * prodPxH;

  return (
    <svg viewBox="0 0 560 330" className="w-full h-auto select-none" role="img" aria-label="Vue de face d'un niveau de gondole">
      <rect x="0" y="0" width="560" height="330" rx="12" fill="#F8FAFC" />

      <text x={startX} y="28" fontSize="12" fontWeight="700" fill="#0F172A">
        Vue de face d&apos;1 niveau — Facing ({result.nbLongueur} produits) × Hauteur ({result.nbHauteur} produits)
      </text>

      {/* Shelf interior */}
      <rect x={startX} y={startY} width={shelfW} height={shelfH} fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />

      {/* Unused space highlight */}
      {result.perteLongueurCm > 0 && result.nbLongueur > 0 && (
        <rect
          x={startX + usedW}
          y={startY}
          width={Math.max(0, shelfW - usedW)}
          height={shelfH}
          fill="#FEF3C7"
          fillOpacity="0.65"
        />
      )}
      {result.perteHauteurCm > 0 && result.nbHauteur > 0 && (
        <rect
          x={startX}
          y={startY}
          width={shelfW}
          height={Math.max(0, shelfH - usedH)}
          fill="#FEF3C7"
          fillOpacity="0.45"
        />
      )}

      {/* Product grid */}
      {result.nbLongueur > 0 &&
        result.nbHauteur > 0 &&
        Array.from({ length: drawH }).map((_, row) =>
          Array.from({ length: drawL }).map((__, col) => (
            <rect
              key={`${row}-${col}`}
              x={startX + col * prodPxW + 1}
              y={startY + shelfH - (row + 1) * prodPxH + 1}
              width={Math.max(2, prodPxW - 2)}
              height={Math.max(2, prodPxH - 2)}
              rx="2"
              fill={produit.couleur}
              fillOpacity="0.88"
              stroke="#FFFFFF"
              strokeWidth="1"
            />
          ))
        )}

      {/* Shelf base bar */}
      <rect x={startX - 4} y={startY + shelfH} width={shelfW + 8} height="8" rx="2" fill="#4F46E5" />

      {/* Bottom dimension */}
      <line x1={startX} y1={startY + shelfH + 28} x2={startX + shelfW} y2={startY + shelfH + 28} stroke="#DC2626" strokeWidth="2" />
      <text x={startX + shelfW / 2} y={startY + shelfH + 46} fontSize="11.5" fontWeight="700" fill="#DC2626" textAnchor="middle" className="font-mono">
        Linéaire au sol = {formatFrNumber(gondole.longueurCm)} cm ({result.nbLongueur} × {formatFrNumber(produit.longueurCm)} cm · reste {formatFrNumber(result.perteLongueurCm)} cm)
      </text>

      {/* Left height dimension */}
      <line x1={startX - 18} y1={startY} x2={startX - 18} y2={startY + shelfH} stroke="#7C3AED" strokeWidth="2" />
      <text
        x={startX - 24}
        y={startY + shelfH / 2}
        fontSize="11"
        fontWeight="700"
        fill="#7C3AED"
        textAnchor="middle"
        transform={`rotate(-90 ${startX - 24} ${startY + shelfH / 2})`}
        className="font-mono"
      >
        H = {formatFrNumber(gondole.hauteurNiveauCm)} cm
      </text>
    </svg>
  );
};

const ProfileShelfView: React.FC<{
  gondole: GondoleSpec;
  produit: ProduitSpec;
  result: StockageResult;
}> = ({ gondole, produit, result }) => {
  const shelfD = 360;
  const shelfH = 200;
  const startX = 110;
  const startY = 60;

  const prodPxD = (produit.profondeurCm / Math.max(1, gondole.profondeurCm)) * shelfD;
  const prodPxH = (produit.hauteurCm / Math.max(1, gondole.hauteurNiveauCm)) * shelfH;

  const drawD = Math.min(result.nbProfondeur, 40);
  const drawH = Math.min(result.nbHauteur, 15);
  const usedD = result.nbProfondeur * prodPxD;

  return (
    <svg viewBox="0 0 560 330" className="w-full h-auto select-none" role="img" aria-label="Vue de profil d'un niveau de gondole">
      <rect x="0" y="0" width="560" height="330" rx="12" fill="#F8FAFC" />

      <text x={startX - 30} y="28" fontSize="12" fontWeight="700" fill="#0F172A">
        Vue de profil (côté) — Profondeur ({result.nbProfondeur} produits) × Hauteur ({result.nbHauteur} produits)
      </text>

      {/* Gondola back wall */}
      <rect x={startX + shelfD} y={startY - 12} width="10" height={shelfH + 22} fill="#64748B" rx="2" />
      <text x={startX + shelfD + 20} y={startY + shelfH / 2} fontSize="11" fontWeight="600" fill="#475569">
        Fond du rayon
      </text>

      {/* Shelf interior */}
      <rect x={startX} y={startY} width={shelfD} height={shelfH} fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />

      {/* Unused depth */}
      {result.perteProfondeurCm > 0 && result.nbProfondeur > 0 && (
        <rect
          x={startX + usedD}
          y={startY}
          width={Math.max(0, shelfD - usedD)}
          height={shelfH}
          fill="#FEF3C7"
          fillOpacity="0.65"
        />
      )}

      {/* Product grid */}
      {result.nbProfondeur > 0 &&
        result.nbHauteur > 0 &&
        Array.from({ length: drawH }).map((_, row) =>
          Array.from({ length: drawD }).map((__, col) => (
            <rect
              key={`${row}-${col}`}
              x={startX + col * prodPxD + 1}
              y={startY + shelfH - (row + 1) * prodPxH + 1}
              width={Math.max(2, prodPxD - 2)}
              height={Math.max(2, prodPxH - 2)}
              rx="2"
              fill={produit.couleur}
              fillOpacity="0.82"
              stroke="#FFFFFF"
              strokeWidth="1"
            />
          ))
        )}

      {/* Shelf base bar */}
      <rect x={startX - 4} y={startY + shelfH} width={shelfD + 14} height="8" rx="2" fill="#EA580C" />

      {/* Front client side label */}
      <text x={startX - 12} y={startY + shelfH / 2} fontSize="11" fontWeight="600" fill="#0F172A" textAnchor="end">
        Allée client
      </text>

      {/* Bottom depth dimension */}
      <line x1={startX} y1={startY + shelfH + 28} x2={startX + shelfD} y2={startY + shelfH + 28} stroke="#EA580C" strokeWidth="2" />
      <text x={startX + shelfD / 2} y={startY + shelfH + 46} fontSize="11.5" fontWeight="700" fill="#EA580C" textAnchor="middle" className="font-mono">
        Profondeur = {formatFrNumber(gondole.profondeurCm)} cm ({result.nbProfondeur} × {formatFrNumber(produit.profondeurCm)} cm · reste {formatFrNumber(result.perteProfondeurCm)} cm)
      </text>
    </svg>
  );
};
