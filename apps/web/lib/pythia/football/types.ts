// API Response Types for Pythia Football Frontend

export interface PythiaGameListItem {
  id: string;
  date: string;
  kickoff: string;
  league: "cfb" | "nfl";
  spread: number;
  total: number;
  homeTeam: {
    id: string;
    name: string;
  };
  awayTeam: {
    id: string;
    name: string;
  };
  spreadEdge: {
    score: number;
  };
  upsetRisk: {
    score: number;
  };
}

export interface PythiaGamesListResponse {
  date: string;
  games: PythiaGameListItem[];
}

export interface PythiaGameDetail {
  id: string;
  date: string;
  kickoff: string;
  league: "cfb" | "nfl";
  spread: number;
  total: number;
  homeTeam: {
    id: string;
    name: string;
  };
  awayTeam: {
    id: string;
    name: string;
  };
  spreadEdge: {
    score: number;
    reasons: string[];
    factorBreakdown?: Record<string, number>;
  };
  upsetRisk: {
    score: number;
    favoriteTeamId: string;
    underdogTeamId: string;
    factors?: Record<string, number>;
  };
  trenches?: {
    home: {
      olPass: { advantage: number; reasoning: string };
      olRun: { advantage: number; reasoning: string };
    };
    away: {
      olPass: { advantage: number; reasoning: string };
      olRun: { advantage: number; reasoning: string };
    };
  };
  wrCbMatchups?: {
    homeWrMismatchScore: number;
    awayWrMismatchScore: number;
    wrMismatchEdgeForDog: number;
  };
  redZoneEdge?: {
    favoriteScore: number;
    dogScore: number;
    advantageForFavorite: number;
    advantageForDog: number;
  };
  specialTeamsVolatility?: {
    favoriteChaosIndex: number;
    dogChaosIndex: number;
    volatilityForDog: number;
    reasons: string[];
  };
}
