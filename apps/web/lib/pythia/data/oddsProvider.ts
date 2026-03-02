/**
 * Odds Provider
 * Fetches betting odds from TheOddsAPI
 */

export interface GameOdds {
  gameId: string;
  spread: number | null;
  total: number | null;
  moneylineHome: number | null;
  moneylineAway: number | null;
  source: string;
  lastUpdate: string;
}

/**
 * Fetch odds for a specific game
 * @param league - "nfl" or "cfb"
 * @param homeTeamName - Home team name (used for matching)
 * @param awayTeamName - Away team name (used for matching)
 * @param gameDate - ISO date string
 * @returns GameOdds or null if not found
 */
export async function fetchOddsForGame(
  league: "nfl" | "cfb",
  homeTeamName: string,
  awayTeamName: string,
  gameDate: string
): Promise<GameOdds | null> {
  const apiKey = process.env.THE_ODDS_API_KEY;

  // If no API key, return null (will use default odds)
  if (!apiKey) {
    console.warn("THE_ODDS_API_KEY not set, using default odds");
    return null;
  }

  try {
    const sport = league === "nfl" ? "americanfootball_nfl" : "americanfootball_ncaaf";
    const url = `https://api.the-odds-api.com/v4/sports/${sport}/odds/?apiKey=${apiKey}&regions=us&markets=spreads,totals,h2h&oddsFormat=american`;

    const response = await fetch(url, {
      headers: {
        "User-Agent": "PythiaFootball/1.0",
      },
    });

    if (!response.ok) {
      throw new Error(`TheOddsAPI returned ${response.status}`);
    }

    const data = await response.json();

    // Find the matching game
    const matchingGame = findMatchingGame(data, homeTeamName, awayTeamName, gameDate);

    if (!matchingGame) {
      return null;
    }

    return parseOddsFromGame(matchingGame);
  } catch (error) {
    console.error("Error fetching odds from TheOddsAPI:", error);
    return null;
  }
}

/**
 * Find a game in TheOddsAPI response that matches team names and date
 */
function findMatchingGame(data: any, homeTeamName: string, awayTeamName: string, gameDate: string): any {
  if (!Array.isArray(data)) return null;

  const normalizedHome = normalizeTeamName(homeTeamName);
  const normalizedAway = normalizeTeamName(awayTeamName);
  const targetDate = gameDate.split("T")[0];

  for (const game of data) {
    const gameHome = normalizeTeamName(game.home_team || "");
    const gameAway = normalizeTeamName(game.away_team || "");
    const gameDate = game.commence_time?.split("T")[0];

    if (
      gameHome === normalizedHome &&
      gameAway === normalizedAway &&
      gameDate === targetDate
    ) {
      return game;
    }
  }

  return null;
}

/**
 * Parse odds from TheOddsAPI game object
 */
function parseOddsFromGame(game: any): GameOdds {
  const bookmaker = game.bookmakers?.[0]; // Use first available bookmaker
  let spread: number | null = null;
  let total: number | null = null;
  let moneylineHome: number | null = null;
  let moneylineAway: number | null = null;

  if (bookmaker?.markets) {
    for (const market of bookmaker.markets) {
      if (market.key === "spreads") {
        const homeOutcome = market.outcomes?.find((o: any) => o.name === game.home_team);
        if (homeOutcome?.point) {
          spread = homeOutcome.point;
        }
      }

      if (market.key === "totals") {
        const overOutcome = market.outcomes?.find((o: any) => o.name === "Over");
        if (overOutcome?.point) {
          total = overOutcome.point;
        }
      }

      if (market.key === "h2h") {
        const homeOutcome = market.outcomes?.find((o: any) => o.name === game.home_team);
        const awayOutcome = market.outcomes?.find((o: any) => o.name === game.away_team);
        if (homeOutcome?.price) moneylineHome = homeOutcome.price;
        if (awayOutcome?.price) moneylineAway = awayOutcome.price;
      }
    }
  }

  return {
    gameId: game.id || "",
    spread,
    total,
    moneylineHome,
    moneylineAway,
    source: bookmaker?.title || "Unknown",
    lastUpdate: game.commence_time || new Date().toISOString(),
  };
}

/**
 * Normalize team name for matching
 * Removes common suffixes, converts to lowercase, trims whitespace
 */
function normalizeTeamName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s+(football|49ers|chiefs|cowboys|eagles)\s*$/i, "")
    .trim();
}

/**
 * Fetch odds for multiple games
 * More efficient than calling fetchOddsForGame repeatedly
 */
export async function fetchOddsForGames(
  league: "nfl" | "cfb",
  games: Array<{ homeTeamName: string; awayTeamName: string; gameDate: string }>
): Promise<Map<string, GameOdds>> {
  const apiKey = process.env.THE_ODDS_API_KEY;
  const oddsMap = new Map<string, GameOdds>();

  if (!apiKey) {
    console.warn("THE_ODDS_API_KEY not set, skipping odds fetch");
    return oddsMap;
  }

  try {
    const sport = league === "nfl" ? "americanfootball_nfl" : "americanfootball_ncaaf";
    const url = `https://api.the-odds-api.com/v4/sports/${sport}/odds/?apiKey=${apiKey}&regions=us&markets=spreads,totals,h2h&oddsFormat=american`;

    const response = await fetch(url, {
      headers: {
        "User-Agent": "PythiaFootball/1.0",
      },
    });

    if (!response.ok) {
      throw new Error(`TheOddsAPI returned ${response.status}`);
    }

    const data = await response.json();

    // Match each requested game
    for (const game of games) {
      const matchedGame = findMatchingGame(data, game.homeTeamName, game.awayTeamName, game.gameDate);
      if (matchedGame) {
        const odds = parseOddsFromGame(matchedGame);
        const key = `${game.homeTeamName}-${game.awayTeamName}-${game.gameDate.split("T")[0]}`;
        oddsMap.set(key, odds);
      }
    }

    return oddsMap;
  } catch (error) {
    console.error("Error fetching odds from TheOddsAPI:", error);
    return oddsMap;
  }
}
