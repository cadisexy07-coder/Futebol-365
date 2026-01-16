
import React from 'react';

interface MatchCardProps {
  date: string;
  time: string;
  league: string;
  teamA: string;
  teamB: string;
  prediction: string;
  odds: string;
  correctScore: string;
  probability: string;
  index?: number;
}

const MatchCard: React.FC<MatchCardProps> = ({ 
  date, time, league, teamA, teamB, prediction, odds, correctScore, probability, index = 0
}) => {
  // Garantir que as imagens sejam de futebol/estádios
  const footballImages = [
    "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1518091043644-c1d445bb5120?q=80&w=500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=500&auto=format&fit=crop"
  ];
  
  const displayImage = footballImages[index % footballImages.length];

  return (
    <div className="bg-[#1e293b]/40 border border-[#334155] rounded-[2rem] overflow-hidden hover:border-[#10b981]/50 transition-all group p-4 flex flex-col md:flex-row gap-6 items-center shadow-2xl backdrop-blur-sm">
      {/* Image Section */}
      <div className="relative w-full md:w-56 h-36 shrink-0 rounded-[1.5rem] overflow-hidden border-2 border-[#334155]">
        <img 
          src={displayImage} 
          alt="Football stadium" 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute top-3 left-3 bg-[#10b981] text-[#064e3b] text-[9px] font-black px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1.5">
          <div className="w-1 h-1 bg-[#064e3b] rounded-full animate-pulse"></div>
          CONFIRMADO
        </div>
        <div className="absolute inset-0 flex items-center justify-center font-black text-white/20 text-3xl italic pointer-events-none select-none">
          365
        </div>
      </div>

      {/* Info Section */}
      <div className="flex-1 w-full space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">{league}</span>
          <span className="text-[#10b981] text-[10px] font-black uppercase">• {probability}% ANALISADO</span>
        </div>
        <h3 className="text-2xl font-black text-white tracking-tighter italic uppercase group-hover:text-[#10b981] transition-colors truncate">
          {teamA} <span className="text-slate-500 text-sm not-italic lowercase">vs</span> {teamB}
        </h3>
        
        <div className="flex flex-wrap items-end gap-6 pt-2">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 font-black uppercase mb-1">IA Recomendação</span>
            <div className="text-xl font-black text-white italic">{prediction}</div>
          </div>
          
          <div className="bg-[#10b981]/10 border border-[#10b981]/20 rounded-2xl px-5 py-2">
            <span className="text-[9px] text-[#10b981] font-black uppercase block mb-0.5">Placar IA</span>
            <span className="text-xl font-black text-[#10b981] tracking-[0.2em]">{correctScore}</span>
          </div>

          <div className="hidden lg:flex flex-col ml-auto">
            <span className="text-[9px] text-slate-600 font-black uppercase text-right">{date}</span>
            <span className="text-xs font-black text-slate-400 text-right">{time}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchCard;
