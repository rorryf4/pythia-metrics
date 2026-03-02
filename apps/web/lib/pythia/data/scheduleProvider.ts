/**
 * Schedule Provider
 * Fetches game schedules from ESPN (NFL) and CollegeFootballData (CFB)
 */

export interface ExternalGame {
  id: string;
  league: "nfl" | "cfb";
  homeTeamId: string;
  awayTeamId: string;
  homeTeamName: string;
  awayTeamName: string;
  date: string;
  kickoff: string;
}

/**
 * Fetch games for a specific date
 * @param date - Date string in YYYY-MM-DD format
 * @param league - Filter by league: "nfl", "cfb", or "all"
 * @returns Array of external games
 */
export async function fetchGamesForDate(
  date: string,
  league: "nfl" | "cfb" | "all" = "all"
): Promise<ExternalGame[]> {
  const promises: Promise<ExternalGame[]>[] = [];

  if (league === "nfl" || league === "all") {
    promises.push(fetchNFLGames(date));
  }

  if (league === "cfb" || league === "all") {
    promises.push(fetchCFBGames(date));
  }

  const results = await Promise.allSettled(promises);

  // Flatten successful results, log failures
  const games: ExternalGame[] = [];
  results.forEach((result, idx) => {
    if (result.status === "fulfilled") {
      games.push(...result.value);
    } else {
      const leagueName = league === "all" ? (idx === 0 ? "NFL" : "CFB") : league.toUpperCase();
      console.error(`Failed to fetch ${leagueName} games:`, result.reason);
    }
  });

  return games;
}

/**
 * Fetch NFL games from ESPN public API
 */
async function fetchNFLGames(date: string): Promise<ExternalGame[]> {
  try {
    // ESPN API uses YYYYMMDD format
    const espnDate = date.replace(/-/g, "");
    const url = `https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=${espnDate}`;

    const response = await fetch(url, {
      headers: {
        "User-Agent": "PythiaFootball/1.0",
      },
    });

    if (!response.ok) {
      throw new Error(`ESPN API returned ${response.status}`);
    }

    const data = await response.json();
    const games: ExternalGame[] = [];

    if (data.events && Array.isArray(data.events)) {
      for (const event of data.events) {
        const competition = event.competitions?.[0];
        if (!competition) continue;

        const homeTeam = competition.competitors?.find((c: any) => c.homeAway === "home");
        const awayTeam = competition.competitors?.find((c: any) => c.homeAway === "away");

        if (!homeTeam || !awayTeam) continue;

        games.push({
          id: `nfl-${event.id}`,
          league: "nfl",
          homeTeamId: homeTeam.id || homeTeam.team?.id || "",
          awayTeamId: awayTeam.id || awayTeam.team?.id || "",
          homeTeamName: homeTeam.team?.displayName || homeTeam.team?.name || "Unknown",
          awayTeamName: awayTeam.team?.displayName || awayTeam.team?.name || "Unknown",
          date: event.date?.split("T")[0] || date,
          kickoff: event.date || new Date(date).toISOString(),
        });
      }
    }

    return games;
  } catch (error) {
    console.error("Error fetching NFL games from ESPN:", error);
    return [];
  }
}

/**
 * Fetch CFB games from CollegeFootballData API
 */
async function fetchCFBGames(date: string): Promise<ExternalGame[]> {
  try {
    // CFBD API requires an API key for most endpoints, but the games endpoint works without one
    // Format: /games?year=2025&month=9&day=7
    const [year, month, day] = date.split("-");
    const url = `https://api.collegefootballdata.com/games?year=${year}&month=${parseInt(month)}&day=${parseInt(day)}`;

    const response = await fetch(url, {
      headers: {
        "User-Agent": "PythiaFootball/1.0",
      },
    });

    if (!response.ok) {
      throw new Error(`CFBD API returned ${response.status}`);
    }

    const data = await response.json();
    const games: ExternalGame[] = [];

    if (Array.isArray(data)) {
      for (const game of data) {
        // Filter for FBS games only
        if (game.home_classification !== "fbs" && game.away_classification !== "fbs") {
          continue;
        }

        games.push({
          id: `cfb-${game.id}`,
          league: "cfb",
          homeTeamId: game.home_id?.toString() || "",
          awayTeamId: game.away_id?.toString() || "",
          homeTeamName: game.home_team || "Unknown",
          awayTeamName: game.away_team || "Unknown",
          date: game.start_date?.split("T")[0] || date,
          kickoff: game.start_date || new Date(date).toISOString(),
        });
      }
    }

    return games;
  } catch (error) {
    console.error("Error fetching CFB games from CFBD:", error);
    return [];
  }
}
