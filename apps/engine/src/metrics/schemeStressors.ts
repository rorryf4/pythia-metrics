import type {
  SchemeStressorsInputForSide,
  SchemeStressorsEdge,
  OffensiveSchemeProfile,
  DefensiveSchemeStressorVulnerabilityProfile,
} from "../types/game";

/**
 * Dimension definition for scheme stressor analysis.
 */
interface Dimension {
  name: string;
  offenseFeature: keyof OffensiveSchemeProfile;
  defenseVulnerability: keyof DefensiveSchemeStressorVulnerabilityProfile;
  weight: number;
  description: string;
}

/**
 * Compute contribution for a single dimension.
 * Returns value in [-1, 1] where:
 *  - Positive = offense feature exploits defense vulnerability
 *  - Negative = defense is comfortable vs this feature
 */
function computeDimensionContribution(
  offenseValue: number,
  defenseVuln: number
): number {
  // If offense uses this feature heavily AND defense is vulnerable to it = positive edge
  // If offense uses this feature heavily BUT defense is not vulnerable = neutral/negative
  // If offense doesn't use this feature much = near neutral regardless of defense

  // Interaction term: high offense usage * high defense vulnerability = stress
  const stressLevel = offenseValue * defenseVuln;

  // Comfort level: high offense usage * low defense vulnerability = defense comfort
  const comfortLevel = offenseValue * (1 - defenseVuln);

  // Net contribution: stress - comfort
  let contribution = stressLevel - comfortLevel;

  // Normalize to [-1, 1] range
  // When offenseValue = 1, defenseVuln = 1: stress = 1, comfort = 0, contribution = 1
  // When offenseValue = 1, defenseVuln = 0: stress = 0, comfort = 1, contribution = -1
  // When offenseValue = 0: stress = 0, comfort = 0, contribution = 0

  if (contribution > 1) contribution = 1;
  if (contribution < -1) contribution = -1;

  return contribution;
}

/**
 * Build the 12 dimensions for scheme stressor analysis.
 * Weights must sum to 1.0.
 */
function buildDimensions(): Dimension[] {
  return [
    {
      name: "Tempo Stress",
      offenseFeature: "tempoFrequency",
      defenseVulnerability: "vsTempoVulnerability",
      weight: 0.12,
      description: "No-huddle pace vs defense's ability to substitute and communicate",
    },
    {
      name: "RPO Threat",
      offenseFeature: "rpoUsage",
      defenseVulnerability: "vsRpoVulnerability",
      weight: 0.10,
      description: "RPO usage vs defense's ability to read and react",
    },
    {
      name: "Play Action",
      offenseFeature: "playActionRate",
      defenseVulnerability: "vsPlayActionVulnerability",
      weight: 0.09,
      description: "PA frequency vs defense's eye discipline and LB/safety bite rate",
    },
    {
      name: "Motion Complexity",
      offenseFeature: "motionUsage",
      defenseVulnerability: "vsMotionVulnerability",
      weight: 0.10,
      description: "Motion frequency vs defense's communication and adjustment quality",
    },
    {
      name: "Formation Variety",
      offenseFeature: "formationVariety",
      defenseVulnerability: "vsFormationVarietyVulnerability",
      weight: 0.08,
      description: "Formation diversity vs defense's recognition and pre-snap adjustment",
    },
    {
      name: "Formation Width",
      offenseFeature: "formationWidth",
      defenseVulnerability: "vsWideFormationsVulnerability",
      weight: 0.09,
      description: "Spread formations vs defense's space coverage ability",
    },
    {
      name: "Heavy Personnel",
      offenseFeature: "heavyPersonnelRate",
      defenseVulnerability: "vsHeavyPersonnelVulnerability",
      weight: 0.08,
      description: "Heavy personnel usage vs defense's run defense in tight formations",
    },
    {
      name: "Light Personnel",
      offenseFeature: "lightPersonnelRate",
      defenseVulnerability: "vsLightPersonnelVulnerability",
      weight: 0.08,
      description: "Light personnel usage vs defense's space coverage in nickel/dime",
    },
    {
      name: "Scheme Creativity",
      offenseFeature: "schemeCreativity",
      defenseVulnerability: "vsCreativeSchemeVulnerability",
      weight: 0.10,
      description: "Offensive innovation vs defense's ability to handle exotic concepts",
    },
    {
      name: "Offensive Discipline",
      offenseFeature: "executionDiscipline",
      defenseVulnerability: "disciplineGrade",
      weight: 0.06,
      description: "Offensive execution vs defensive discipline (inverse relationship)",
    },
    {
      name: "Gameplan Quality Gap",
      offenseFeature: "schemeCreativity",
      defenseVulnerability: "gameplanQuality",
      weight: 0.05,
      description: "Offensive scheme quality vs defensive preparation quality (inverse)",
    },
    {
      name: "Communication Battle",
      offenseFeature: "motionUsage",
      defenseVulnerability: "communicationGrade",
      weight: 0.05,
      description: "Offensive pre-snap complexity vs defensive communication (inverse)",
    },
  ];
}

