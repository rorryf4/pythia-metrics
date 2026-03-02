import type {
  GameInput,
  OffenseExplosivesProfile,
  DefenseExplosivesProfile,
} from "../types/game";
import type { ExplosiveMatchups } from "../types/sheet";

/**
 * Compute explosive potential for one side (offense vs opposing defense)
 * Returns a score in [-1, 1] where:
 *  - Positive = high explosive upside (deep shots + long runs)
 *  - Negative = low explosive potential
 *  - ~0 = average/neutral explosive potential
 */
function computeExplosivesForSide(
  offense: OffenseExplosivesProfile,
  defense: DefenseExplosivesProfile
): number {
  // Offensive pass threat: WR explosiveness, QB aggressiveness, scheme verticality
  const offPassThreat =
    0.5 * offense.wrExplosiveness +
    0.3 * offense.qbAggressiveness +
    0.2 * offense.schemeVerticality;

  // Offensive run threat: RB explosiveness, scheme verticality
  const offRunThreat =
    0.7 * offense.rbExplosiveness +
    0.3 * offense.schemeVerticality;

  // Defensive pass leak: explosive pass allowed, bust rate, tackle reliability
  const defPassLeak =
    0.6 * defense.explosivePassAllowed +
    0.3 * defense.bustRate -
    0.3 * defense.tackleReliability;

  // Defensive run leak: explosive run allowed, tackle reliability
  const defRunLeak =
    0.7 * defense.explosiveRunAllowed -
    0.3 * defense.tackleReliability;

  // Combine offensive threat and defensive leak for pass and run
  const passExplosive = 0.6 * offPassThreat + 0.4 * defPassLeak;
  const runExplosive = 0.6 * offRunThreat + 0.4 * defRunLeak;

  // Weight pass explosiveness more heavily (75/25 split)
  const rawExplosives =
    0.75 * passExplosive +
    0.25 * runExplosive;

  // rawExplosives is roughly in [0, 1], map to [-1, 1] centered at 0.5
  const centered = (rawExplosives - 0.5) * 2;
  const score = Math.max(-1, Math.min(1, centered));

  return score;
}

/**
 * Compute explosive matchups for both teams
 */
export function computeExplosiveMatchups(game: GameInput): ExplosiveMatchups {
  const homeExplosivesScore = computeExplosivesForSide(
    game.homeTeam.offense.explosives,
    game.awayTeam.defense.explosives
  );

  const awayExplosivesScore = computeExplosivesForSide(
    game.awayTeam.offense.explosives,
    game.homeTeam.defense.explosives
  );

  return {
    homeExplosivesScore,
    awayExplosivesScore,
  };
}

/**
 * Compute explosive edge for the underdog
 * Positive = underdog has more explosive upside
 * Negative = favorite has more explosive upside
 */
export function computeExplosiveEdgeForDog(
  matchups: ExplosiveMatchups,
  isDogHome: boolean,
  wrMismatchEdgeForDog: number
): number {
  const dogScore = isDogHome
    ? matchups.homeExplosivesScore
    : matchups.awayExplosivesScore;

  const favoriteScore = isDogHome
    ? matchups.awayExplosivesScore
    : matchups.homeExplosivesScore;

  const baseExplosiveEdgeForDog = dogScore - favoriteScore;

  // Internal weight for WR mismatch contribution to explosive factor
  const WR_MISMATCH_IN_EXPLOSIVE_WEIGHT = 0.35;

  // Apply WR mismatch adjustment
  const wrAdj = WR_MISMATCH_IN_EXPLOSIVE_WEIGHT * wrMismatchEdgeForDog;
  const rawExplosiveEdgeForDog = baseExplosiveEdgeForDog + wrAdj;
  const explosiveEdgeForDog = Math.max(-1, Math.min(1, rawExplosiveEdgeForDog));

  return explosiveEdgeForDog;
}
