import React from 'react';
import { 
  EyeOff, 
  Eye, 
  BookOpen, 
  Bot, 
  Scale, 
  Layers,
  Sparkles,
  LayoutDashboard
} from 'lucide-react';

interface NavbarProps {
  blindScreening: boolean;
  onToggleBlindScreening: () => void;
  onOpenArchitecture: () => void;
  onToggleCopilot: () => void;
  onOpenComparison: () => void;
  selectedCount: number;
  activeTab: 'screening' | 'comparison' | 'jobs';
  setActiveTab: (tab: 'screening' | 'comparison' | 'jobs') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  blindScreening,
  onToggleBlindScreening,
  onOpenArchitecture,
  onToggleCopilot,
  onOpenComparison,
  selectedCount,
  activeTab,
  setActiveTab,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#161616] text-white border-b border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Zone 1: Brand Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center font-bold text-base text-white shadow-sm">
            S
          </div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-semibold tracking-tight text-white uppercase">
              SmartScreen
            </h1>
            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-gray-300 border border-white/10">
              IBM Watson
            </span>
          </div>
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-gray-800 text-xs font-medium">
          <button
            onClick={() => setActiveTab('screening')}
            className={`px-3.5 py-1.5 rounded-md transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'screening'
                ? 'bg-blue-600 text-white shadow-sm font-semibold'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            Dashboard & Ranking
          </button>
          
          <button
            onClick={() => {
              setActiveTab('comparison');
              onOpenComparison();
            }}
            className={`px-3.5 py-1.5 rounded-md transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'comparison'
                ? 'bg-blue-600 text-white shadow-sm font-semibold'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            Comparison Matrix
            {selectedCount > 0 && (
              <span className="ml-1 text-[10px] px-1.5 py-0.2 rounded-full bg-blue-500 text-white font-bold">
                {selectedCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-3.5 py-1.5 rounded-md transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'jobs'
                ? 'bg-blue-600 text-white shadow-sm font-semibold'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Job Profiles & Weights
          </button>
        </nav>

        {/* Zone 3: Primary Actions */}
        <div className="flex items-center gap-2.5">
          {/* Blind Screening Switch */}
          <button
            onClick={onToggleBlindScreening}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 border transition-all whitespace-nowrap cursor-pointer ${
              blindScreening
                ? 'bg-emerald-950 text-emerald-300 border-emerald-700 shadow-sm'
                : 'bg-gray-900 text-gray-300 border-gray-700 hover:bg-gray-800 hover:text-white'
            }`}
          >
            {blindScreening ? (
              <>
                <EyeOff className="w-3.5 h-3.5 text-emerald-400" />
                Blind Screening: ON
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-gray-400" />
                Blind Screening: OFF
              </>
            )}
          </button>

          {/* AI Copilot Drawer Trigger */}
          <button
            onClick={onToggleCopilot}
            className="px-3 py-1.5 rounded-md text-xs font-semibold bg-blue-600/15 text-blue-400 border border-blue-500/30 hover:bg-blue-600/30 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Bot className="w-3.5 h-3.5 text-blue-400" />
            AI Copilot
          </button>

          {/* Project Architecture */}
          <button
            onClick={onOpenArchitecture}
            className="px-3 py-1.5 rounded-md text-xs font-semibold bg-gray-900 text-gray-200 border border-gray-700 hover:bg-gray-800 hover:text-white transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-blue-400" />
            Architecture
          </button>
        </div>
      </div>
    </header>
  );
};
