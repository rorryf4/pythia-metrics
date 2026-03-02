import type { TeamInput } from "../types/game";
import type { PassRushMatchups } from "../types/sheet";

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Compute pass protection comfort for one side (offense vs opposing defense).
 * Returns a score in [-1, 1] where:
 *  - Positive = high comfort (offense handles the rush well)
 *  - Negative = low comfort (offense struggles vs this rush)
 *  - ~0 = neutral
 */
export function computePassProComfortForSide(
  offense: TeamInput,
  defense: TeamInput
): number {
  const pro = offense.passProtection;
  const rush = defense.passRush;

  // Clamp all inputs to [0, 1] defensively
  const edgeThreat = clamp(rush.edgeRushThreat, 0, 1);
  const tackleBlock = clamp(pro.tacklePassBlock, 0, 1);

  const interiorThreat = clamp(rush.interiorRushThreat, 0, 1);
  const interiorBlock = clamp(pro.interiorPassBlock, 0, 1);

  const blitzRate = clamp(rush.blitzRate, 0, 1);
  const blitzEff = clamp(rush.blitzEffectiveness, 0, 1);

  const quickGame = clamp(pro.quickGameUsage, 0, 1);
  const maxProtect = clamp(pro.maxProtectUsage, 0, 1);
  const rbTe = clamp(pro.rbTePassPro, 0, 1);
  const qbHandle = clamp(pro.qbPressureHandling, 0, 1);

  const discipline = clamp(rush.rushDiscipline, 0, 1);

  // Edge matchup: tackles vs edge rush
  const edgeMatchup = tackleBlock - edgeThreat; // -1 to 1
  const edgeTerm = 0.35 * edgeMatchup;

  // Interior matchup: guards/center vs interior rush
  const interiorMatchup = interiorBlock - interiorThreat; // -1 to 1
  const interiorTerm = 0.30 * interiorMatchup;

  // Blitz handling
  const blitzThreat = 0.6 * blitzRate + 0.4 * blitzEff; // 0 to 1
  const blitzCounter = 0.3 * quickGame + 0.2 * maxProtect + 0.2 * rbTe + 0.3 * qbHandle; // 0 to 1
  const blitzMatchup = blitzCounter - blitzThreat; // -1 to 1
  const blitzTerm = 0.25 * blitzMatchup;

  // Rush discipline vs QB pressure handling
  const chaos = 1 - discipline; // 0 to 1
  const chaosEffect = 0.1 * (qbHandle * chaos - (1 - qbHandle) * chaos); // approx [-0.1, 0.1]
  const disciplineTerm = chaosEffect;

  // Combine all terms
  let comfort = edgeTerm + interiorTerm + blitzTerm + disciplineTerm;
  comfort = clamp(comfort, -1, 1);

  return comfort;
}

/**
 * Compute pass rush matchups for both teams.
 */
export function computePassRushMatchups(
  homeTeam: TeamInput,
  awayTeam: TeamInput,
  favoriteIsHome: boolean
): PassRushMatchups {
  const homePassProComfort = computePassProComfortForSide(
    homeTeam,
    awayTeam
  );

  const awayPassProComfort = computePassProComfortForSide(
    awayTeam,
    homeTeam
  );

  const favoriteComfort = favoriteIsHome
    ? homePassProComfort
    : awayPassProComfort;

  const dogComfort = favoriteIsHome
    ? awayPassProComfort
    : homePassProComfort;

  const rawEdge = dogComfort - favoriteComfort; // [-2, 2] theoretical
  const passRushEdgeForDog = clamp(rawEdge, -1, 1);

  return {
    homePassProComfort,
    awayPassProComfort,
    passRushEdgeForDog,
  };
}
