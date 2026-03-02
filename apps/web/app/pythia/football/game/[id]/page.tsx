import Link from "next/link";
import type { PythiaGameDetail } from "@/lib/pythia/football/types";

async function getGameDetail(id: string): Promise<PythiaGameDetail | null> {
  try {
    const res = await fetch(`http://localhost:3000/api/pythia/football/game/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      return null;
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching game detail:", error);
    return null;
  }
}

interface PageProps {
  params: Promise<{ id: string }>;
}

function getSpreadEdgeLabel(score: number): string {
  if (score > 0.4) return "Strong favorite to cover";
  if (score >= 0.2) return "Moderate favorite edge";
  if (score > -0.2) return "Spread appears sharp";
  return "Underdog likely to cover";
}

function getSpreadEdgeBorderColor(score: number): string {
  if (score > 0.4) return "border-green-500";
  if (score >= 0.2) return "border-green-600";
  if (score > -0.2) return "border-gray-600";
  return "border-red-500";
}

function getUpsetRiskLabel(score: number): string {
  if (score < 0.25) return "Low upset risk";
  if (score < 0.45) return "Dog is live but needs things to break their way";
  if (score < 0.6) return "Legit upset threat";
  return "High upset risk";
}

function getUpsetRiskBorderColor(score: number): string {
  if (score > 0.6) return "border-red-500";
  if (score > 0.45) return "border-orange-500";
  if (score > 0.25) return "border-yellow-500";
  return "border-gray-600";
}

function formatKickoff(kickoff: string): string {
  const date = new Date(kickoff);
  return date.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

export default async function GameDetailPage({ params }: PageProps) {
  const { id } = await params;
  const game = await getGameDetail(id);

  if (!game) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/pythia/football"
            className="inline-block text-blue-400 hover:text-blue-300 mb-6"
          >
            ← Back to games
          </Link>
          <h1 className="text-2xl font-bold text-red-400">Game not found</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/pythia/football"
          className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-6 transition-colors"
        >
          <span className="mr-2">←</span> Back to games
        </Link>

        {/* Game Header */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6 border border-gray-700">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {game.awayTeam.name} <span className="text-gray-500">@</span> {game.homeTeam.name}
              </h1>
              <p className="text-gray-400">{formatKickoff(game.kickoff)}</p>
            </div>
            <div className="flex gap-6">
              <div>
                <div className="text-sm text-gray-500 uppercase mb-1">{game.league}</div>
                <div className="text-lg">
                  <span className="text-gray-400">Spread:</span>{" "}
                  <span className="font-semibold text-blue-400">
                    {game.spread > 0 ? `+${game.spread}` : game.spread}
                  </span>
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">&nbsp;</div>
                <div className="text-lg">
                  <span className="text-gray-400">Total:</span>{" "}
                  <span className="font-semibold text-purple-400">{game.total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Spread Edge Card */}
          <div className={`bg-gray-800 rounded-xl p-6 border-2 ${getSpreadEdgeBorderColor(game.spreadEdge.score)}`}>
            <h2 className="text-xl font-bold mb-4 text-blue-400">Spread Edge Analysis</h2>
            <div className="mb-4">
              <div className="text-5xl font-bold mb-2">
                <span
                  className={
                    game.spreadEdge.score > 0.2
                      ? "text-green-400"
                      : game.spreadEdge.score < -0.2
                      ? "text-red-400"
                      : "text-gray-300"
                  }
                >
                  {game.spreadEdge.score >= 0 ? "+" : ""}
                  {game.spreadEdge.score.toFixed(3)}
                </span>
              </div>
              <div className="text-lg text-gray-300 font-medium">
                {getSpreadEdgeLabel(game.spreadEdge.score)}
              </div>
            </div>

            {game.spreadEdge.reasons && game.spreadEdge.reasons.length > 0 && (
              <div className="mb-4">
                <h3 className="font-semibold mb-2 text-gray-300 text-sm">Key Factors:</h3>
                <ul className="space-y-1">
                  {game.spreadEdge.reasons.map((reason, idx) => (
                    <li key={idx} className="text-sm text-gray-400 flex items-start">
                      <span className="mr-2 text-blue-400">•</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {game.spreadEdge.factorBreakdown && (
              <div className="pt-4 border-t border-gray-700">
                <h3 className="font-semibold mb-2 text-gray-300 text-sm">Top Factor Breakdown:</h3>
                <div className="space-y-1">
                  {Object.entries(game.spreadEdge.factorBreakdown)
                    .sort(([, a], [, b]) => Math.abs(b) - Math.abs(a))
                    .slice(0, 6)
                    .map(([key, value]) => (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="text-gray-500 capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}:
                        </span>
                        <span
                          className={
                            value > 0.05
                              ? "text-green-400 font-medium"
                              : value < -0.05
                              ? "text-red-400 font-medium"
                              : "text-gray-400"
                          }
                        >
                          {value >= 0 ? "+" : ""}
                          {value.toFixed(3)}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* Upset Risk Card */}
          <div className={`bg-gray-800 rounded-xl p-6 border-2 ${getUpsetRiskBorderColor(game.upsetRisk.score)}`}>
            <h2 className="text-xl font-bold mb-4 text-yellow-400">Upset Risk Analysis</h2>
            <div className="mb-4">
              <div className="text-5xl font-bold mb-2">
                <span
                  className={
                    game.upsetRisk.score > 0.6
                      ? "text-red-400"
                      : game.upsetRisk.score > 0.45
                      ? "text-orange-400"
                      : game.upsetRisk.score > 0.25
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }
                >
                  {game.upsetRisk.score.toFixed(3)}
                </span>
              </div>
              <div className="text-lg text-gray-300 font-medium">{getUpsetRiskLabel(game.upsetRisk.score)}</div>
            </div>

            <div className="mb-4 text-sm text-gray-400 bg-gray-900/50 rounded p-3">
              <div><span className="font-semibold text-gray-300">Favorite:</span> {game.upsetRisk.favoriteTeamId}</div>
              <div><span className="font-semibold text-gray-300">Underdog:</span> {game.upsetRisk.underdogTeamId}</div>
            </div>

            {game.upsetRisk.factors && (
              <div>
                <h3 className="font-semibold mb-2 text-gray-300 text-sm">
                  Key Upset Factors (for Dog):
                </h3>
                <div className="space-y-1">
                  {Object.entries(game.upsetRisk.factors)
                    .sort(([, a], [, b]) => Math.abs(b) - Math.abs(a))
                    .slice(0, 6)
                    .map(([key, value]) => (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="text-gray-500 capitalize">
                          {key
                            .replace(/([A-Z])/g, " $1")
                            .replace("For Dog", "")
                            .trim()}
                          :
                        </span>
                        <span
                          className={
                            value > 0.1
                              ? "text-green-400 font-medium"
                              : value < -0.1
                              ? "text-red-400 font-medium"
                              : "text-gray-400"
                          }
                        >
                          {value >= 0 ? "+" : ""}
                          {value.toFixed(3)}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Key Submetrics */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h2 className="text-2xl font-bold mb-6 text-purple-400">Key Matchup Metrics</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {game.trenches && (
              <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                <h3 className="font-semibold mb-3 text-gray-300 flex items-center">
                  <span className="text-blue-400 mr-2">⚔️</span> Trenches
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Home OL Pass:</span>
                    <span
                      className={
                        game.trenches.home.olPass.advantage > 0.1
                          ? "text-green-400 font-medium"
                          : game.trenches.home.olPass.advantage < -0.1
                          ? "text-red-400 font-medium"
                          : "text-gray-400"
                      }
                    >
                      {game.trenches.home.olPass.advantage >= 0 ? "+" : ""}
                      {game.trenches.home.olPass.advantage.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Home OL Run:</span>
                    <span
                      className={
                        game.trenches.home.olRun.advantage > 0.1
                          ? "text-green-400 font-medium"
                          : game.trenches.home.olRun.advantage < -0.1
                          ? "text-red-400 font-medium"
                          : "text-gray-400"
                      }
                    >
                      {game.trenches.home.olRun.advantage >= 0 ? "+" : ""}
                      {game.trenches.home.olRun.advantage.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Away OL Pass:</span>
                    <span
                      className={
                        game.trenches.away.olPass.advantage > 0.1
                          ? "text-green-400 font-medium"
                          : game.trenches.away.olPass.advantage < -0.1
                          ? "text-red-400 font-medium"
                          : "text-gray-400"
                      }
                    >
                      {game.trenches.away.olPass.advantage >= 0 ? "+" : ""}
                      {game.trenches.away.olPass.advantage.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Away OL Run:</span>
                    <span
                      className={
                        game.trenches.away.olRun.advantage > 0.1
                          ? "text-green-400 font-medium"
                          : game.trenches.away.olRun.advantage < -0.1
                          ? "text-red-400 font-medium"
                          : "text-gray-400"
                      }
                    >
                      {game.trenches.away.olRun.advantage >= 0 ? "+" : ""}
                      {game.trenches.away.olRun.advantage.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {game.wrCbMatchups && (
              <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                <h3 className="font-semibold mb-3 text-gray-300 flex items-center">
                  <span className="text-yellow-400 mr-2">🏈</span> WR/CB Matchups
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Home WR Mismatch:</span>
                    <span className="text-gray-400">
                      {game.wrCbMatchups.homeWrMismatchScore.toFixed(3)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Away WR Mismatch:</span>
                    <span className="text-gray-400">
                      {game.wrCbMatchups.awayWrMismatchScore.toFixed(3)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-700">
                    <span className="text-gray-500 font-medium">Edge for Dog:</span>
                    <span
                      className={
                        game.wrCbMatchups.wrMismatchEdgeForDog > 0.05
                          ? "text-green-400 font-medium"
                          : game.wrCbMatchups.wrMismatchEdgeForDog < -0.05
                          ? "text-red-400 font-medium"
                          : "text-gray-400"
                      }
                    >
                      {game.wrCbMatchups.wrMismatchEdgeForDog >= 0 ? "+" : ""}
                      {game.wrCbMatchups.wrMismatchEdgeForDog.toFixed(3)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {game.redZoneEdge && (
              <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                <h3 className="font-semibold mb-3 text-gray-300 flex items-center">
                  <span className="text-red-400 mr-2">🎯</span> Red Zone Edge
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Favorite Score:</span>
                    <span className="text-gray-400">
                      {game.redZoneEdge.favoriteScore.toFixed(3)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Dog Score:</span>
                    <span className="text-gray-400">{game.redZoneEdge.dogScore.toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-700">
                    <span className="text-gray-500 font-medium">Advantage for Dog:</span>
                    <span
                      className={
                        game.redZoneEdge.advantageForDog > 0.05
                          ? "text-green-400 font-medium"
                          : game.redZoneEdge.advantageForDog < -0.05
                          ? "text-red-400 font-medium"
                          : "text-gray-400"
                      }
                    >
                      {game.redZoneEdge.advantageForDog >= 0 ? "+" : ""}
                      {game.redZoneEdge.advantageForDog.toFixed(3)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {game.specialTeamsVolatility && (
              <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                <h3 className="font-semibold mb-3 text-gray-300 flex items-center">
                  <span className="text-orange-400 mr-2">⚡</span> Special Teams Volatility
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Favorite Chaos:</span>
                    <span className="text-gray-400">
                      {game.specialTeamsVolatility.favoriteChaosIndex.toFixed(3)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Dog Chaos:</span>
                    <span className="text-gray-400">
                      {game.specialTeamsVolatility.dogChaosIndex.toFixed(3)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-700">
                    <span className="text-gray-500 font-medium">Volatility for Dog:</span>
                    <span
                      className={
                        game.specialTeamsVolatility.volatilityForDog > 0.05
                          ? "text-green-400 font-medium"
                          : game.specialTeamsVolatility.volatilityForDog < -0.05
                          ? "text-red-400 font-medium"
                          : "text-gray-400"
                      }
                    >
                      {game.specialTeamsVolatility.volatilityForDog >= 0 ? "+" : ""}
                      {game.specialTeamsVolatility.volatilityForDog.toFixed(3)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
