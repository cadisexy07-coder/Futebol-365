
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import MatchCard from './components/MatchCard';
import AnalysisView from './components/AnalysisView';
import ToolsView from './components/ToolsView';
import TodayMatchesView from './components/TodayMatchesView';
import LiveMatchesView from './components/LiveMatchesView';
import { GeminiService } from './services/geminiService';
import { AppTab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [liveMatches, setLiveMatches] = useState<any[]>([]);
  const [matchSources, setMatchSources] = useState<{ title: string; uri: string }[]>([]);
  const [loadingMatches, setLoadingMatches] = useState(false);

  // Live Score State
  const [inGameMatches, setInGameMatches] = useState<any[]>([]);
  const [liveSources, setLiveSources] = useState<{ title: string; uri: string }[]>([]);
  const [loadingLive, setLoadingLive] = useState(false);

  const fetchLiveMatches = async () => {
    setLoadingMatches(true);
    try {
      const { text, sources } = await GeminiService.getTodayMatches();
      setMatchSources(sources);
      
      if (text.includes("SEM_JOGOS_CONFIRMADOS")) {
        setLiveMatches([]);
        return;
      }

      const lines = text.split('\n').filter(line => line.includes('|'));
      const parsed = lines.map(line => {
        const parts = line.split('|').map(p => p.trim());
        if (parts.length >= 8) {
          return {
            date: parts[0],
            time: parts[1],
            league: parts[2],
            teamA: parts[3],
            teamB: parts[4],
            prediction: parts[5],
            odds: parts[6],
            correctScore: parts[7],
            probability: parts[8] || "75"
          };
        }
        return null;
      }).filter(Boolean);
      setLiveMatches(parsed);
    } catch (error) {
      console.error("Erro ao carregar jogos", error);
      setLiveMatches([]);
      setMatchSources([]);
    } finally {
      setLoadingMatches(false);
    }
  };

  const fetchInGameMatches = async () => {
    setLoadingLive(true);
    try {
      const { text, sources } = await GeminiService.getLiveMatches();
      setLiveSources(sources);

      if (text.includes("SEM_JOGOS_AO_VIVO")) {
        setInGameMatches([]);
        return;
      }

      const lines = text.split('\n').filter(line => line.includes('|'));
      const parsed = lines.map(line => {
        const parts = line.split('|').map(p => p.trim());
        if (parts.length >= 8) {
          return {
            league: parts[0],
            teamA: parts[1],
            scoreA: parts[2],
            scoreB: parts[3],
            teamB: parts[4],
            minute: parts[5],
            status: parts[6],
            odds: parts[7]
          };
        }
        return null;
      }).filter(Boolean);
      setInGameMatches(parsed);
    } catch (error) {
      console.error("Erro ao carregar jogos ao vivo", error);
      setInGameMatches([]);
    } finally {
      setLoadingLive(false);
    }
  };

  useEffect(() => {
    if (activeTab === AppTab.HOME || activeTab === AppTab.PREDICTIONS || activeTab === AppTab.TODAY_GAMES) {
      if (liveMatches.length === 0) fetchLiveMatches();
    }
    if (activeTab === AppTab.LIVE) {
      fetchInGameMatches();
    }
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return (
          <div className="max-w-7xl mx-auto px-4 py-12">
            <header className="mb-20 text-center relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-black text-white/5 italic select-none pointer-events-none">365</div>
              <div className="inline-block bg-[#10b981] text-white text-[10px] font-black px-4 py-1.5 rounded-full mb-6 uppercase tracking-[0.3em] shadow-2xl shadow-[#10b981]/20">
                AUDITORIA DE ELITE • BEYOND DATA
              </div>
              <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter mb-6 italic leading-none relative z-10">
                FUTEBOL<span className="text-[#10b981]">365</span>
              </h1>
              <p className="text-slate-400 text-xl md:text-2xl max-w-2xl mx-auto font-medium leading-tight opacity-80 relative z-10 italic">
                A convergência entre análise tática real e inteligência preditiva avançada.
              </p>
            </header>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
              {/* Main Feed Section */}
              <div className="lg:col-span-2 space-y-10">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex flex-col">
                    <h2 className="text-4xl font-black flex items-center gap-4 text-white tracking-tighter uppercase italic">
                      <div className="w-2.5 h-10 bg-[#10b981] rounded-full"></div>
                      Analíticos de Destaque
                    </h2>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mt-2">Dicas auditadas 24/7</p>
                  </div>
                  <button 
                    onClick={fetchLiveMatches}
                    className="p-3 bg-slate-800/50 rounded-2xl hover:bg-[#10b981]/10 hover:text-[#10b981] border border-[#334155] transition-all"
                  >
                    <span className={loadingMatches ? 'animate-spin block' : ''}>🔄</span>
                  </button>
                </div>

                {loadingMatches ? (
                  <div className="space-y-6">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="h-44 bg-[#1e293b]/50 rounded-[2.5rem] animate-pulse border border-[#334155]"></div>
                    ))}
                  </div>
                ) : liveMatches.length > 0 ? (
                  <div className="space-y-6">
                    {liveMatches.slice(0, 5).map((m, idx) => (
                      <MatchCard key={idx} {...m} index={idx} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-[#1e293b]/20 rounded-[3rem] p-20 border border-[#334155] border-dashed text-center">
                    <p className="text-slate-600 font-black uppercase italic tracking-[0.5em] text-xl opacity-40">Processando Calendários...</p>
                  </div>
                )}
              </div>

              {/* Sidebar Section (Winning Gang Style) */}
              <div className="space-y-12">
                <div className="bg-gradient-to-br from-[#10b981] to-[#059669] rounded-[3rem] p-10 text-[#064e3b] shadow-2xl relative overflow-hidden flex flex-col justify-between h-[650px] border-4 border-[#10b981]/20 group">
                  <div className="absolute top-0 right-0 p-10 opacity-10 font-black text-9xl italic">365</div>
                  
                  <div className="relative z-10 space-y-8">
                    <div className="w-16 h-1 w-12 bg-[#064e3b] rounded-full"></div>
                    <h3 className="text-7xl font-black leading-[0.9] italic uppercase tracking-tighter">ESTRATÉGIA<br/>WINNING<br/>GANG</h3>
                    <p className="font-bold text-2xl leading-tight tracking-tight opacity-90 italic">"A disciplina vence o mercado."</p>
                  </div>

                  <div className="relative z-10 space-y-6">
                    <div className="bg-[#064e3b]/10 backdrop-blur-sm border border-[#064e3b]/20 rounded-2xl p-6">
                      <p className="text-xs font-black uppercase tracking-widest opacity-70 mb-2">Metodologia VIP</p>
                      <p className="text-sm font-bold leading-relaxed">Foco em mercados de Over/Under e Handicap baseado em volume real de jogo.</p>
                    </div>
                    <button 
                      onClick={() => setActiveTab(AppTab.ANALYSIS)}
                      className="w-full bg-[#064e3b] text-white font-black py-6 rounded-[2rem] hover:bg-black transition-all shadow-2xl active:scale-95 text-lg uppercase tracking-widest"
                    >
                      Metodologia VIP
                    </button>
                  </div>
                </div>

                <div className="bg-[#1e293b]/50 border border-[#334155] rounded-[2.5rem] p-8 space-y-6">
                   <h4 className="text-white font-black uppercase italic tracking-tighter text-xl">Top Ligas Hoje</h4>
                   <div className="grid grid-cols-2 gap-3">
                      {['Girabola', 'Premier League', 'LaLiga', 'Serie A'].map(liga => (
                        <div key={liga} className="bg-[#0f172a] p-4 rounded-2xl border border-[#334155] text-center">
                           <span className="text-[10px] font-black text-slate-500 uppercase block mb-1">{liga}</span>
                           <span className="text-[#10b981] text-xs font-bold">LIVE DATA</span>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </section>
          </div>
        );
      case AppTab.TODAY_GAMES:
        return <TodayMatchesView matches={liveMatches} loading={loadingMatches} onRefresh={fetchLiveMatches} sources={matchSources} />;
      case AppTab.LIVE:
        return <LiveMatchesView matches={inGameMatches} loading={loadingLive} onRefresh={fetchInGameMatches} sources={liveSources} />;
      case AppTab.PREDICTIONS:
        return (
          <div className="max-w-7xl mx-auto px-4 py-16">
            <h2 className="text-6xl font-black mb-16 italic uppercase tracking-tighter text-white text-center">Arquivo de Prognósticos</h2>
            <div className="space-y-6 max-w-4xl mx-auto">
               {liveMatches.length > 0 ? liveMatches.map((m, idx) => (
                  <MatchCard key={idx} {...m} index={idx} />
               )) : <div className="col-span-full py-32 text-center text-slate-700 font-black italic text-3xl uppercase opacity-20 tracking-[0.3em]">IA Auditando Arquivos...</div>}
            </div>
          </div>
        );
      case AppTab.ANALYSIS:
        return <AnalysisView />;
      case AppTab.TOOLS:
        return <ToolsView />;
      case AppTab.ABOUT:
        return (
          <div className="max-w-5xl mx-auto px-4 py-24 text-center">
            <h2 className="text-8xl font-black text-white mb-12 italic uppercase tracking-tighter">HUB PREMIUM</h2>
            <p className="text-slate-400 text-2xl leading-relaxed mb-20 font-medium italic opacity-80 max-w-4xl mx-auto">
              "Futebol 365 utiliza tecnologia neural para analisar SofaScore e Premier Bet. Nossa missão é entregar apenas fatos reais e palpites baseados em lógica pura."
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0 flex flex-col bg-[#0f172a] selection:bg-[#10b981] selection:text-white">
      <div className="bg-[#0f172a]/95 backdrop-blur-2xl border-b border-white/5 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-24">
           <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setActiveTab(AppTab.HOME)}>
            <div className="w-12 h-12 bg-[#10b981] rounded-[1.2rem] flex items-center justify-center font-black text-[#0f172a] shadow-2xl shadow-[#10b981]/30 group-hover:rotate-[15deg] transition-transform text-xl">365</div>
            <span className="text-3xl font-black tracking-tighter text-white uppercase italic">FUTEBOL<span className="text-[#10b981]">365</span></span>
          </div>
          <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </div>

      <main className="flex-1">
        {renderContent()}
      </main>

      <footer className="bg-[#020617] border-t border-white/5 py-32 px-6 hidden md:block">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20 text-center md:text-left">
          <div className="col-span-1">
             <div className="flex items-center gap-4 mb-10 justify-center md:justify-start">
              <div className="w-10 h-10 bg-[#10b981] rounded-2xl flex items-center justify-center font-black text-[#0f172a] text-sm shadow-xl">365</div>
              <span className="text-2xl font-black tracking-tighter text-white italic">FUTEBOL<span className="text-[#10b981]">365</span></span>
            </div>
            <p className="text-base text-slate-500 leading-relaxed font-semibold opacity-70">A única central auditada de Angola. Confrontos reais e em direto.</p>
          </div>
          <div>
            <h4 className="font-black mb-10 text-slate-400 uppercase text-[11px] tracking-[0.5em]">Veracidade</h4>
            <ul className="text-[13px] text-slate-600 space-y-5 font-black uppercase italic tracking-tighter">
              <li>• SofaScore Grounding</li>
              <li>• Premier Bet Live</li>
              <li>• Lógica Winning Gang</li>
              <li>• Predicd Integration</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black mb-10 text-slate-400 uppercase text-[11px] tracking-[0.5em]">Tecnologia</h4>
            <ul className="text-[13px] text-slate-600 space-y-5 font-black uppercase italic tracking-tighter">
              <li className="hover:text-[#10b981] cursor-pointer" onClick={() => setActiveTab(AppTab.TOOLS)}>IA Banners</li>
              <li className="hover:text-[#10b981] cursor-pointer" onClick={() => setActiveTab(AppTab.ANALYSIS)}>Live Audit</li>
              <li>Neural Predictor v3</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black mb-10 text-slate-400 uppercase text-[11px] tracking-[0.5em]">VIP Angola</h4>
            <ul className="text-[13px] text-slate-600 space-y-5 font-black uppercase italic tracking-tighter">
              <li className="hover:text-white transition-colors">VIP@FUTEBOL365.AO</li>
              <li className="text-[#10b981]">LUANDA • BENGUELA • HUAMBO</li>
              <li className="flex gap-8 mt-10 justify-center md:justify-start">
                <div className="w-12 h-12 rounded-2xl bg-[#1e293b] flex items-center justify-center hover:bg-[#10b981] hover:text-[#0f172a] transition-all cursor-pointer font-black text-sm shadow-2xl">IG</div>
                <div className="w-12 h-12 rounded-2xl bg-[#1e293b] flex items-center justify-center hover:bg-[#10b981] hover:text-[#0f172a] transition-all cursor-pointer font-black text-sm shadow-2xl">TG</div>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-32 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[11px] text-slate-600 font-black uppercase tracking-[0.6em] gap-8">
          <span className="opacity-40">© 2024 FUTEBOL 365 PREMIUM • ANGOLA</span>
          <div className="flex gap-12 text-[#10b981]">
            <span>RESPONSIBLE GAMING (+18)</span>
            <span className="opacity-40">TRUTH-CHECK ENGINE</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
