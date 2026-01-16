
import React, { useState } from 'react';
import { GeminiService } from '../services/geminiService';

const ToolsView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'generate' | 'edit'>('generate');
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [loading, setLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Edit states
  const [editFile, setEditFile] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const img = await GeminiService.generateFootballImage(prompt, size);
      if (img) setResultImage(img);
      else setError("Falha ao gerar imagem.");
    } catch (e: any) {
      if (e.message?.includes("Requested entity was not found")) {
        setError("Por favor, selecione uma chave de API paga via menu do sistema (Veo/Imagen).");
        if (window.aistudio) window.aistudio.openSelectKey();
      } else {
        setError("Erro na geração da imagem.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!editFile) return;
    setLoading(true);
    setError(null);
    try {
      const img = await GeminiService.editFootballImage(editFile, editPrompt);
      if (img) setResultImage(img);
      else setError("Falha ao editar imagem.");
    } catch (e) {
      setError("Erro ao processar edição.");
    } finally {
      setLoading(false);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setEditFile(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-white mb-2">IA BANNERS</h2>
        <p className="text-slate-400 uppercase tracking-widest text-sm">Crie artes profissionais para as suas apostas</p>
      </div>

      <div className="flex bg-slate-800 p-1 rounded-xl mb-8">
        <button 
          onClick={() => { setActiveSubTab('generate'); setResultImage(null); }}
          className={`flex-1 py-2 rounded-lg font-bold transition-all ${activeSubTab === 'generate' ? 'bg-green-500 text-slate-900' : 'text-slate-400'}`}
        >
          Gerar Novo
        </button>
        <button 
          onClick={() => { setActiveSubTab('edit'); setResultImage(null); }}
          className={`flex-1 py-2 rounded-lg font-bold transition-all ${activeSubTab === 'edit' ? 'bg-green-500 text-slate-900' : 'text-slate-400'}`}
        >
          Editar Existente
        </button>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 shadow-2xl">
        {activeSubTab === 'generate' ? (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-400 mb-2">DESCRIÇÃO DA IMAGEM</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: Jogador de futebol africano comemorando golo em estádio moderno, 4k, realista..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:outline-none focus:border-green-500 h-32"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-400 mb-2">QUALIDADE</label>
              <div className="flex gap-4">
                {(['1K', '2K', '4K'] as const).map(s => (
                  <button 
                    key={s} 
                    onClick={() => setSize(s)}
                    className={`px-6 py-2 rounded-lg font-bold border transition-all ${size === s ? 'bg-green-500 border-green-500 text-slate-900' : 'border-slate-700 text-slate-400'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <button 
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className="w-full bg-green-500 hover:bg-green-400 text-slate-900 font-black py-4 rounded-xl transition-all disabled:opacity-50"
            >
              {loading ? 'GERANDO...' : 'CRIAR ARTE'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
             <div>
              <label className="block text-sm font-bold text-slate-400 mb-2">CARREGAR IMAGEM</label>
              <input 
                type="file" 
                onChange={onFileChange}
                accept="image/*"
                className="w-full text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-green-500/10 file:text-green-400 hover:file:bg-green-500/20"
              />
              {editFile && <img src={editFile} className="mt-4 rounded-lg max-h-48 mx-auto" />}
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-400 mb-2">O QUE MUDAR?</label>
              <textarea 
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
                placeholder="Ex: Adicione um filtro retro e mude a camisa do jogador para verde..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:outline-none focus:border-green-500 h-32"
              />
            </div>
            <button 
              onClick={handleEdit}
              disabled={loading || !editFile || !editPrompt}
              className="w-full bg-green-500 hover:bg-green-400 text-slate-900 font-black py-4 rounded-xl transition-all disabled:opacity-50"
            >
              {loading ? 'PROCESSANDO...' : 'EDITAR COM IA'}
            </button>
          </div>
        )}

        {error && (
          <div className="mt-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 text-sm">
            {error}
          </div>
        )}

        {resultImage && (
          <div className="mt-8">
            <h3 className="text-xl font-bold mb-4 text-center">RESULTADO</h3>
            <img src={resultImage} alt="Gerada pela IA" className="w-full rounded-2xl shadow-2xl border border-slate-700" />
            <a 
              href={resultImage} 
              download="futebol365-ia.png"
              className="mt-4 block w-full text-center bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-xl"
            >
              Baixar Imagem
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default ToolsView;
