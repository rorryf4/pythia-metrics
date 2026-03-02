/**
 * Data Service
 * Orchestrates all data providers to fetch and build complete game data
 */

import { fetchGamesForDate, type ExternalGame } from "./scheduleProvider";
import { fetchOddsForGame, fetchOddsForGames, type GameOdds } from "./oddsProvider";
import { fetchTeamStats, fetchMultipleTeamStats, type TeamStats } from "./statsProvider";
import { buildTeamInput } from "./teamProfileBuilder";
import cache, {
  CacheTTL,
  getScheduleCacheKey,
  getOddsCacheKey,
  getStatsCacheKey,
} from "./cache";
import type { TeamInput } from "@aetherlabs/pythia-engine/src/types/game";

export interface ScheduledGame {
  id: string;
  league: "nfl" | "cfb";
  homeTeamId: string;
  awayTeamId: string;
  homeTeamName: string;
  awayTeamName: string;
  date: string;
  kickoff: string;
  spread: number;
  total: number;
}

// In-memory game store for lookups by ID
const gameStore = new Map<string, ScheduledGame>();

/**
 * Get a single game by ID
 */
export async function getGameById(gameId: string): Promise<ScheduledGame | null> {
  // Check in-memory store first
  if (gameStore.has(gameId)) {
    return gameStore.get(gameId)!;
  }

  // Game ID format: "nfl-123" or "cfb-456"
  // Extract league and date from ID if possible, otherwise search recent dates
  const [league] = gameId.split("-");

  if (league !== "nfl" && league !== "cfb") {
    return null;
  }

  // Search past 7 days for the game
  const today = new Date();
  for (let i = -3; i <= 3; i++) {
    const searchDate = new Date(today);
    searchDate.setDate(today.getDate() + i);
    const dateStr = searchDate.toISOString().split("T")[0];

    const games = await getGamesWithOdds(dateStr, league as "nfl" | "cfb");
    const found = games.find((g) => g.id === gameId);

    if (found) {
      return found;
    }
  }

  return null;
}

/**
 * Get games for a specific date with odds
 */
export async function getGamesWithOdds(
  date: string,
  league: "nfl" | "cfb" | "all" = "all"
): Promise<ScheduledGame[]> {
  // Check cache first
  const cacheKey = getScheduleCacheKey(date, league);
  const cached = cache.get<ScheduledGame[]>(cacheKey);

  if (cached) {
    return cached;
  }

  // Fetch games from schedule providers
  const externalGames = await fetchGamesForDate(date, league);

  if (externalGames.length === 0) {
    return [];
  }

  // Group games by league for batch odds fetching
  const nflGames = externalGames.filter((g) => g.league === "nfl");
  const cfbGames = externalGames.filter((g) => g.league === "cfb");

  // Fetch odds in batches
  const [nflOddsMap, cfbOddsMap] = await Promise.all([
    nflGames.length > 0
      ? fetchOddsForGames(
          "nfl",
          nflGames.map((g) => ({
            homeTeamName: g.homeTeamName,
            awayTeamName: g.awayTeamName,
            gameDate: g.kickoff,
          }))
        )
      : Promise.resolve(new Map()),
    cfbGames.length > 0
      ? fetchOddsForGames(
          "cfb",
          cfbGames.map((g) => ({
            homeTeamName: g.homeTeamName,
            awayTeamName: g.awayTeamName,
            gameDate: g.kickoff,
          }))
        )
      : Promise.resolve(new Map()),
  ]);

  // Combine games with odds
  const scheduledGames: ScheduledGame[] = externalGames.map((game) => {
    const oddsKey = `${game.homeTeamName}-${game.awayTeamName}-${game.date}`;
    const oddsMap = game.league === "nfl" ? nflOddsMap : cfbOddsMap;
    const odds = oddsMap.get(oddsKey);

    return {
      id: game.id,
      league: game.league,
      homeTeamId: game.homeTeamId,
      awayTeamId: game.awayTeamId,
      homeTeamName: game.homeTeamName,
      awayTeamName: game.awayTeamName,
      date: game.date,
      kickoff: game.kickoff,
      spread: odds?.spread || getDefaultSpread(),
      total: odds?.total || getDefaultTotal(game.league),
    };
  });

  // Cache the results
  cache.set(cacheKey, scheduledGames, CacheTTL.SCHEDULE);

  return scheduledGames;
}

