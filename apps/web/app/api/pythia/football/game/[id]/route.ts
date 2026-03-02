import { NextRequest, NextResponse } from "next/server";
import { getGameById, getTeamProfile } from "@/lib/pythia/data/dataService";
import { buildGameInput } from "@/lib/pythia/data/buildGameInput";
import { runMetricsForGame } from "@aetherlabs/pythia-engine/src/pipeline/runMetricsForGame";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const game = await getGameById(id);

    if (!game) {
      return NextResponse.json({ error: "Game not found" }, { status: 404 });
    }

    // Fetch team profiles
    const [home, away] = await Promise.all([
      getTeamProfile(game.league, game.homeTeamId, game.homeTeamName),
      getTeamProfile(game.league, game.awayTeamId, game.awayTeamName),
    ]);

    const { input, favoriteTeamId } = buildGameInput(game, home, away);
    const sheet = runMetricsForGame(input, favoriteTeamId);

    return NextResponse.json({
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
        reasons: sheet.spreadEdge.reasons,
        factorBreakdown: sheet.spreadEdge.factorBreakdown,
      },
      upsetRisk: {
        score: sheet.upset.riskScore,
        favoriteTeamId: sheet.upset.favoriteTeamId,
        underdogTeamId: sheet.upset.underdogTeamId,
        factors: sheet.upset.factors,
      },
      // Include key mid-level metrics for deeper analysis
      trenches: {
        home: sheet.trenches.home,
        away: sheet.trenches.away,
      },
      wrCbMatchups: sheet.wrCbMatchups,
      redZoneEdge: sheet.redZoneEdge,
      specialTeamsVolatility: sheet.specialTeamsVolatility,
      explosives: sheet.explosives,
      volatility: sheet.volatility,
      weatherMatchups: sheet.weatherMatchups,
      passRushMatchups: sheet.passRushMatchups,
    });
  } catch (error) {
    console.error("Error in /api/pythia/football/game/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
