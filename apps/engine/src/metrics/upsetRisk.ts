import type { UpsetRisk, UpsetRiskFactors } from "../types/sheet";

function normalizeEdge(edge: number): number {
  return Math.max(0, Math.min(1, (edge + 1) / 2));
}

/**
 * ============================================================================
 * UPSET RISK FACTOR WIRING MAP
 * ============================================================================
 *
 * This map documents all factors feeding into upset risk calculation.
 * All factors are normalized to [-1, 1] range before weighting.
 *
 * Category Legend:
 *   STRUCTURAL = Core team quality/matchup advantages (talent, scheme, execution)
 *   VOLATILITY = Chaos, variance, and context factors that widen outcome distribution
 *
 * Factor                        | Category    | Weight | Range    | Sign Convention
 * ----------------------------- | ----------- | ------ | -------- | ---------------
 * trenchesEdgeForDog            | STRUCTURAL  | 0.11   | [-1, 1]  | + = dog better
 * explosiveEdgeForDog           | STRUCTURAL  | 0.16   | [-1, 1]  | + = dog better
 * schemeEdgeForDog              | STRUCTURAL  | 0.11   | [-1, 1]  | + = dog better
 * rbEdgeForDog                  | STRUCTURAL  | 0.06   | [-1, 1]  | + = dog better
 * wrCbArchetypeEdgeForDog       | STRUCTURAL  | 0.14   | [-1, 1]  | + = dog better
 * redZoneEdgeForDog             | STRUCTURAL  | 0.05   | [-1, 1]  | + = dog better
 * passRushEdgeForDog            | STRUCTURAL  | 0.04   | [-1, 1]  | + = dog better
 * volatilityEdgeForDog          | VOLATILITY  | 0.08   | [-1, 1]  | + = dog better
 * refTiltForDog                 | VOLATILITY  | 0.07   | [-1, 1]  | + = dog better
 * weatherEdgeForDog             | VOLATILITY  | 0.06   | [-1, 1]  | + = dog better
 * specialTeamsVolatilityForDog  | VOLATILITY  | 0.09   | [-1, 1]  | + = dog better
 * momentumEdgeForDog            | VOLATILITY  | 0.03   | [-1, 1]  | + = dog better
 *
 * STRUCTURAL SUM:  0.11 + 0.16 + 0.11 + 0.06 + 0.14 + 0.05 + 0.04 = 0.67
 * VOLATILITY SUM:  0.08 + 0.07 + 0.06 + 0.09 + 0.03 = 0.33
 * TOTAL SUM:       1.00
 *
 * NOTE: The following factors are present in UpsetRiskFactors but NOT currently weighted:
 *   - wrCbEdgeForDog (overall WR/CB matchup - superseded by wrCbArchetypeEdgeForDog)
 *   - gameStateEdgeForDog (game script/flow - currently captured via other factors)
 */

const TRENCHES_WEIGHT = 0.11;           // STRUCTURAL
const EXPLOSIVE_WEIGHT = 0.16;          // STRUCTURAL
const SCHEME_WEIGHT = 0.11;             // STRUCTURAL
const VOLATILITY_WEIGHT = 0.08;         // VOLATILITY
const REFS_WEIGHT = 0.07;               // VOLATILITY
const WEATHER_WEIGHT = 0.06;            // VOLATILITY
const RB_WEIGHT = 0.06;                 // STRUCTURAL
const WR_CB_ARCHETYPE_WEIGHT = 0.14;    // STRUCTURAL
const RED_ZONE_WEIGHT = 0.05;           // STRUCTURAL
const MOMENTUM_WEIGHT = 0.03;           // VOLATILITY
const PASS_RUSH_WEIGHT = 0.04;          // STRUCTURAL
const SPECIAL_TEAMS_WEIGHT = 0.09;      // VOLATILITY

export function computeUpsetRisk(
  favoriteTeamId: string,
  underdogTeamId: string,
  factors: UpsetRiskFactors
): UpsetRisk {
  const t = normalizeEdge(factors.trenchesEdgeForDog);
  const e = normalizeEdge(factors.explosiveEdgeForDog);
  const s = normalizeEdge(factors.schemeEdgeForDog);
  const r = normalizeEdge(factors.refTiltForDog);
  const w = normalizeEdge(factors.weatherEdgeForDog);
  const v = normalizeEdge(factors.volatilityEdgeForDog);
  const rb = normalizeEdge(factors.rbEdgeForDog);
  const wrCbArch = normalizeEdge(factors.wrCbArchetypeEdgeForDog);
  const rz = normalizeEdge(factors.redZoneEdgeForDog);
  const m = normalizeEdge(factors.momentumEdgeForDog);
  const pr = normalizeEdge(factors.passRushEdgeForDog);
  const st = normalizeEdge(factors.specialTeamsVolatilityForDog);

  const raw =
    TRENCHES_WEIGHT * t +
    EXPLOSIVE_WEIGHT * e +
    SCHEME_WEIGHT * s +
    VOLATILITY_WEIGHT * v +
    REFS_WEIGHT * r +
    WEATHER_WEIGHT * w +
    RB_WEIGHT * rb +
    WR_CB_ARCHETYPE_WEIGHT * wrCbArch +
    RED_ZONE_WEIGHT * rz +
    MOMENTUM_WEIGHT * m +
    PASS_RUSH_WEIGHT * pr +
    SPECIAL_TEAMS_WEIGHT * st;

  const riskScore = Math.max(0, Math.min(1, raw));

  return {
    favoriteTeamId,
    underdogTeamId,
    riskScore,
    factors,
  };
}