/**
 * Get team profile with stats
 */
export async function getTeamProfile(
  league: "nfl" | "cfb",
  teamId: string,
  teamName: string,
  season: number = new Date().getFullYear()
): Promise<TeamInput> {
  // Check cache first
  const cacheKey = getStatsCacheKey(league, teamId, season);
  const cachedStats = cache.get<TeamStats>(cacheKey);

  let stats: TeamStats | null = cachedStats;

  if (!stats) {
    // Fetch stats from provider
    stats = await fetchTeamStats(league, teamId, season);

    if (stats) {
      cache.set(cacheKey, stats, CacheTTL.STATS);
    }
  }

  // If no stats available, use defaults
  if (!stats) {
    stats = getDefaultTeamStats(teamId, teamName, league);
  }

  // Build team profile from stats
  return buildTeamInput(teamId, teamName, stats);
}

/**
 * Get team profiles for multiple teams efficiently
 */
export async function getMultipleTeamProfiles(
  league: "nfl" | "cfb",
  teams: Array<{ teamId: string; teamName: string }>,
  season: number = new Date().getFullYear()
): Promise<Map<string, TeamInput>> {
  const profileMap = new Map<string, TeamInput>();

  // Check cache for each team
  const teamsToFetch: string[] = [];
  const teamIdToNameMap = new Map<string, string>();

  for (const team of teams) {
    const cacheKey = getStatsCacheKey(league, team.teamId, season);
    const cachedStats = cache.get<TeamStats>(cacheKey);

    if (cachedStats) {
      const profile = buildTeamInput(team.teamId, team.teamName, cachedStats);
      profileMap.set(team.teamId, profile);
    } else {
      teamsToFetch.push(team.teamId);
      teamIdToNameMap.set(team.teamId, team.teamName);
    }
  }

  // Fetch missing teams
  if (teamsToFetch.length > 0) {
    const statsMap = await fetchMultipleTeamStats(league, teamsToFetch, season);

    for (const [teamId, stats] of statsMap.entries()) {
      cache.set(getStatsCacheKey(league, teamId, season), stats, CacheTTL.STATS);

      const teamName = teamIdToNameMap.get(teamId) || "Unknown";
      const profile = buildTeamInput(teamId, teamName, stats);
      profileMap.set(teamId, profile);
    }

    // For teams that still don't have stats, use defaults
    for (const teamId of teamsToFetch) {
      if (!profileMap.has(teamId)) {
        const teamName = teamIdToNameMap.get(teamId) || "Unknown";
        const defaultStats = getDefaultTeamStats(teamId, teamName, league);
        const profile = buildTeamInput(teamId, teamName, defaultStats);
        profileMap.set(teamId, profile);
      }
    }
  }

  return profileMap;
}

/**
 * Get default spread when odds are unavailable
 */
function getDefaultSpread(): number {
  return -3.0; // Default home favorite
}

/**
 * Get default total when odds are unavailable
 */
function getDefaultTotal(league: "nfl" | "cfb"): number {
  return league === "nfl" ? 45.0 : 55.0;
}

/**
 * Get default team stats when no data is available
 */
function getDefaultTeamStats(teamId: string, teamName: string, league: "nfl" | "cfb"): TeamStats {
  return {
    teamId,
    teamName,
    league,
    offensiveEPA: 0.0,
    explosivePlayRate: 0.10,
    redZoneEfficiency: 0.55,
    thirdDownConversion: 0.40,
    turnoversLost: 12,
    defensiveEPA: 0.0,
    explosivePlaysAllowed: 0.12,
    redZoneDefense: 0.55,
    thirdDownDefenseRate: 0.40,
    turnoversForced: 12,
    specialTeamsEPA: 0.0,
    fieldGoalPct: 0.85,
    puntingAverage: 45.0,
    kickReturnAverage: 22.0,
    offensiveLineRank: 0.50,
    defensiveLineRank: 0.50,
    sackRate: 0.05,
    sacksAllowed: 30,
    rushingYardsPerCarry: 4.2,
    rushingYardsAllowedPerCarry: 4.2,
    passingYardsPerAttempt: 6.5,
    passingYardsAllowedPerAttempt: 6.5,
    completionPct: 62.0,
    completionPctAllowed: 62.0,
    wins: 8,
    losses: 8,
    lastUpdated: new Date().toISOString(),
  };
}
