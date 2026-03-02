import type { GameContextInput, TeamInput, TeamScriptProfile } from "../types/game";
import type { MomentumMatchups } from "../types/sheet";

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function computeMomentumForSide(
  team: TeamInput,
  script: TeamScriptProfile,
  context: GameContextInput,
  isFavorite: boolean
): number {
  const m = team.momentum;

  // 4.1 Base momentum
  let score = clamp(m.momentumForm, -1, 1);

  // 4.2 Pressure index from spread
  const absSpread = Math.abs(context.spread);
  // Map 0 → 1 (max pressure), 14+ → 0 (minimal pressure)
  const pressureIndex = 1 - clamp(absSpread / 14, 0, 1); // 0 to 1

  // 4.3 Pressure handling vs collapse risk
  const pressureSkill = clamp(m.pressureHandling, 0, 1);
  const collapse = clamp(m.collapseRisk, 0, 1);

  // netPressure range: roughly -0.7 to 1
  const netPressure = pressureSkill - 0.7 * collapse;
  // Normalize-ish into [-1, 1]
  const netPressureNormalized = clamp(netPressure, -1, 1);

  // Contribution scaled by how much pressure the game has
  const pressureContribution = 0.4 * pressureIndex * netPressureNormalized;
  score += pressureContribution;

  // 4.4 Script fit (lead vs chase)
  const protect = clamp(script.protectLeadTendency, 0, 1);
  const comeback = clamp(script.comebackTendency, 0, 1);

  let scriptFit: number;
  if (isFavorite) {
    // better if protect > comeback
    scriptFit = protect - comeback; // -1 to 1
  } else {
    // better if comeback > protect
    scriptFit = comeback - protect; // -1 to 1
  }

  const scriptContribution = 0.3 * scriptFit; // [-0.3, 0.3]
  score += scriptContribution;

  // 4.5 Slow start risk (hits favorites harder)
  const slowStart = clamp(m.slowStartRisk, 0, 1);

  if (isFavorite) {
    // scaled by pressureIndex so it's harsher in tight games
    const slowStartPenalty = 0.3 * slowStart * (0.5 + 0.5 * pressureIndex);
    score -= slowStartPenalty; // up to -0.3
  }

  // 4.6 Clamp final result
  return clamp(score, -1, 1);
}

export function computeMomentumMatchups(
  homeTeam: TeamInput,
  awayTeam: TeamInput,
  homeScript: TeamScriptProfile,
  awayScript: TeamScriptProfile,
  context: GameContextInput,
  favoriteIsHome: boolean
): MomentumMatchups {
  const homeIsFavorite = favoriteIsHome;
  const awayIsFavorite = !favoriteIsHome;

  const homeMomentumScore = computeMomentumForSide(
    homeTeam,
    homeScript,
    context,
    homeIsFavorite
  );

  const awayMomentumScore = computeMomentumForSide(
    awayTeam,
    awayScript,
    context,
    awayIsFavorite
  );

  return { homeMomentumScore, awayMomentumScore };
}

export function computeMomentumEdgeForDog(
  momentumMatchups: MomentumMatchups,
  favoriteIsHome: boolean
): number {
  const favoriteScore = favoriteIsHome
    ? momentumMatchups.homeMomentumScore
    : momentumMatchups.awayMomentumScore;

  const dogScore = favoriteIsHome
    ? momentumMatchups.awayMomentumScore
    : momentumMatchups.homeMomentumScore;

  const raw = dogScore - favoriteScore; // theoretical range [-2, 2]
  return clamp(raw, -1, 1);
}
