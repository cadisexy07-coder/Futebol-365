
import React from 'react';
import { Prediction } from '../types';

interface PredictionCardProps {
  prediction: Prediction;
}

const PredictionCard: React.FC<PredictionCardProps> = ({ prediction }) => {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-green-500/50 transition-all">
      <div className="bg-slate-900 px-4 py-2 border-b border-slate-700 flex justify-between items-center">
        <span className="text-xs font-bold text-green-400 uppercase tracking-wider">{prediction.league}</span>
        <span className="text-xs text-slate-400">{prediction.date}</span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold mb-3 text-white">{prediction.match}</h3>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-xs text-slate-400 uppercase font-semibold mb-1">Palpite</p>
            <p className="text-lg font-bold text-white">{prediction.prediction}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400 uppercase font-semibold mb-1">Odd</p>
            <p className="text-xl font-black text-green-400">{prediction.odds}</p>
          </div>
        </div>
      </div>
      <div className="bg-slate-900/50 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-2 w-24 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500" 
              style={{ width: `${prediction.confidence}%` }}
            />
          </div>
          <span className="text-xs text-slate-400">{prediction.confidence}% Confiança</span>
        </div>
        <button className="text-xs font-bold text-green-400 hover:underline">Ver Análise</button>
      </div>
    </div>
  );
};

export default PredictionCard;
