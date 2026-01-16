
import React from 'react';

interface LiveMatchesViewProps {
  matches: any[];
  loading: boolean;
  onRefresh: () => void;
  sources?: { title: string; uri: string }[];
}

const LiveMatchesView: React.FC<LiveMatchesViewProps> = ({ matches, loading, onRefresh, sources }) => {
  // Group matches by league
  const groupedMatches: { [key: string]: any[] } = {};
  matches.forEach(match => {
    if (!groupedMatches[match.league]) {
      groupedMatches[match.league] = [];
    }
    groupedMatches[match.league].push(match);
  });

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <h2 className="text-5xl font-black italic uppercase text-white tracking-tighter">Em Direto</h2>
            <div className="bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              <span className="text-red-500 text-[10px] font-black uppercase tracking-widest">Live</span>
            </div>
          </div>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">
            Monitoria Real-Time via SofaScore & Premier Bet Live
          </p>
        </div>
        
        <button 
          onClick={onRefresh}
          disabled={loading}
          className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 text-red-500 px-6 py-3 rounded-2xl hover:bg-red-500 hover:text-white transition-all disabled:opacity-50 shadow-xl active:scale-95"
        >
          <span className={loading ? 'animate-spin' : ''}>🔄</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Atualizar Placar</span>
        </button>
      </div>

      {loading ? (
        <div className="space-y-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-40 bg-slate-800/30 rounded-[2.5rem] animate-pulse border border-white/5"></div>
          ))}
        </div>
      ) : Object.keys(groupedMatches).length > 0 ? (
        <div className="space-y-12">
          {Object.entries(groupedMatches).map(([league, leagueMatches], idx) => (
            <div key={idx} className="bg-[#1e293b]/20 border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-md">
              <div className="bg-[#0f172a]/80 px-8 py-5 flex justify-between items-center border-b border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-5 bg-red-500 rounded-full"></div>
                  <h3 className="text-base font-black text-white uppercase tracking-tighter italic">{league}</h3>
                </div>
                <div className="hidden md:block text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">Live Odds 1X2</div>
              </div>

              <div className="divide-y divide-white/5">
                {leagueMatches.map((game, gIdx) => {
                  const oddsArr = game.odds ? game.odds.split('-').map((o: string) => o.trim()) : ["-", "-", "-"];
                  return (
                    <div key={gIdx} className="px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between hover:bg-white/[0.03] transition-all group gap-8">
                      <div className="flex items-center gap-8 flex-1 w-full justify-between md:justify-start">
                        {/* Time/Status */}
                        <div className="flex flex-col items-center shrink-0 min-w-[70px]">
                          <span className="text-red-500 font-black text-lg italic">{game.minute}</span>
                          <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{game.status}</span>
                        </div>

                        {/* Matchup & Score */}
                        <div className="flex items-center gap-4 md:gap-10 flex-1 justify-center">
                          <div className="flex flex-col items-end flex-1">
                             <span className="text-lg md:text-xl font-black text-white uppercase italic text-right group-hover:text-red-400 transition-colors">{game.teamA}</span>
                          </div>
                          
                          <div className="flex items-center gap-2 bg-[#0f172a] px-5 py-3 rounded-2xl border border-white/10 shadow-inner">
                            <span className="text-2xl font-black text-white">{game.scoreA}</span>
                            <span className="text-slate-600 font-black text-xs">-</span>
                            <span className="text-2xl font-black text-white">{game.scoreB}</span>
                          </div>

                          <div className="flex flex-col items-start flex-1">
                             <span className="text-lg md:text-xl font-black text-white uppercase italic text-left group-hover:text-red-400 transition-colors">{game.teamB}</span>
                          </div>
                        </div>
                      </div>

                      {/* Live Odds */}
                      <div className="grid grid-cols-3 gap-3 w-full md:w-56 shrink-0">
                        {oddsArr.map((odd: string, oIdx: number) => (
                          <div key={oIdx} className="relative group/odd">
                            <button className="w-full bg-[#0f172a] border border-red-500/10 rounded-2xl py-3 px-2 text-center hover:border-red-500/50 hover:text-red-500 transition-all shadow-xl active:scale-95">
                              <span className="text-xs font-black italic">{odd}</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {sources && sources.length > 0 && (
            <div className="mt-12 bg-red-900/10 p-6 rounded-3xl border border-red-900/20">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Monitoria Grounding em Tempo Real</h4>
              <div className="flex flex-wrap gap-4">
                {sources.map((src, i) => (
                  <a 
                    key={i} 
                    href={src.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold text-red-400 hover:text-red-300 bg-red-500/5 px-4 py-2 rounded-full border border-red-500/10 transition-all"
                  >
                    {src.title} ↗
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-[#1e293b]/20 rounded-[3rem] p-32 border-2 border-dashed border-white/5 text-center">
          <div className="w-24 h-24 bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-8 opacity-40">🏟️</div>
          <p className="text-slate-500 font-black uppercase italic tracking-[0.5em] text-2xl leading-tight">
            Nenhum jogo em direto<br/>no momento.
          </p>
          <p className="text-sm text-slate-600 mt-6 font-medium italic">Consulte a aba 'Jogos' para ver os próximos confrontos.</p>
        </div>
      )}
    </div>
  );
};

export default LiveMatchesView;
