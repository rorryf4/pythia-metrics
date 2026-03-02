import type { SpreadEdge } from "../types/sheet";
import { clampEdge } from "../utils/edge";

/**
 * Spread Edge Module
 *
 * Estimates how likely the favorite is to cover the spread.
 * Emphasizes stability, control, repeatability, and matchup leverage.
 * Excludes volatility/chaos factors that dominate upsetRisk.
 *
 * Philosophy:
 * - Where upsetRisk rewards volatility, spreadEdge rewards reliability
 * - Favorite-oriented (positive = favorite covers)
 * - Structural and script-fit factors dominate
 */

/**
 * Spread Edge Weights
 *
 * Category distribution:
 * - Macro Stability: 40% (trenches, pass protection, scheme, discipline)
 * - Drive Reliability: 35% (red zone, RB, WR/CB, game state)
 * - Game Control: 25% (clock control, weather stability)
 *
 * Total: 1.00
 */
const SPREAD_WEIGHTS = {
  // Macro Stability (0.40 total)
  TRENCHES: 0.15,
  PASS_PROTECTION: 0.10,
  SCHEME: 0.10,
  DISCIPLINE: 0.05,

  // Drive Reliability (0.35 total)
  RED_ZONE: 0.12,
  RB: 0.08,
  WR_CB: 0.10,
  GAME_STATE: 0.05,

  // Game Control (0.25 total)
  CLOCK: 0.15,
  WEATHER: 0.10,
} as const;

export interface SpreadEdgeFactors {
  // Macro Stability
  trenchesEdgeForFavorite: number;       // -1 to 1
  passProtectionEdgeForFavorite: number; // -1 to 1
  schemeStabilityForFavorite: number;    // -1 to 1
  disciplineForFavorite: number;         // -1 to 1

  // Drive Reliability
  redZoneEdgeForFavorite: number;        // -1 to 1
  rbConsistencyForFavorite: number;      // -1 to 1
  wrCbMismatchForFavorite: number;       // -1 to 1
  gameStateFitForFavorite: number;       // -1 to 1

  // Game Control
  clockControlAdvantageForFavorite: number; // -1 to 1
  weatherStabilityForFavorite: number;      // -1 to 1
}

/**
 * Build reason strings for spread edge
 */
function buildSpreadEdgeReasons(params: {
  factors: SpreadEdgeFactors;
  factorBreakdown: Record<string, number>;
  score: number;
}): string[] {
  const { factors, factorBreakdown, score } = params;
  const reasons: string[] = [];

  // Only include factors with meaningful weighted contribution (≥ 0.07)
  const threshold = 0.07;

  // Trenches
  if (Math.abs(factorBreakdown.trenches) >= threshold) {
    if (factorBreakdown.trenches > 0) {
      reasons.push("Favorite has superior trench control on both sides of the ball");
    } else {
      reasons.push("Dog has advantage in trenches, limiting favorite's ability to control tempo");
    }
  }

  // Red Zone
  if (Math.abs(factorBreakdown.redZone) >= threshold) {
    if (factorBreakdown.redZone > 0) {
      reasons.push("Favorite offense finishes drives reliably in the red zone");
    } else {
      reasons.push("Favorite struggles to convert red zone opportunities into touchdowns");
    }
  }

  // Clock Control
  if (Math.abs(factorBreakdown.clock) >= threshold) {
    if (factorBreakdown.clock > 0) {
      reasons.push("Clock-control dynamics favor the favorite maintaining and extending leads");
    } else {
      reasons.push("Dog's pace advantage could limit favorite's possessions and scoring margin");
    }
  }

  // WR/CB
  if (Math.abs(factorBreakdown.wrCb) >= threshold) {
    if (factorBreakdown.wrCb > 0) {
      reasons.push("WR/CB matchups create reliable separation for the favorite");
    } else {
      reasons.push("Dog's coverage neutralizes favorite's receiving threats");
    }
  }

  // Scheme
  if (Math.abs(factorBreakdown.scheme) >= threshold) {
    if (factorBreakdown.scheme > 0) {
      reasons.push("Favorite's scheme demonstrates higher stability under pressure");
    } else {
      reasons.push("Dog's defensive scheme creates structural problems for favorite's offense");
    }
  }

  // Pass Protection
  if (Math.abs(factorBreakdown.passProtection) >= threshold) {
    if (factorBreakdown.passProtection > 0) {
      reasons.push("Favorite's pass protection provides consistent pocket stability");
    } else {
      reasons.push("Dog's pass rush threatens to disrupt favorite's passing game");
    }
  }

  // Weather
  if (Math.abs(factorBreakdown.weather) >= threshold) {
    if (factorBreakdown.weather > 0) {
      reasons.push("Weather conditions support favorite's game plan execution");
    } else {
      reasons.push("Weather instability may limit favorite's offensive consistency");
    }
  }

  // Game State
  if (Math.abs(factorBreakdown.gameState) >= threshold) {
    if (factorBreakdown.gameState > 0) {
      reasons.push("Expected game script aligns with favorite's strengths");
    } else {
      reasons.push("Game script likely forces favorite into unfavorable situations");
    }
  }

  // If we have very few reasons, add a summary
  if (reasons.length === 0) {
    if (Math.abs(score) < 0.10) {
      reasons.push("Spread edge is neutral with balanced advantages on both sides");
    } else if (score > 0) {
      reasons.push("Favorite holds moderate overall edge across multiple factors");
    } else {
      reasons.push("Dog has moderate overall edge across multiple factors");
    }
  }

  // Return 2-5 reasons (prioritize structural factors)
  return reasons.slice(0, 5);
}

/**
 * Compute spread edge
 */
export function computeSpreadEdge(factors: SpreadEdgeFactors): SpreadEdge {
  // Compute weighted contributions
  const contributions = {
    trenches: SPREAD_WEIGHTS.TRENCHES * factors.trenchesEdgeForFavorite,
    passProtection: SPREAD_WEIGHTS.PASS_PROTECTION * factors.passProtectionEdgeForFavorite,
    scheme: SPREAD_WEIGHTS.SCHEME * factors.schemeStabilityForFavorite,
    discipline: SPREAD_WEIGHTS.DISCIPLINE * factors.disciplineForFavorite,
    redZone: SPREAD_WEIGHTS.RED_ZONE * factors.redZoneEdgeForFavorite,
    rb: SPREAD_WEIGHTS.RB * factors.rbConsistencyForFavorite,
    wrCb: SPREAD_WEIGHTS.WR_CB * factors.wrCbMismatchForFavorite,
    gameState: SPREAD_WEIGHTS.GAME_STATE * factors.gameStateFitForFavorite,
    clock: SPREAD_WEIGHTS.CLOCK * factors.clockControlAdvantageForFavorite,
    weather: SPREAD_WEIGHTS.WEATHER * factors.weatherStabilityForFavorite,
  };

  // Sum all contributions
  const spreadRaw =
    contributions.trenches +
    contributions.passProtection +
    contributions.scheme +
    contributions.discipline +
    contributions.redZone +
    contributions.rb +
    contributions.wrCb +
    contributions.gameState +
    contributions.clock +
    contributions.weather;

  // Clamp to [-1, 1]
  const score = clampEdge(spreadRaw);

  // Build reasons
  const reasons = buildSpreadEdgeReasons({
    factors,
    factorBreakdown: contributions,
    score,
  });

  return {
    score,
    reasons,
    factorBreakdown: contributions,
  };
}
