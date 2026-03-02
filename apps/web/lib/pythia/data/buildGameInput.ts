/**
 * Build Game Input
 * Constructs the complete GameInput structure for the Pythia engine
 */

import type { GameInput, TeamInput } from "@aetherlabs/pythia-engine/src/types/game";
import type { ScheduledGame } from "./dataService";

export interface BuildGameInputResult {
  input: GameInput;
  favoriteTeamId: string;
}

/**
 * Build complete GameInput for the Pythia engine
 */
export function buildGameInput(
  game: ScheduledGame,
  homeTeam: TeamInput,
  awayTeam: TeamInput
): BuildGameInputResult {
  // Determine favorite based on spread
  // Spread is from home team perspective: negative = home favored, positive = away favored
  const isFavorite = game.spread < 0;
  const favoriteTeamId = isFavorite ? game.homeTeamId : game.awayTeamId;

  const input: GameInput = {
    gameId: game.id,
    homeTeam,
    awayTeam,
    venue: {
      name: `${homeTeam.name} Stadium`,
      surface: "turf", // Default to turf
    },
    refs: {
      crew: {
        overallFlagRate: 0.50,
        dpiBias: 0.50,
        defHoldBias: 0.50,
        offHoldBias: 0.50,
        roughnessStrictness: 0.50,
        homeBias: 0.0,
      },
    },
    conditions: {
      temperature: 72,
      windSpeed: 5,
      precipitation: false,
    },
    context: {
      spread: game.spread,
      totalPoints: game.total,
    },
    weather: {
      temperatureF: 72,
      windMph: 5,
      windGustMph: null,
      precipitationType: "none",
      precipitationIntensity: 0,
      fieldType: "turf",
    },
  };

  return {
    input,
    favoriteTeamId,
  };
}
