
import React from 'react';
import { AppTab } from '../types';

interface NavigationProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: AppTab.HOME, label: 'Início', icon: '🏠' },
    { id: AppTab.TODAY_GAMES, label: 'Jogos', icon: '⚽' },
    { id: AppTab.LIVE, label: 'Ao Vivo', icon: '🔴' },
    { id: AppTab.PREDICTIONS, label: 'Palpites', icon: '📈' },
    { id: AppTab.ANALYSIS, label: 'Análises', icon: '🔍' },
    { id: AppTab.TOOLS, label: 'IA Banners', icon: '🎨' },
    { id: AppTab.ABOUT, label: 'Sobre', icon: 'ℹ️' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0f172a] border-t border-white/5 md:relative md:border-none md:bg-transparent md:p-0">
      <div className="flex justify-around items-center max-w-7xl mx-auto p-2 md:justify-end md:gap-4 lg:gap-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 transition-all px-3 py-2 rounded-xl group relative ${
              activeTab === tab.id
                ? 'text-[#10b981] bg-[#10b981]/10 shadow-lg shadow-[#10b981]/5'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <span className="text-xl md:hidden">
              {tab.id === AppTab.LIVE ? (
                <span className="relative flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 flex items-center justify-center text-[10px] text-white font-bold">L</span>
                </span>
              ) : tab.icon}
            </span>
            <span className="text-[10px] font-black uppercase tracking-widest md:text-xs lg:text-sm whitespace-nowrap">
              {tab.label}
              {tab.id === AppTab.LIVE && (
                <span className="hidden md:inline-block ml-1.5 w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              )}
            </span>
            {activeTab === tab.id && <div className="hidden md:block w-4 h-1 bg-[#10b981] rounded-full mt-0.5"></div>}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
