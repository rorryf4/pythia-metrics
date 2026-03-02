/**
 * Stats Provider
 * Fetches team statistics from ESPN (NFL) and CollegeFootballData (CFB)
 */

export interface TeamStats {
  teamId: string;
  teamName: string;
  league: "nfl" | "cfb";

  // Offensive stats
  offensiveEPA?: number;
  explosivePlayRate?: number;
  redZoneEfficiency?: number;
  thirdDownConversion?: number;
  turnoversLost?: number;

  // Defensive stats
  defensiveEPA?: number;
  explosivePlaysAllowed?: number;
  redZoneDefense?: number;
  thirdDownDefenseRate?: number;
  turnoversForced?: number;

  // Special teams
  specialTeamsEPA?: number;
  fieldGoalPct?: number;
  puntingAverage?: number;
  kickReturnAverage?: number;

  // Trenches (line play)
  offensiveLineRank?: number;
  defensiveLineRank?: number;
  sackRate?: number;
  sacksAllowed?: number;
  rushingYardsPerCarry?: number;
  rushingYardsAllowedPerCarry?: number;

  // Passing game
  passingYardsPerAttempt?: number;
  passingYardsAllowedPerAttempt?: number;
  completionPct?: number;
  completionPctAllowed?: number;

  // Record and context
  wins?: number;
  losses?: number;
  conference?: string;
  division?: string;

  lastUpdated: string;
}

/**
 * Fetch stats for a specific team
 * @param league - "nfl" or "cfb"
 * @param teamId - Team identifier
 * @param season - Season year (e.g., 2025)
 * @returns TeamStats or null if not found
 */
export async function fetchTeamStats(
  league: "nfl" | "cfb",
  teamId: string,
  season: number = new Date().getFullYear()
): Promise<TeamStats | null> {
  if (league === "nfl") {
    return fetchNFLTeamStats(teamId, season);
  } else {
    return fetchCFBTeamStats(teamId, season);
  }
}

/**
 * Fetch NFL team stats from ESPN
 */
async function fetchNFLTeamStats(teamId: string, season: number): Promise<TeamStats | null> {
  try {
    // ESPN NFL team stats endpoint
    const url = `https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams/${teamId}/statistics`;

    const response = await fetch(url, {
      headers: {
        "User-Agent": "PythiaFootball/1.0",
      },
    });

    if (!response.ok) {
      throw new Error(`ESPN API returned ${response.status}`);
    }

    const data = await response.json();

    // Also fetch team info for name
    const teamUrl = `https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams/${teamId}`;
    const teamResponse = await fetch(teamUrl, {
      headers: {
        "User-Agent": "PythiaFootball/1.0",
      },
    });

    const teamData = await teamResponse.json();
    const teamName = teamData.team?.displayName || "Unknown";

    return parseNFLStats(teamId, teamName, data);
  } catch (error) {
    console.error(`Error fetching NFL stats for team ${teamId}:`, error);
    return null;
  }
}

/**
 * Parse ESPN NFL stats into our format
 */
