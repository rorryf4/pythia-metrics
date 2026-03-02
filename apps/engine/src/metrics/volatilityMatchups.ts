import type {
  GameInput,
  OffenseVolatilityProfile,
  DefenseVolatilityProfile,
} from "../types/game";
import type { VolatilityMatchups } from "../types/sheet";

/**
 * Compute volatility/chaos for one side (offense + opposing defense)
 * Returns a score in [-1, 1] where:
 *  - Positive = high-variance, chaotic environment (more turnovers, wild swings)
 *  - Negative = low-variance, boring, low-chaos environment
 *  - ~0 = average/neutral volatility
 */
function computeVolatilityForSide(
  offense: OffenseVolatilityProfile,
  defense: DefenseVolatilityProfile
): number {
  // 1) Offensive chaos driver
  // High aggression + mistakes + sack sensitivity = more chaos
  // Good ball security reduces chaos
  const offensiveChaos =
    0.4 * offense.aggression +
    0.35 * offense.mistakeProneness +
    0.25 * offense.sackSensitivity -
    0.25 * offense.ballSecurity;

  // 2) Defensive chaos driver
  // Pressure + havoc + ball-hawking + tackling variance = more swingy outcomes
  const defensiveChaos =
    0.4 * defense.pressureRate +
    0.3 * defense.havocRate +
    0.2 * defense.ballHawkRate +
    0.1 * defense.tacklingVariance;

  // 3) Combine - emphasize offensive volatility slightly more (60/40 split)
  const rawVolatility =
    0.6 * offensiveChaos +
    0.4 * defensiveChaos;

  // 4) Map to [-1, 1] centered at 0.5
  // 0.5 -> 0 (neutral), 1 -> 1 (high chaos), 0 -> -1 (low chaos)
  const centered = (rawVolatility - 0.5) * 2;
  const score = Math.max(-1, Math.min(1, centered));

  return score;
}

/**
 * Compute volatility matchups for both teams
 */
export function computeVolatilityMatchups(game: GameInput): VolatilityMatchups {
  const homeVolatilityScore = computeVolatilityForSide(
    game.homeTeam.offense.volatility,
    game.awayTeam.defense.volatility
  );

  const awayVolatilityScore = computeVolatilityForSide(
    game.awayTeam.offense.volatility,
    game.homeTeam.defense.volatility
  );

  return {
    homeVolatilityScore,
    awayVolatilityScore,
  };
}

/**
 * Compute volatility edge for the underdog
 * Positive = underdog has more chaos/variance (generally good for upset risk)
 * Negative = favorite has more chaos/variance
 */
export function computeVolatilityEdgeForDog(
  matchups: VolatilityMatchups,
  isDogHome: boolean
): number {
  const dogScore = isDogHome
    ? matchups.homeVolatilityScore
    : matchups.awayVolatilityScore;

  const favoriteScore = isDogHome
    ? matchups.awayVolatilityScore
    : matchups.homeVolatilityScore;

  const edge = dogScore - favoriteScore;
  return Math.max(-1, Math.min(1, edge));
}
