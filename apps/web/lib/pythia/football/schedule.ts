export interface PythiaFootballGame {
  id: string;
  date: string;           // ISO date string: "2025-09-01"
  kickoff: string;        // ISO datetime: "2025-09-01T19:30:00Z"
  homeTeamId: string;
  awayTeamId: string;
  favoriteTeamId: string; // actual teamId
  spread: number;         // spread from favorite's POV, e.g. -7.5
  total: number;          // game total (points)
  league: "cfb" | "nfl";  // simple tag for now
}

export const STUB_FOOTBALL_SCHEDULE: PythiaFootballGame[] = [
  {
    id: "nfl-2025-w1-chiefs-ravens",
    date: "2025-09-07",
    kickoff: "2025-09-07T20:20:00Z",
    homeTeamId: "chiefs",
    awayTeamId: "ravens",
    favoriteTeamId: "chiefs",
    spread: -3.5,
    total: 51.5,
    league: "nfl",
  },
  {
    id: "nfl-2025-w1-lions-rams",
    date: "2025-09-07",
    kickoff: "2025-09-07T17:00:00Z",
    homeTeamId: "lions",
    awayTeamId: "rams",
    favoriteTeamId: "lions",
    spread: -7.5,
    total: 48.5,
    league: "nfl",
  },
  {
    id: "nfl-2025-w1-eagles-cowboys",
    date: "2025-09-08",
    kickoff: "2025-09-08T20:15:00Z",
    homeTeamId: "cowboys",
    awayTeamId: "eagles",
    favoriteTeamId: "eagles",
    spread: -2.5,
    total: 47.5,
    league: "nfl",
  },
  {
    id: "nfl-2025-w1-panthers-saints",
    date: "2025-09-08",
    kickoff: "2025-09-08T13:00:00Z",
    homeTeamId: "saints",
    awayTeamId: "panthers",
    favoriteTeamId: "saints",
    spread: -6.5,
    total: 42.5,
    league: "nfl",
  },
  {
    id: "nfl-2025-w1-dolphins-bills",
    date: "2025-09-08",
    kickoff: "2025-09-08T13:00:00Z",
    homeTeamId: "bills",
    awayTeamId: "dolphins",
    favoriteTeamId: "bills",
    spread: -4.5,
    total: 49.5,
    league: "nfl",
  },
  {
    id: "cfb-2025-w1-alabama-fsu",
    date: "2025-08-30",
    kickoff: "2025-08-30T19:30:00Z",
    homeTeamId: "alabama",
    awayTeamId: "fsu",
    favoriteTeamId: "alabama",
    spread: -13.5,
    total: 58.5,
    league: "cfb",
  },
  {
    id: "cfb-2025-w1-ohio-st-oregon",
    date: "2025-08-30",
    kickoff: "2025-08-30T15:30:00Z",
    homeTeamId: "ohio-st",
    awayTeamId: "oregon",
    favoriteTeamId: "ohio-st",
    spread: -5.5,
    total: 55.5,
    league: "cfb",
  },
  {
    id: "cfb-2025-w1-georgia-clemson",
    date: "2025-08-31",
    kickoff: "2025-08-31T12:00:00Z",
    homeTeamId: "georgia",
    awayTeamId: "clemson",
    favoriteTeamId: "georgia",
    spread: -10.5,
    total: 52.5,
    league: "cfb",
  },
];

export function getGamesByDate(date: string): PythiaFootballGame[] {
  return STUB_FOOTBALL_SCHEDULE.filter(game => game.date === date);
}

export function getGameById(id: string): PythiaFootballGame | undefined {
  return STUB_FOOTBALL_SCHEDULE.find(game => game.id === id);
}
