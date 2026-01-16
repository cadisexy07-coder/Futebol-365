
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  /**
   * Inicializa o cliente GenAI usando exclusivamente a variável de ambiente process.env.API_KEY.
   */
  private static getAI() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  /**
   * Obtém notícias e análises baseadas em fatos reais utilizando Grounding com Google Search.
   */
  static async getLatestFootballNews(query: string = "Tendências de apostas e análises táticas") {
    const ai = this.getAI();
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analise fatos reais do futebol hoje: ${query}. 
                   Fontes obrigatórias: https://pt.besoccer.com/, https://www.sofascore.com/pt/.
                   Foque em notícias confirmadas e táticas reais de sites como https://www.predicd.com/en/football/.
                   Escreva em Português de Angola de forma profissional.`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const text = response.text || "Dados não disponíveis.";
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
        ?.filter(chunk => chunk.web)
        ?.map(chunk => ({
          title: chunk.web?.title || "Fonte",
          uri: chunk.web?.uri || "#"
        })) || [];

      return { text, sources };
    } catch (error) {
      console.error("Search Grounding Error:", error);
      return { text: "Erro ao buscar dados.", sources: [] };
    }
  }

  /**
   * Obtém jogos REAIS consultando fontes oficiais de prognósticos e horários.
   */
  static async getTodayMatches() {
    const ai = this.getAI();
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `VOCÊ É UM AUDITOR DE DADOS ESPORTIVOS. 
                   SUA MISSÃO: Listar apenas jogos de futebol REAIS para HOJE ou AMANHÃ.
                   
                   FONTES DE VERIFICAÇÃO E PROGNÓSTICO:
                   1. https://www.sofascore.com/
                   2. https://pt.besoccer.com/competicoes
                   3. https://www.premierbet.co.ao/sport/football/competitions
                   4. https://www.predicd.com/en/football/
                   5. Lógica de análise inspirada no app "Winning Gang Betting Tips".
                   
                   REGRAS DE OURO:
                   - NÃO INVENTE JOGOS. Não liste confrontos inexistentes (ex: Nigeria vs Angola se não for real hoje).
                   - Se não houver jogos confirmados nas fontes para uma liga específica, ignore-a.
                   - Priorize: Girabola (Angola), Premier League, Ligas Sauditas e Europeias.
                   
                   FORMATO DE RETORNO (APENAS ESTA ESTRUTURA):
                   DATA | HORA | LIGA | EQUIPE A | EQUIPE B | PROGNÓSTICO | ODDS (1-X-2) | RESULTADO EXATO | PROBABILIDADE WIN (%)
                   
                   Se não houver nenhum jogo real confirmado agora, retorne apenas: "SEM_JOGOS_CONFIRMADOS".`,
        config: {
          tools: [{ googleSearch: {} }],
          temperature: 0,
        },
      });

      const text = response.text || "";
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
        ?.filter(chunk => chunk.web)
        ?.map(chunk => ({
          title: chunk.web?.title || "Fonte",
          uri: chunk.web?.uri || "#"
        })) || [];

      return { text, sources };
    } catch (error) {
      console.error("Schedule Fetch Error:", error);
      return { text: "", sources: [] };
    }
  }

  /**
   * Obtém jogos AO VIVO (em direto) consultando fontes em tempo real.
   */
  static async getLiveMatches() {
    const ai = this.getAI();
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `VOCÊ É UM MONITOR DE PLACARES AO VIVO.
                   Consulte AGORA: 
                   1. https://www.premierbet.co.ao/live/sport/football
                   2. https://www.sofascore.com/
                   
                   Extraia os jogos que estão acontecendo NESTE MOMENTO (Em Direto).
                   
                   FORMATO DE RETORNO (ESTRITO):
                   LIGA | EQUIPE A | SCORE A | SCORE B | EQUIPE B | MINUTO | STATUS (LIVE/INTERVALO) | LIVE ODDS (1-X-2)
                   
                   Exemplo: Girabola | Petro Luanda | 1 | 0 | 1º de Agosto | 42' | LIVE | 1.40 - 3.10 - 5.50
                   
                   Retorne apenas as linhas de dados. Se não houver jogos ao vivo, retorne "SEM_JOGOS_AO_VIVO".`,
        config: {
          tools: [{ googleSearch: {} }],
          temperature: 0,
        },
      });

      const text = response.text || "";
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
        ?.filter(chunk => chunk.web)
        ?.map(chunk => ({
          title: chunk.web?.title || "Fonte",
          uri: chunk.web?.uri || "#"
        })) || [];

      return { text, sources };
    } catch (error) {
      console.error("Live Fetch Error:", error);
      return { text: "", sources: [] };
    }
  }

  /**
   * Gera uma imagem profissional utilizando o modelo de alta qualidade gemini-3-pro-image-preview.
   */
  static async generateFootballImage(prompt: string, size: "1K" | "2K" | "4K" = "1K") {
    const ai = this.getAI();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: prompt }] },
        config: {
          imageConfig: { aspectRatio: "16:9", imageSize: size }
        },
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Edita uma imagem existente utilizando o modelo gemini-2.5-flash-image.
   */
  static async editFootballImage(base64Image: string, prompt: string) {
    const ai = this.getAI();
    const base64Parts = base64Image.split(',');
    const base64Data = base64Parts.length > 1 ? base64Parts[1] : base64Parts[0];
    const mimeTypeMatch = base64Image.match(/^data:(image\/[a-z]+);base64,/);
    const mimeType = mimeTypeMatch ? mimeTypeMatch[1] : 'image/png';

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: prompt,
            },
          ],
        },
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      return null;
    } catch (error) {
      console.error("Image Editing Error:", error);
      throw error;
    }
  }
}
