import type {
  PassRushDeceptionProtectionInputForSide,
  PassRushDeceptionProtectionEdge,
  DefensivePassRushDeceptionProfile,
  OffensiveLineProtectionProfile,
  PassProContextForSide,
} from "../types/game";

/**
 * Compute how nasty/complex the defensive deception package is.
 * Returns score in [0, 1] where higher = more deceptive.
 */
function computeDefenseDeceptionScore(
  d: DefensivePassRushDeceptionProfile
): number {
  const {
    deceptionComplexity,
    stuntTwistRate,
    simulatedPressureRate,
    mugLookRate,
    disguiseFrequency,
    frontMultiplicity,
    blitzRate,
    deceptionExecutionQuality,
  } = d;

  // Complexity & execution are the backbone
  let score =
    0.2 * deceptionComplexity +
    0.15 * stuntTwistRate +
    0.15 * simulatedPressureRate +
    0.1 * mugLookRate +
    0.15 * disguiseFrequency +
    0.1 * frontMultiplicity +
    0.05 * blitzRate +
    0.1 * deceptionExecutionQuality;

  if (score < 0) score = 0;
  if (score > 1) score = 1;

  return score;
}

/**
 * Compute how well the offensive line handles complex pressure packages.
 * Returns score in [0, 1] where higher = better handling.
 */
function computeOffenseProtectionHandlingScore(
  o: OffensiveLineProtectionProfile
): number {
  const {
    basePassProtectionGrade,
    stuntPickupGrade,
    simulatedPressureHandling,
    blitzPickupGrade,
    mugLookHandling,
    frontMultiplicityComfort,
    communicationGrade,
    protectionRuleFlexibility,
  } = o;

  let score =
    0.2 * basePassProtectionGrade +
    0.15 * stuntPickupGrade +
    0.15 * simulatedPressureHandling +
    0.1 * blitzPickupGrade +
    0.1 * mugLookHandling +
    0.1 * frontMultiplicityComfort +
    0.1 * communicationGrade +
    0.1 * protectionRuleFlexibility;

  if (score < 0) score = 0;
  if (score > 1) score = 1;

  return score;
}

/**
 * Compute contextual adjustment based on QB/OC/tempo/noise.
 * Returns adjustment in [-0.2, +0.2].
 */
function computeContextAdjustment(
  ctx: PassProContextForSide
): number {
  const {
    qbVsPressureExperience,
    qbHotRouteMastery,
    ocPressurePlanQuality,
    tempoOffense,
    crowdNoiseAgainstOffense,
  } = ctx;

  // Base support from QB/OC/tempo in [0, ~0.27]
  let support =
    0.07 * qbVsPressureExperience +
    0.07 * qbHotRouteMastery +
    0.08 * ocPressurePlanQuality +
    0.05 * tempoOffense;

  // Noise penalty in [-0.2, 0]
  const noisePenalty = -0.2 * crowdNoiseAgainstOffense;

  const total = support + noisePenalty;

  // clamp to [-0.2, 0.2]
  if (total > 0.2) return 0.2;
  if (total < -0.2) return -0.2;
  return total;
}

/**
 * Build list of offensive advantages when edge is positive.
 */
function buildAdvantages(
  d: DefensivePassRushDeceptionProfile,
  o: OffensiveLineProtectionProfile,
  ctx: PassProContextForSide,
  edgeScore: number
): string[] {
  const reasons: string[] = [];

  if (edgeScore > 0.15) {
    if (o.stuntPickupGrade > d.stuntTwistRate + 0.2) {
      reasons.push("OL handles stunts/twists better than defense executes them.");
    }
    if (o.simulatedPressureHandling > d.simulatedPressureRate + 0.2) {
      reasons.push("Offense is comfortable vs simulated pressures/creepers.");
    }
    if (o.communicationGrade > 0.7 && ctx.crowdNoiseAgainstOffense < 0.5) {
      reasons.push("Strong OL communication and manageable noise environment.");
    }
    if (ctx.qbVsPressureExperience > 0.7) {
      reasons.push("Experienced QB vs pressure reduces deception impact.");
    }
    if (ctx.ocPressurePlanQuality > 0.7) {
      reasons.push("OC has strong built-in answers vs pressure.");
    }
  }

  return reasons.slice(0, 3);
}

/**
 * Build list of risks when edge is negative.
 */
function buildRisks(
  d: DefensivePassRushDeceptionProfile,
  o: OffensiveLineProtectionProfile,
  ctx: PassProContextForSide,
  edgeScore: number
): string[] {
  const reasons: string[] = [];

  if (edgeScore < -0.15) {
    if (d.simulatedPressureRate > o.simulatedPressureHandling + 0.2) {
      reasons.push("Defense leans on simulated pressures OL has struggled with.");
    }
    if (d.mugLookRate > o.mugLookHandling + 0.2) {
      reasons.push("Mug looks and sugar fronts may stress protection IDs.");
    }
    if (d.frontMultiplicity > o.frontMultiplicityComfort + 0.2) {
      reasons.push("Multiple defensive fronts vs limited OL comfort.");
    }
    if (ctx.crowdNoiseAgainstOffense > 0.6 && o.communicationGrade < 0.6) {
      reasons.push("High noise + shaky communication may cause busts.");
    }
    if (ctx.qbVsPressureExperience < 0.4) {
      reasons.push("Inexperienced QB vs complex pressure packages.");
    }
  }

  return reasons.slice(0, 3);
}

/**
 * Main computation: compute pass rush deception vs protection edge for one side.
 * Returns offense perspective: positive = offense advantage, negative = defense advantage.
 */
export function computePassRushDeceptionProtectionEdgeForSide(
  input: PassRushDeceptionProtectionInputForSide
): PassRushDeceptionProtectionEdge {
  const { defenseDeception, offenseProtection, context } = input;

  const defenseScore = computeDefenseDeceptionScore(defenseDeception);
  const offenseScore = computeOffenseProtectionHandlingScore(offenseProtection);
  const contextAdj = computeContextAdjustment(context);

  // Offense perspective: higher offenseScore vs defenseScore is good
  let raw = offenseScore - defenseScore; // roughly [-1, 1]

  raw += contextAdj; // small shift based on QB/OC/noise

  // Hard clamp to [-1, 1]
  if (raw > 1) raw = 1;
  if (raw < -1) raw = -1;

  // Build reasons
  const primaryAdvantages = buildAdvantages(defenseDeception, offenseProtection, context, raw);
  const primaryRisks = buildRisks(defenseDeception, offenseProtection, context, raw);

  return {
    edgeScore: raw,
    primaryAdvantages,
    primaryRisks,
  };
}