/**
 * Apply structural adaptability dampener.
 * A high-adaptability DC can partially neutralize scheme advantages.
 */
function applyStructuralAdaptability(
  rawEdge: number,
  dcAdaptability: number
): number {
  // dcAdaptability in [0, 1]
  // High adaptability (e.g., 0.9) should dampen the edge significantly
  // Low adaptability (e.g., 0.2) should barely dampen

  // Dampening factor: reduce the raw edge by up to 30% based on adaptability
  const dampenFactor = 1 - (0.3 * dcAdaptability);

  return rawEdge * dampenFactor;
}

/**
 * Build list of primary stressors (when edge is positive).
 */
function buildStressorsReasons(
  dimensions: Dimension[],
  offense: OffensiveSchemeProfile,
  defense: DefensiveSchemeStressorVulnerabilityProfile,
  edgeScore: number
): string[] {
  const reasons: string[] = [];

  if (edgeScore > 0.15) {
    for (const dim of dimensions) {
      const offVal = offense[dim.offenseFeature] as number;
      const defVuln = defense[dim.defenseVulnerability] as number;

      // Stressor: high offense usage AND high defense vulnerability
      if (offVal > 0.65 && defVuln > 0.65) {
        reasons.push(`${dim.name}: ${dim.description} (O: ${offVal.toFixed(2)}, D vuln: ${defVuln.toFixed(2)})`);
      }
    }
  }

  return reasons.slice(0, 3);
}

/**
 * Build list of comfort zones (when edge is negative).
 */
function buildComfortReasons(
  dimensions: Dimension[],
  offense: OffensiveSchemeProfile,
  defense: DefensiveSchemeStressorVulnerabilityProfile,
  edgeScore: number
): string[] {
  const reasons: string[] = [];

  if (edgeScore < -0.15) {
    for (const dim of dimensions) {
      const offVal = offense[dim.offenseFeature] as number;
      const defVuln = defense[dim.defenseVulnerability] as number;

      // Comfort zone: high offense usage BUT low defense vulnerability
      if (offVal > 0.65 && defVuln < 0.35) {
        reasons.push(`${dim.name}: Defense handles this well (O: ${offVal.toFixed(2)}, D vuln: ${defVuln.toFixed(2)})`);
      }

      // Or: offense doesn't use this much, so defense's weakness doesn't matter
      if (offVal < 0.35 && defVuln > 0.65) {
        reasons.push(`${dim.name}: Offense doesn't exploit this vulnerability (O: ${offVal.toFixed(2)}, D vuln: ${defVuln.toFixed(2)})`);
      }
    }
  }

  return reasons.slice(0, 3);
}

/**
 * Main computation: compute scheme stressors edge for one side.
 * Returns offense perspective: positive = offense exploits defense, negative = defense comfortable.
 */
export function computeSchemeStressorsEdgeForSide(
  input: SchemeStressorsInputForSide
): SchemeStressorsEdge {
  const { offensiveScheme, defensiveVulnerability } = input;

  const dimensions = buildDimensions();

  // Compute weighted sum of all dimension contributions
  let rawScore = 0;
  for (const dim of dimensions) {
    const offVal = offensiveScheme[dim.offenseFeature] as number;
    const defVuln = defensiveVulnerability[dim.defenseVulnerability] as number;

    const contribution = computeDimensionContribution(offVal, defVuln);
    rawScore += contribution * dim.weight;
  }

  // Apply structural adaptability dampener
  const dcAdaptability = defensiveVulnerability.structuralAdaptability;
  let adjustedScore = applyStructuralAdaptability(rawScore, dcAdaptability);

  // Clamp to [-1, 1]
  if (adjustedScore > 1) adjustedScore = 1;
  if (adjustedScore < -1) adjustedScore = -1;

  // Build reasons
  const primaryStressors = buildStressorsReasons(dimensions, offensiveScheme, defensiveVulnerability, adjustedScore);
  const primaryComfortZones = buildComfortReasons(dimensions, offensiveScheme, defensiveVulnerability, adjustedScore);

  return {
    edgeScore: adjustedScore,
    primaryStressors,
    primaryComfortZones,
  };
}
