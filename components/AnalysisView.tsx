
import React, { useState, useEffect } from 'react';
import { GeminiService } from '../services/geminiService';

const AnalysisView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<{ text: string; sources: any[] } | null>(null);

  const fetchAnalysis = async (q: string) => {
    setLoading(true);
    const result = await GeminiService.getLatestFootballNews(q);
    setData(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchAnalysis("Tendências de apostas para hoje e jogos da Champions e Girabola");
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) fetchAnalysis(query);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h2 className="text-3xl font-black text-white mb-6">CENTRAL DE ANÁLISE</h2>
      
      <form onSubmit={handleSearch} className="mb-8 flex gap-2">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Pesquisar por equipa ou liga (ex: Palpites Girabola)..."
          className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-green-500"
        />
        <button 
          type="submit"
          className="bg-green-500 hover:bg-green-400 text-slate-900 font-bold px-6 py-3 rounded-xl transition-all"
        >
          Analisar
        </button>
      </form>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold animate-pulse">Consultando dados em tempo real...</p>
        </div>
      ) : data ? (
        <div className="space-y-6">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 leading-relaxed text-slate-200 prose prose-invert max-w-none">
            {data.text.split('\n').map((para, i) => (
              <p key={i} className="mb-4">{para}</p>
            ))}
          </div>
          
          {data.sources.length > 0 && (
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
              <h4 className="text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider">Fontes de Grounding</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {data.sources.map((src, i) => (
                  <a 
                    key={i} 
                    href={src.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-xs text-green-400"
                  >
                    <span className="truncate">{src.title}</span>
                    <span className="text-[10px] text-slate-500">↗</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default AnalysisView;
