import type { SpecialTeamsProfile } from "../types/game";

/**
 * Special Teams Volatility Module
 *
 * Captures chaos potential from special teams that disproportionately benefits the underdog.
 * Positive volatilityForDog = special teams volatility tilts toward upset fuel.
 */

export interface SpecialTeamsVolatilityResult {
  favoriteChaosIndex: number;  // -1 to 1
  dogChaosIndex: number;       // -1 to 1
  volatilityForDog: number;    // -1 to 1
  reasons: string[];
}

/**
 * Compute stability score: order, the enemy of volatility
 */
function computeStabilityScore(st: SpecialTeamsProfile): number {
  return (
    0.30 * st.kickerStability +
    0.25 * st.punterStability +
    0.25 * st.coverageDiscipline -
    0.20 * st.returnLiability
  );
}

/**
 * Compute chaos score: swing potential that widens variance
 */
function computeChaosScore(st: SpecialTeamsProfile): number {
  return (
    0.45 * st.returnThreat +
    0.35 * st.blockAndMuffRisk +
    0.20 * st.returnLiability
  );
}

/**
 * Clamp value to [-1, 1] range
 */
function clampEdge(x: number): number {
  return Math.max(-1, Math.min(1, x));
}

/**
 * Compute net chaos index for a team
 */
function computeNetChaosIndex(st: SpecialTeamsProfile): number {
  const stability = computeStabilityScore(st);
  const chaos = computeChaosScore(st);
  const raw = chaos - stability; // more chaos vs order
  return clampEdge(raw);
}

/**
 * Build reason strings for special teams volatility
 */
function buildSpecialTeamsVolatilityReasons(params: {
  favorite: SpecialTeamsProfile;
  dog: SpecialTeamsProfile;
  favoriteChaosIndex: number;
  dogChaosIndex: number;
  volatilityForDog: number;
}): string[] {
  const reasons: string[] = [];
  const { favorite, dog, volatilityForDog } = params;

  // If volatility is near-neutral, provide a balanced reason
  if (Math.abs(volatilityForDog) < 0.05) {
    reasons.push("Special teams volatility is roughly balanced between both teams");
    return reasons;
  }

  // Dog advantages (positive volatilityForDog)
  if (volatilityForDog > 0) {
    if (dog.returnThreat - favorite.returnThreat >= 0.15) {
      reasons.push("Dog has a stronger return threat than the favorite");
    }

    if (favorite.returnLiability - dog.returnLiability >= 0.15) {
      reasons.push("Favorite's coverage unit has higher breakdown risk on returns");
    }

    if (dog.blockAndMuffRisk - favorite.blockAndMuffRisk >= 0.15) {
      reasons.push("Dog benefits from higher block/muff chaos on special teams");
    }

    if (favorite.coverageDiscipline - dog.coverageDiscipline >= 0.15) {
      reasons.push("Favorite's coverage discipline advantage is offset by dog's chaos potential");
    }

    if (dog.returnLiability < favorite.returnLiability && Math.abs(dog.returnLiability - favorite.returnLiability) >= 0.10) {
      reasons.push("Dog's return liability is lower than the favorite's, making chaos more favorable to the underdog");
    }
  }

  // Favorite advantages (negative volatilityForDog)
  if (volatilityForDog < 0) {
    if (favorite.kickerStability - dog.kickerStability >= 0.15 && favorite.punterStability - dog.punterStability >= 0.15) {
      reasons.push("Favorite's kicker and punter stability suppress special teams volatility");
    }

    if (favorite.returnThreat - dog.returnThreat >= 0.15) {
      reasons.push("Favorite has stronger return threat, chaos tilts their way");
    }

    if (favorite.coverageDiscipline - dog.coverageDiscipline >= 0.15) {
      reasons.push("Favorite's superior coverage discipline limits dog's chaos opportunities");
    }

    if (dog.returnLiability - favorite.returnLiability >= 0.15) {
      reasons.push("Dog's return coverage breakdowns favor the favorite");
    }
  }

  return reasons.slice(0, 4);
}

/**
 * Main computation: compute special teams volatility for both teams
 */
export function computeSpecialTeamsVolatility(params: {
  favorite: SpecialTeamsProfile;
  dog: SpecialTeamsProfile;
}): SpecialTeamsVolatilityResult {
  const favoriteChaosIndex = computeNetChaosIndex(params.favorite);
  const dogChaosIndex = computeNetChaosIndex(params.dog);

  // Chaos advantage for the dog
  const rawVolatilityForDog = dogChaosIndex - favoriteChaosIndex;
  const volatilityForDog = clampEdge(rawVolatilityForDog);

  const reasons = buildSpecialTeamsVolatilityReasons({
    favorite: params.favorite,
    dog: params.dog,
    favoriteChaosIndex,
    dogChaosIndex,
    volatilityForDog,
  });

  return {
    favoriteChaosIndex,
    dogChaosIndex,
    volatilityForDog,
    reasons,
  };
}
