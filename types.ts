
export enum AppTab {
  HOME = 'home',
  TODAY_GAMES = 'jogos',
  LIVE = 'ao-vivo',
  PREDICTIONS = 'palpites',
  ANALYSIS = 'analises',
  TOOLS = 'ferramentas',
  ABOUT = 'sobre'
}

export interface Prediction {
  id: string;
  match: string;
  league: string;
  date: string;
  prediction: string;
  confidence: number;
  odds: string;
  status: 'pending' | 'win' | 'loss';
}

export interface Analysis {
  title: string;
  content: string;
  date: string;
  sources: { title: string; uri: string }[];
}

export interface ImageResult {
  url: string;
  prompt: string;
}
