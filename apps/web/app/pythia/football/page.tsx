"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { PythiaGamesListResponse, PythiaGameListItem } from "@/lib/pythia/football/types";

function formatKickoff(kickoff: string): string {
  const date = new Date(kickoff);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

function formatSpreadEdge(score: number): string {
  return score >= 0 ? `+${score.toFixed(2)}` : score.toFixed(2);
}

function colorClassForSpreadEdge(score: number): string {
  if (score >= 0.4) return "text-green-400 font-semibold";
  if (score >= 0.2) return "text-green-300";
  if (score > -0.2) return "text-gray-300";
  if (score > -0.4) return "text-red-300";
  return "text-red-400 font-semibold";
}

function colorClassForUpsetRisk(score: number): string {
  if (score > 0.6) return "text-red-400 font-semibold";
  if (score > 0.45) return "text-orange-400 font-semibold";
  if (score > 0.25) return "text-yellow-400 font-semibold";
  return "text-gray-300";
}

type LeagueFilter = "all" | "nfl" | "cfb";

export default function PythiaFootballPage() {
  const [selectedDate, setSelectedDate] = useState("2025-09-07");
  const [selectedLeague, setSelectedLeague] = useState<LeagueFilter>("all");
  const [games, setGames] = useState<PythiaGameListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchGames() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/pythia/football/games?date=${selectedDate}`);
        if (!res.ok) {
          throw new Error("Failed to fetch games");
        }
        const data: PythiaGamesListResponse = await res.json();
        setGames(data.games);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }
    fetchGames();
  }, [selectedDate]);

  const filteredGames = games.filter((game) => {
    if (selectedLeague === "all") return true;
    return game.league === selectedLeague;
  });

  return (
    <div className="min-h-screen p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-6">Football Pythia</h1>

          {/* Date Picker and League Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6 items-start sm:items-center">
            <div>
              <label htmlFor="date-picker" className="block text-sm font-medium text-gray-400 mb-2">
                Select Date
              </label>
              <input
                id="date-picker"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="league-filter" className="block text-sm font-medium text-gray-400 mb-2">
                League
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedLeague("all")}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedLeague === "all"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setSelectedLeague("nfl")}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedLeague === "nfl"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  NFL
                </button>
                <button
                  onClick={() => setSelectedLeague("cfb")}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedLeague === "cfb"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  CFB
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <p className="mt-4 text-gray-400">Loading games...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 text-red-400">
            Could not load games for this date. {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredGames.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            No games scheduled for {selectedDate}
            {selectedLeague !== "all" && ` in ${selectedLeague.toUpperCase()}`}
          </div>
        )}

        {/* Games Table */}
        {!loading && !error && filteredGames.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 font-semibold text-gray-300">Time</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-300">Matchup</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-300">Spread</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-300">Spread Edge</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-300">Upset Risk</th>
                </tr>
              </thead>
              <tbody>
                {filteredGames.map((game) => (
                  <tr
                    key={game.id}
                    className="border-b border-gray-800 hover:bg-gray-800 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <Link
                        href={`/pythia/football/game/${game.id}`}
                        className="block text-gray-300 hover:text-blue-400"
                      >
                        {formatKickoff(game.kickoff)}
                      </Link>
                    </td>
                    <td className="py-4 px-4">
                      <Link
                        href={`/pythia/football/game/${game.id}`}
                        className="block hover:text-blue-400"
                      >
                        <div className="font-medium">
                          {game.awayTeam.name} @ {game.homeTeam.name}
                        </div>
                        <div className="text-sm text-gray-500 uppercase">{game.league}</div>
                      </Link>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Link
                        href={`/pythia/football/game/${game.id}`}
                        className="block text-gray-300 hover:text-blue-400"
                      >
                        {game.spread > 0 ? `+${game.spread}` : game.spread}
                      </Link>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Link
                        href={`/pythia/football/game/${game.id}`}
                        className="block hover:text-blue-400"
                      >
                        <span className={colorClassForSpreadEdge(game.spreadEdge.score)}>
                          {formatSpreadEdge(game.spreadEdge.score)}
                        </span>
                      </Link>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Link
                        href={`/pythia/football/game/${game.id}`}
                        className="block hover:text-blue-400"
                      >
                        <span className={colorClassForUpsetRisk(game.upsetRisk.score)}>
                          {game.upsetRisk.score.toFixed(2)}
                        </span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Legend */}
        {!loading && !error && filteredGames.length > 0 && (
          <div className="mt-8 text-sm text-gray-500 space-y-1">
            <p>
              <strong className="text-gray-400">Spread Edge:</strong> Positive = favorite likely to
              cover | Negative = dog likely to cover
            </p>
            <p>
              <strong className="text-gray-400">Upset Risk:</strong> Higher score = greater chance
              of underdog winning outright
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
