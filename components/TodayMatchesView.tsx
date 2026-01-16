
import React from 'react';
import LeagueGrid from './LeagueGrid';

interface TodayMatchesViewProps {
  matches: any[];
  loading: boolean;
  onRefresh: () => void;
  sources?: { title: string; uri: string }[];
}

const TodayMatchesView: React.FC<TodayMatchesViewProps> = ({ matches, loading, onRefresh, sources }) => {
  const groupedMatches: { [key: string]: any[] } = {};
  matches.forEach(match => {
    if (!groupedMatches[match.league]) {
      groupedMatches[match.league] = [];
    }
    groupedMatches[match.league].push(match);
  });

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div>
          <h2 className="text-5xl font-black italic uppercase text-white tracking-tighter">Próximos Confrontos</h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mt-2">
            Auditado via SofaScore • BeSoccer • Premier Bet AO
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={onRefresh}
            disabled={loading}
            className="flex items-center gap-3 bg-[#1e293b] border border-[#334155] text-white px-6 py-3 rounded-2xl hover:border-[#10b981] transition-all disabled:opacity-50 shadow-xl active:scale-95"
          >
            <span className={loading ? 'animate-spin' : ''}>🔄</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Atualizar Calendário</span>
          </button>
        </div>
      </div>

      {/* Grid de Ligas Estilo Top Leagues */}
      <LeagueGrid />

      {loading ? (
        <div className="space-y-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 bg-slate-800/30 rounded-[2.5rem] animate-pulse border border-white/5"></div>
          ))}
        </div>
      ) : Object.keys(groupedMatches).length > 0 ? (
        <div className="space-y-12">
          {Object.entries(groupedMatches).map(([league, leagueMatches], idx) => (
            <div key={idx} className="bg-[#1e293b]/20 border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-md">
              <div className="bg-[#0f172a]/80 px-8 py-5 flex justify-between items-center border-b border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-5 bg-[#10b981] rounded-full"></div>
                  <h3 className="text-base font-black text-white uppercase tracking-tighter italic">{league}</h3>
                </div>
                <div className="hidden md:grid grid-cols-3 gap-12 w-48 text-center text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  <span>1</span>
                  <span>X</span>
                  <span>2</span>
                </div>
              </div>

              <div className="divide-y divide-white/5">
                {leagueMatches.map((game, gIdx) => {
                  const oddsArr = game.odds ? game.odds.split('-').map((o: string) => o.trim()) : ["-", "-", "-"];
                  return (
                    <div key={gIdx} className="px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between hover:bg-white/[0.03] transition-all group gap-8">
                      <div className="flex items-center gap-8 flex-1 w-full">
                        <div className="flex flex-col shrink-0 min-w-[100px] border-r border-white/5 pr-8">
                          <span className="text-[10px] font-black text-slate-500 uppercase mb-1">{game.date}</span>
                          <span className="text-xl font-black text-white italic">{game.time}</span>
                          <div className="flex items-center gap-1 mt-2">
                             <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
                             <span className="text-[8px] font-black text-[#10b981] uppercase">Auditado</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 text-xl font-black text-white tracking-tighter flex-1 overflow-hidden">
                          <span className="group-hover:text-[#10b981] transition-colors truncate uppercase italic">{game.teamA}</span>
                          <span className="text-slate-700 italic text-xs shrink-0">VS</span>
                          <span className="group-hover:text-[#10b981] transition-colors truncate uppercase italic">{game.teamB}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 w-full md:w-56">
                        {oddsArr.map((odd: string, oIdx: number) => (
                          <div key={oIdx} className="relative group/odd">
                            <button className="w-full bg-[#0f172a] border border-white/5 rounded-2xl py-4 px-3 text-center hover:border-[#10b981] hover:text-[#10b981] transition-all shadow-xl active:scale-95">
                              <span className="text-sm font-black italic">{odd}</span>
                            </button>
                            <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[9px] font-black text-slate-600 uppercase opacity-0 group-hover/odd:opacity-100 transition-opacity">
                              {['Home', 'Draw', 'Away'][oIdx]}
                            </span>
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
            <div className="mt-12 bg-slate-900/40 p-6 rounded-3xl border border-white/5">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Fontes de Verificação Real (Grounding)</h4>
              <div className="flex flex-wrap gap-4">
                {sources.map((src, i) => (
                  <a 
                    key={i} 
                    href={src.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold text-green-400 hover:text-green-300 bg-green-500/5 px-4 py-2 rounded-full border border-green-500/10 transition-all"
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
          <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-8 opacity-20">⚽</div>
          <p className="text-slate-500 font-black uppercase italic tracking-[0.5em] text-2xl leading-tight">
            Nenhum confronto real<br/>detectado agora.
          </p>
          <p className="text-sm text-slate-600 mt-6 font-medium italic">Baseado em verificações cruzadas de fontes globais</p>
        </div>
      )}

      <div className="mt-20 bg-[#10b981]/5 border border-[#10b981]/10 p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6">
         <div className="text-center md:text-left">
           <h4 className="text-[#10b981] font-black uppercase tracking-widest text-sm mb-1">Truth-Check Ativo</h4>
           <p className="text-xs text-slate-500 font-medium italic max-w-xl">
             Monitoramos 24/7 os calendários oficiais. Dados fictícios ou alucinações de IA são bloqueados automaticamente pelo nosso filtro de veracidade baseado em Grounding Metadata.
           </p>
         </div>
         <div className="flex gap-4">
            <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest bg-slate-800/50 px-4 py-2 rounded-full border border-white/5">SofaScore API</span>
            <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest bg-slate-800/50 px-4 py-2 rounded-full border border-white/5">Premier Bet</span>
         </div>
      </div>
    </div>
  );
};

export default TodayMatchesView;
