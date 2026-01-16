
import React from 'react';

const leagues = [
  { name: 'UEFA Champions League', icon: '🏆', color: 'bg-blue-900/20' },
  { name: 'UEFA Europa League', icon: '🏅', color: 'bg-orange-900/20' },
  { name: 'Premier League', icon: '🦁', color: 'bg-purple-900/20' },
  { name: 'LaLiga', icon: '🇪🇸', color: 'bg-red-900/20' },
  { name: 'Bundesliga', icon: '🇩🇪', color: 'bg-red-800/20' },
  { name: 'Serie A', icon: '🇮🇹', color: 'bg-blue-800/20' },
  { name: 'Ligue 1', icon: '🇫🇷', color: 'bg-yellow-900/20' },
  { name: 'UEFA Conference League', icon: '🌍', color: 'bg-green-900/20' },
  { name: 'Brasileirão Betano', icon: '🇧🇷', color: 'bg-green-800/20' },
  { name: 'CONMEBOL Libertadores', icon: '🏟️', color: 'bg-yellow-800/20' },
  { name: 'Girabola', icon: '🇦🇴', color: 'bg-red-900/40' },
  { name: 'FIFA World Cup', icon: '🌎', color: 'bg-yellow-600/20' },
];

const LeagueGrid: React.FC = () => {
  return (
    <div className="mb-12">
      <h3 className="text-xl font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3">
        <span className="w-2 h-2 bg-[#10b981] rounded-full"></span>
        Ligas em Destaque
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {leagues.map((league, idx) => (
          <div 
            key={idx} 
            className={`group relative bg-[#1e293b]/60 border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-[#10b981]/50 hover:bg-[#10b981]/5 transition-all cursor-pointer shadow-xl overflow-hidden h-40`}
          >
            {/* Star icon for favorite style */}
            <button className="absolute top-3 right-3 text-slate-600 hover:text-yellow-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </button>
            
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4 transition-transform group-hover:scale-110 duration-500`}>
              {league.icon}
            </div>
            
            <span className="text-[11px] font-black text-slate-300 uppercase leading-tight tracking-tight px-2 group-hover:text-white">
              {league.name}
            </span>

            {/* Subtle background glow */}
            <div className={`absolute -bottom-8 -right-8 w-24 h-24 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity ${league.color}`}></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeagueGrid;
