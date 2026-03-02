import type {
  ClockControlPaceInputForSide,
  ClockControlPaceEdge,
  OffensivePaceProfile,
  DefensivePaceProfile,
  ClockControlContextForSide,
} from "../types/game";

/**
 * Compute offensive clock/pace control score.
 * Returns score in [0, 1] where higher = better ability to dictate tempo.
 */
function computeOffenseClockPaceScore(
  o: OffensivePaceProfile
): number {
  const {
    baselineTempo,
    tempoFlexibility,
    runRateNeutral,
    earlyDownSuccessRate,
    runRateWhenLeading,
    fourMinuteOffenseEffectiveness,
    explosiveRateWhenLeading,
    passRateWhenTrailing,
    twoMinuteOffenseEffectiveness,
    comebackExplosivePassRate,
    thirdDownConversionRate,
    averageDriveLengthPlays,
    penaltyRatePaceSituations,
  } = o;

  let score = 0;

  // Baseline + flexibility: 25%
  const baselineControl =
    0.5 * tempoFlexibility + // being able to change tempo is huge
    0.3 * earlyDownSuccessRate +
    0.2 * thirdDownConversionRate;

  score += 0.25 * baselineControl;

  // Clock bleed with lead (4-min): 30%
  const fourMinBlend =
    0.4 * fourMinuteOffenseEffectiveness +
    0.25 * runRateWhenLeading +
    0.2 * averageDriveLengthPlays +
    0.15 * explosiveRateWhenLeading; // still scoring while bleeding is ideal

  score += 0.30 * fourMinBlend;

  // Comeback / pace up (2-min): 30%
  const twoMinBlend =
    0.35 * twoMinuteOffenseEffectiveness +
    0.25 * passRateWhenTrailing +
    0.25 * comebackExplosivePassRate +
    0.15 * baselineTempo; // high baseline tempo helps here

  score += 0.30 * twoMinBlend;

  // Sloppiness penalty: 15%
  const sloppyPenalty = penaltyRatePaceSituations; // 0–1 bad
  score -= 0.15 * sloppyPenalty;

  // Clamp
  if (score < 0) score = 0;
  if (score > 1) score = 1;

  return score;
}

/**
 * Compute defensive pace resistance score.
 * Returns score in [0, 1] where higher = better at resisting pace/clock manipulation.
 */
function computeDefensePaceResistanceScore(
  d: DefensivePaceProfile
): number {
  const {
    conditioningIndex,
    depthQualityFrontSeven,
    depthQualitySecondary,
    substitutionReliability,
    longDriveSuccessRateAllowed,
    fourMinuteDefenseQuality,
    vsTempoVulnerability,
    bustRateVsTempo,
    explosiveAllowedVsTempo,
    preventDefenseQuality,
    twoMinuteDefenseQuality,
  } = d;

  let score = 0;

  // Conditioning / depth / subs: 35%
  const depthBlend =
    0.35 * conditioningIndex +
    0.25 * depthQualityFrontSeven +
    0.20 * depthQualitySecondary +
    0.20 * substitutionReliability;

  score += 0.35 * depthBlend;

  // Against slow bleed (long drives, 4-min): 30%
  const longDriveDefense = 1 - longDriveSuccessRateAllowed; // lower allowed success = stronger
  const fourMinBlend =
    0.6 * fourMinuteDefenseQuality +
    0.4 * longDriveDefense;

  score += 0.30 * fourMinBlend;

  // Against tempo / comeback: 35%
  const tempoVuln = vsTempoVulnerability;          // 0–1 bad
  const tempoBusts = bustRateVsTempo;              // 0–1 bad
  const tempoExplosives = explosiveAllowedVsTempo; // 0–1 bad

  const tempoDefense =
    0.4 * preventDefenseQuality +
    0.3 * twoMinuteDefenseQuality +
    0.3 * (1 - (tempoVuln * 0.4 + tempoBusts * 0.3 + tempoExplosives * 0.3));

  score += 0.35 * tempoDefense;

  // Clamp
  if (score < 0) score = 0;
  if (score > 1) score = 1;

  return score;
}

/**
 * Compute context adjustment based on script role (fav/dog), total, noise.
 * Returns adjustment in [-0.2, +0.2].
 */
