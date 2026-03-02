import { NextRequest, NextResponse } from "next/server";
import { getGamesWithOdds, getMultipleTeamProfiles } from "@/lib/pythia/data/dataService";
import { buildGameInput } from "@/lib/pythia/data/buildGameInput";
import { runMetricsForGame } from "@aetherlabs/pythia-engine/src/pipeline/runMetricsForGame";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date") || "2025-09-07"; // default to first NFL sunday

    // Fetch games with odds from external APIs
    const games = await getGamesWithOdds(date, "all");

    if (games.length === 0) {
      return NextResponse.json({ date, games: [] });
    }

    // Group teams by league for efficient batch fetching
    const nflTeams = new Set<{ teamId: string; teamName: string }>();
    const cfbTeams = new Set<{ teamId: string; teamName: string }>();

    for (const game of games) {
      const homeTeam = { teamId: game.homeTeamId, teamName: game.homeTeamName };
      const awayTeam = { teamId: game.awayTeamId, teamName: game.awayTeamName };

      if (game.league === "nfl") {
        nflTeams.add(homeTeam);
        nflTeams.add(awayTeam);
      } else {
        cfbTeams.add(homeTeam);
        cfbTeams.add(awayTeam);
      }
    }

    // Fetch team profiles in batches
    const [nflProfiles, cfbProfiles] = await Promise.all([
      nflTeams.size > 0
        ? getMultipleTeamProfiles("nfl", Array.from(nflTeams))
        : Promise.resolve(new Map()),
      cfbTeams.size > 0
        ? getMultipleTeamProfiles("cfb", Array.from(cfbTeams))
        : Promise.resolve(new Map()),
    ]);

    // Combine profile maps
    const allProfiles = new Map([...nflProfiles, ...cfbProfiles]);

    // For this endpoint, return a shallow output (to keep it fast):
    // - basic game info
    // - spreadEdge + upsetRisk scores (no full factor breakdown)
    const results = games.map((game) => {
      const home = allProfiles.get(game.homeTeamId);
      const away = allProfiles.get(game.awayTeamId);

      if (!home || !away) {
        console.warn(`Missing team profile for game ${game.id}`);
        return null;
      }

      const { input, favoriteTeamId } = buildGameInput(game, home, away);
      const sheet = runMetricsForGame(input, favoriteTeamId);

      return {
        id: game.id,
        date: game.date,
        kickoff: game.kickoff,
        league: game.league,
        spread: game.spread,
        total: game.total,
        homeTeam: {
          id: game.homeTeamId,
          name: game.homeTeamName,
        },
        awayTeam: {
          id: game.awayTeamId,
          name: game.awayTeamName,
        },
        spreadEdge: {
          score: sheet.spreadEdge.score,
        },
        upsetRisk: {
          score: sheet.upset.riskScore,
        },
      };
    }).filter(Boolean);

    return NextResponse.json({ date, games: results });
  } catch (error) {
    console.error("Error in /api/pythia/football/games:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