function parseNFLStats(teamId: string, teamName: string, data: any): TeamStats {
  const stats: TeamStats = {
    teamId,
    teamName,
    league: "nfl",
    lastUpdated: new Date().toISOString(),
  };

  // ESPN provides splits (offense, defense, etc.)
  const splits = data.splits?.categories || [];

  for (const category of splits) {
    const categoryName = category.name?.toLowerCase();

    for (const stat of category.stats || []) {
      const statName = stat.name?.toLowerCase();
      const value = parseFloat(stat.value);

      if (isNaN(value)) continue;

      // Map ESPN stats to our format
      if (statName?.includes("third down") && categoryName?.includes("offense")) {
        stats.thirdDownConversion = value;
      } else if (statName?.includes("third down") && categoryName?.includes("defense")) {
        stats.thirdDownDefenseRate = value;
      } else if (statName?.includes("red zone") && categoryName?.includes("offense")) {
        stats.redZoneEfficiency = value;
      } else if (statName?.includes("red zone") && categoryName?.includes("defense")) {
        stats.redZoneDefense = value;
      } else if (statName?.includes("turnover") && categoryName?.includes("offense")) {
        stats.turnoversLost = value;
      } else if (statName?.includes("turnover") && categoryName?.includes("defense")) {
        stats.turnoversForced = value;
      } else if (statName?.includes("yards per rush") && categoryName?.includes("offense")) {
        stats.rushingYardsPerCarry = value;
      } else if (statName?.includes("yards per rush") && categoryName?.includes("defense")) {
        stats.rushingYardsAllowedPerCarry = value;
      } else if (statName?.includes("yards per pass") && categoryName?.includes("offense")) {
        stats.passingYardsPerAttempt = value;
      } else if (statName?.includes("yards per pass") && categoryName?.includes("defense")) {
        stats.passingYardsAllowedPerAttempt = value;
      } else if (statName?.includes("completion") && categoryName?.includes("offense")) {
        stats.completionPct = value;
      } else if (statName?.includes("completion") && categoryName?.includes("defense")) {
        stats.completionPctAllowed = value;
      } else if (statName?.includes("sacks") && categoryName?.includes("offense")) {
        stats.sacksAllowed = value;
      } else if (statName?.includes("sacks") && categoryName?.includes("defense")) {
        stats.sackRate = value;
      }
    }
  }

  return stats;
}

/**
 * Fetch CFB team stats from CollegeFootballData
 */
async function fetchCFBTeamStats(teamId: string, season: number): Promise<TeamStats | null> {
  try {
    // CFBD provides advanced stats including EPA
    const statsUrl = `https://api.collegefootballdata.com/stats/season/advanced?year=${season}&team=${teamId}`;

    const response = await fetch(statsUrl, {
      headers: {
        "User-Agent": "PythiaFootball/1.0",
      },
    });

    if (!response.ok) {
      throw new Error(`CFBD API returned ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      return null;
    }

    const teamData = data[0];

    const stats: TeamStats = {
      teamId,
      teamName: teamData.team || "Unknown",
      league: "cfb",
      lastUpdated: new Date().toISOString(),
    };

    // Parse CFBD advanced stats
    const offense = teamData.offense || {};
    const defense = teamData.defense || {};

    // EPA metrics
    stats.offensiveEPA = offense.totalEPA;
    stats.defensiveEPA = defense.totalEPA;

    // Explosive plays
    stats.explosivePlayRate = offense.explosiveness;
    stats.explosivePlaysAllowed = defense.explosiveness;

    // Success rates (proxy for down conversion efficiency)
    stats.thirdDownConversion = offense.successRate;
    stats.thirdDownDefenseRate = defense.successRate;

    // Line play
    stats.offensiveLineRank = offense.lineYards;
    stats.defensiveLineRank = defense.lineYards;
    stats.sackRate = defense.sackRate;
    stats.sacksAllowed = offense.sackRate;

    // Rushing
    stats.rushingYardsPerCarry = offense.rushingYards / (offense.rushingPlays || 1);
    stats.rushingYardsAllowedPerCarry = defense.rushingYards / (defense.rushingPlays || 1);

    // Passing
    stats.passingYardsPerAttempt = offense.passingYards / (offense.passingPlays || 1);
    stats.passingYardsAllowedPerAttempt = defense.passingYards / (defense.passingPlays || 1);

    return stats;
  } catch (error) {
    console.error(`Error fetching CFB stats for team ${teamId}:`, error);
    return null;
  }
}

/**
 * Fetch stats for multiple teams efficiently
 */
export async function fetchMultipleTeamStats(
  league: "nfl" | "cfb",
  teamIds: string[],
  season: number = new Date().getFullYear()
): Promise<Map<string, TeamStats>> {
  const statsMap = new Map<string, TeamStats>();

  const promises = teamIds.map((teamId) => fetchTeamStats(league, teamId, season));
  const results = await Promise.allSettled(promises);

  results.forEach((result, idx) => {
    if (result.status === "fulfilled" && result.value) {
      statsMap.set(teamIds[idx], result.value);
    }
  });

  return statsMap;
}