function computeClockControlContextAdjustment(
  ctx: ClockControlContextForSide,
  offenseScore: number,
  defenseScore: number
): number {
  const {
    spreadFavorite,
    spreadMagnitude,
    totalPointsExpectation,
    homeOffense,
    crowdNoiseAgainstOffense,
  } = ctx;

  let adj = 0;

  // Script weight
  const scriptEdge = offenseScore - defenseScore;

  // If favorite and good at slow/bleed, small positive bump.
  if (spreadFavorite && spreadMagnitude > 0.3 && scriptEdge > 0) {
    // favorites that can control clock in a lower-total game get extra credit
    const lowTotalFactor = 1 - totalPointsExpectation; // 0–1
    adj += 0.1 * lowTotalFactor * spreadMagnitude;
  }

  // If dog and good at pace/comeback, could slightly boost:
  if (!spreadFavorite && spreadMagnitude > 0.3 && scriptEdge > 0) {
    // high total game helps dogs with pace control
    const highTotalFactor = totalPointsExpectation; // 0–1
    adj += 0.1 * highTotalFactor * spreadMagnitude;
  }

  // Crowd noise against offense always slightly negative for changing tempo
  adj -= 0.08 * crowdNoiseAgainstOffense; // [-0.08, 0]

  // Small home comfort bump if home offense
  if (homeOffense) {
    adj += 0.03;
  }

  // clamp
  if (adj > 0.2) adj = 0.2;
  if (adj < -0.2) adj = -0.2;

  return adj;
}

/**
 * Build list of offensive advantages when edge is positive.
 */
function buildClockControlAdvantages(
  o: OffensivePaceProfile,
  d: DefensivePaceProfile,
  ctx: ClockControlContextForSide,
  edgeScore: number
): string[] {
  if (edgeScore <= 0.15) return [];

  const reasons: string[] = [];

  if (o.fourMinuteOffenseEffectiveness > 0.7 && ctx.spreadFavorite) {
    reasons.push("Offense is strong in 4-minute situations, ideal for protecting a lead.");
  }

  if (o.twoMinuteOffenseEffectiveness > 0.7 && !ctx.spreadFavorite) {
    reasons.push("Elite two-minute offense gives comeback and pace-up potential.");
  }

  if (o.tempoFlexibility > 0.7) {
    reasons.push("High tempo flexibility allows shifting between grind and hurry-up.");
  }

  if (d.vsTempoVulnerability > 0.6 && o.baselineTempo > 0.6) {
    reasons.push("Fast baseline tempo exploits a defense vulnerable to pace.");
  }

  if (o.averageDriveLengthPlays > 0.7 && d.longDriveSuccessRateAllowed > 0.5) {
    reasons.push("Sustained drives stretch a defense that struggles on long possessions.");
  }

  return reasons.slice(0, 3);
}

/**
 * Build list of risks when edge is negative.
 */
function buildClockControlRisks(
  o: OffensivePaceProfile,
  d: DefensivePaceProfile,
  ctx: ClockControlContextForSide,
  edgeScore: number
): string[] {
  if (edgeScore >= -0.15) return [];

  const reasons: string[] = [];

  if (o.fourMinuteOffenseEffectiveness < 0.5 && ctx.spreadFavorite) {
    reasons.push("Limited 4-minute offense may struggle to close out a lead.");
  }

  if (o.twoMinuteOffenseEffectiveness < 0.5 && !ctx.spreadFavorite) {
    reasons.push("Weak two-minute offense limits comeback potential.");
  }

  if (d.conditioningIndex > 0.7 && d.depthQualityFrontSeven > 0.7 && d.depthQualitySecondary > 0.7) {
    reasons.push("Well-conditioned, deep defense is hard to wear down with pace or long drives.");
  }

  if (d.fourMinuteDefenseQuality > 0.7 && ctx.spreadFavorite) {
    reasons.push("Defense excels at getting stops in clock-kill situations.");
  }

  if (d.twoMinuteDefenseQuality > 0.7 && !ctx.spreadFavorite) {
    reasons.push("Defense is strong in two-minute situations, hindering late comebacks.");
  }

  if (o.penaltyRatePaceSituations > 0.3) {
    reasons.push("High penalty rate when changing tempo undermines clock control.");
  }

  return reasons.slice(0, 3);
}

/**
 * Main computation: compute clock control pace edge for one side.
 * Returns offense perspective: positive = offense can impose tempo, negative = defense dictates.
 */
export function computeClockControlPaceEdgeForSide(
  input: ClockControlPaceInputForSide
): ClockControlPaceEdge {
  const { offensePace, defensePace, context } = input;

  const offenseScore = computeOffenseClockPaceScore(offensePace);
  const defenseScore = computeDefensePaceResistanceScore(defensePace);

  let edge = offenseScore - defenseScore; // roughly [-1, 1]

  const ctxAdj = computeClockControlContextAdjustment(context, offenseScore, defenseScore);
  edge += ctxAdj;

  if (edge > 1) edge = 1;
  if (edge < -1) edge = -1;

  const primaryAdvantages = buildClockControlAdvantages(offensePace, defensePace, context, edge);
  const primaryRisks = buildClockControlRisks(offensePace, defensePace, context, edge);

  return {
    edgeScore: edge,
    primaryAdvantages,
    primaryRisks,
  };
}
