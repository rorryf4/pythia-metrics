import type {
  RedZoneFinishingInputForSide,
  RedZoneFinishingEdge,
  RedZoneOffenseProfile,
  RedZoneDefenseProfile,
  RedZoneContextForSide,
} from "../types/game";

/**
 * Clamp a value to a range.
 */
function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

/**
 * Compute offensive red zone finishing score.
 * Returns score in [0, 1] where higher = better RZ finishing ability.
 */
function computeOffenseRedZoneScore(o: RedZoneOffenseProfile): number {
  const {
    redZoneTdRate,
    redZoneScoringRate,
    powerRunSuccessRate,
    redZoneRunRate,
    qbDesignedRunThreatRz,
    qbScrambleThreatRz,
    redZonePassRate,
    playActionRzRate,
    contestedCatchThreatRz,
    tightWindowAccuracyRz,
    redZoneTurnoverRate,
    redZonePenaltyRate,
    redZonePlayCallingAggressiveness,
  } = o;

  // Outcomes: 40%
  let score =
    0.25 * redZoneTdRate +
    0.15 * redZoneScoringRate;

  // Run / QB: 25%
  const runBlend =
    0.5 * powerRunSuccessRate +
    0.25 * qbDesignedRunThreatRz +
    0.25 * qbScrambleThreatRz;

  score += 0.25 * runBlend;

  // Pass / contested: 25%
  const passBlend =
    0.4 * tightWindowAccuracyRz +
    0.3 * contestedCatchThreatRz +
    0.2 * playActionRzRate +
    0.1 * redZonePassRate;

  score += 0.25 * passBlend;

  // Process / discipline: 10%
  const turnoversPenalty = redZoneTurnoverRate;  // 0–1 bad
  const penaltiesPenalty = redZonePenaltyRate;   // 0–1 bad
  const aggressivenessBonus = redZonePlayCallingAggressiveness; // 0–1 good (balanced, not stupid)

  score += 0.05 * aggressivenessBonus;
  score -= 0.03 * turnoversPenalty;
  score -= 0.02 * penaltiesPenalty;

  score = clamp(score, 0, 1);

  return score;
}

/**
 * Compute defensive red zone resistance score.
 * Returns score in [0, 1] where higher = better RZ defense.
 */
function computeDefenseRedZoneScore(d: RedZoneDefenseProfile): number {
  const {
    redZoneTdRateAllowed,
    redZoneScoringRateAllowed,
    redZoneRunStuffRate,
    shortYardageSuccessAllowed,
    coverageTightnessRz,
    redZonePressureRate,
    redZoneBlitzRate,
    disruptivePlayRateRz,
    redZoneExplosivesAllowedRate,
    redZonePenaltyRateDefense,
    assignmentBustRateRz,
    goalLineFrontQuality,
  } = d;

  // Convert allowed measures into strength (lower allowed → higher strength)
  const tdPrevention = 1 - redZoneTdRateAllowed;
  const scorePrevention = 1 - redZoneScoringRateAllowed;
  const shortYardageDefense = 1 - shortYardageSuccessAllowed;
  const explosivesPrevention = 1 - redZoneExplosivesAllowedRate;

  // Outcome-level: 40%
  let score =
    0.2 * tdPrevention +
    0.2 * scorePrevention;

  // Run vs pass structure: 35%
  const runBlend =
    0.3 * redZoneRunStuffRate +
    0.3 * shortYardageDefense +
    0.2 * goalLineFrontQuality +
    0.2 * redZoneBlitzRate;

  const passBlend =
    0.4 * coverageTightnessRz +
    0.3 * redZonePressureRate +
    0.3 * disruptivePlayRateRz;

  score += 0.2 * runBlend;
  score += 0.15 * passBlend;

  // Discipline / no free points: 25%
  const disciplinePenalty = 0.5 * redZonePenaltyRateDefense + 0.5 * assignmentBustRateRz;
  // lower disciplinePenalty is good
  const disciplineScore = 1 - disciplinePenalty; // 0–1

  score += 0.15 * disciplineScore;
  score += 0.1 * explosivesPrevention;

  score = clamp(score, 0, 1);

  return score;
}

/**
 * Compute context adjustment based on kicker, 4th-down aggression, noise, weather.
 * Returns adjustment in [-0.2, +0.2].
 */
