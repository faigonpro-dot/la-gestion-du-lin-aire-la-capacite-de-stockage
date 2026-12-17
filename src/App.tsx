import { useState } from 'react';
import { Award, BookOpen, Calculator, FileText, SlidersHorizontal } from 'lucide-react';
import { CoursePage } from './components/CoursePage';
import { SimulatorPage } from './components/SimulatorPage';
import { ExercisesPage } from './components/ExercisesPage';
import { GuidedCasePage } from './components/GuidedCasePage';
import { AssessmentPage } from './components/AssessmentPage';

type TabId = 'cours' | 'simulateur' | 'exercices' | 'etude' | 'evaluation';

const NAV_ITEMS: { id: TabId; label: string; icon: typeof BookOpen }[] = [
  { id: 'cours', label: 'Présentation et cours', icon: BookOpen },
  { id: 'simulateur', label: 'Simulateur interactif', icon: SlidersHorizontal },
  { id: 'exercices', label: "Exercices d'entraînement", icon: Calculator },
  { id: 'etude', label: 'Étude de cas guidée', icon: FileText },
  { id: 'evaluation', label: 'Évaluation des compétences', icon: Award },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('cours');

  const handleNavigate = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Indigo Banner */}
      <header className="bg-[#231955] text-white no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleNavigate('cours')}
            className="text-base sm:text-xl font-bold tracking-tight text-white whitespace-nowrap truncate cursor-pointer"
          >
            La gestion du linéaire : La capacité de stockage
          </button>

          <div className="hidden md:flex items-center text-xs font-medium text-indigo-200 whitespace-nowrap shrink-0">
            <span>Filières commerciales de la voie professionnelle</span>
          </div>
        </div>

        {/* 5-Tab Menu Bar matching reference navigation */}
        <nav
          aria-label="Navigation principale"
          className="bg-white border-b border-slate-200 shadow-xs"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3 py-3 overflow-x-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-2 lg:py-2.5 rounded-xl text-xs lg:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      isActive
                        ? 'bg-[#543BF7] text-white shadow-sm'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {activeTab === 'cours' && <CoursePage />}
        {activeTab === 'simulateur' && <SimulatorPage />}
        {activeTab === 'exercices' && <ExercisesPage />}
        {activeTab === 'etude' && <GuidedCasePage />}
        {activeTab === 'evaluation' && <AssessmentPage />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center space-y-1">
          <p className="text-xs sm:text-sm font-bold text-slate-900">
            Réalisé par F. AIGON - Enseignant Éco-Gestion pour les sections de Commerce &amp; de Vente en formation professionnelle
          </p>
          <p className="text-xs sm:text-sm text-slate-700">
            Cette application permet aux élèves de s’entraîner à déterminer la capacité de stockage et à en comprendre l’intérêt.
          </p>
        </div>
      </footer>
    </div>
  );
}