function computeRedZoneContextAdjustment(
  ctx: RedZoneContextForSide,
  offenseScore: number,
  defenseScore: number
): number {
  const {
    kickerReliability,
    fourthDownAggressiveness,
    crowdNoiseAgainstOffense,
    weatherKickingImpact,
  } = ctx;

  let adj = 0;

  // Kicker context:
  // good kicker is a small positive unless weather is awful
  const effectiveKicker = kickerReliability * (1 - 0.5 * weatherKickingImpact);
  adj += 0.05 * (effectiveKicker - 0.5); // in roughly [-0.025, 0.025]

  // Fourth-down aggression:
  // if offenseScore > defenseScore (O edge), aggression is a small positive
  // if defenseScore > offenseScore (D edge), aggression can backfire (negative)
  const matchupDelta = offenseScore - defenseScore;
  const aggressionImpact = fourthDownAggressiveness - 0.5; // [-0.5, 0.5]

  if (Math.abs(aggressionImpact) > 0.05) {
    if (matchupDelta > 0.1) {
      adj += 0.07 * aggressionImpact; // lean positive when O edge
    } else if (matchupDelta < -0.1) {
      adj -= 0.07 * aggressionImpact; // aggression into bad matchup is risky
    }
  }

  // Noise always hurts offense execution in RZ
  adj -= 0.1 * crowdNoiseAgainstOffense; // in [-0.1, 0]

  // clamp adjustment
  return clamp(adj, -0.2, 0.2);
}

/**
 * Build list of offensive advantages when edge is positive.
 */
function buildRedZoneAdvantages(
  o: RedZoneOffenseProfile,
  d: RedZoneDefenseProfile,
  ctx: RedZoneContextForSide,
  edgeScore: number
): string[] {
  if (edgeScore <= 0.15) return [];

  const reasons: string[] = [];

  if (o.redZoneTdRate > 0.65 && d.redZoneTdRateAllowed > 0.5) {
    reasons.push("Offense finishes drives with a high TD rate vs a leaky red zone defense.");
  }

  if (o.powerRunSuccessRate > 0.7 && (1 - d.shortYardageSuccessAllowed) < 0.6) {
    reasons.push("Strong power run game vs vulnerable short-yardage defense.");
  }

  if (o.contestedCatchThreatRz > 0.7 && d.coverageTightnessRz < 0.6) {
    reasons.push("Elite contested catch weapons vs beatable tight-space coverage.");
  }

  if (o.redZoneTurnoverRate < 0.2 && d.disruptivePlayRateRz < 0.5) {
    reasons.push("Low turnover tendency vs modest disruptive play rate.");
  }

  if (ctx.kickerReliability > 0.7) {
    reasons.push("Reliable kicker secures points on stalled drives.");
  }

  return reasons.slice(0, 3);
}

/**
 * Build list of risks when edge is negative.
 */
function buildRedZoneRisks(
  o: RedZoneOffenseProfile,
  d: RedZoneDefenseProfile,
  ctx: RedZoneContextForSide,
  edgeScore: number
): string[] {
  if (edgeScore >= -0.15) return [];

  const reasons: string[] = [];

  if (o.redZoneTdRate < 0.5 && d.redZoneTdRateAllowed < 0.5) {
    reasons.push("Offense has struggled to convert TDs vs a strong red zone defense.");
  }

  if (o.powerRunSuccessRate < 0.5 && (1 - d.shortYardageSuccessAllowed) > 0.7) {
    reasons.push("Weak short-yardage run game vs stout goal line front.");
  }

  if (o.tightWindowAccuracyRz < 0.5 && d.coverageTightnessRz > 0.7) {
    reasons.push("Limited tight-window accuracy vs suffocating RZ coverage.");
  }

  if (o.redZoneTurnoverRate > 0.25 && d.disruptivePlayRateRz > 0.6) {
    reasons.push("Turnover risk elevated vs highly disruptive RZ defense.");
  }

  if (ctx.crowdNoiseAgainstOffense > 0.6) {
    reasons.push("High crowd noise may cause communication issues and penalties.");
  }

  return reasons.slice(0, 3);
}

/**
 * Main computation: compute red zone finishing edge for one side.
 * Returns offense perspective: positive = offense advantage, negative = defense advantage.
 */
export function computeRedZoneFinishingEdgeForSide(
  input: RedZoneFinishingInputForSide
): RedZoneFinishingEdge {
  const { offenseRz, defenseRz, context } = input;

  const offenseScore = computeOffenseRedZoneScore(offenseRz);
  const defenseScore = computeDefenseRedZoneScore(defenseRz);

  let edge = offenseScore - defenseScore; // [-1,1] rough

  const ctxAdj = computeRedZoneContextAdjustment(context, offenseScore, defenseScore);
  edge += ctxAdj;

  edge = clamp(edge, -1, 1);

  const primaryAdvantages = buildRedZoneAdvantages(offenseRz, defenseRz, context, edge);
  const primaryRisks = buildRedZoneRisks(offenseRz, defenseRz, context, edge);

  return {
    edgeScore: edge,
    primaryAdvantages,
    primaryRisks,
  };
}
