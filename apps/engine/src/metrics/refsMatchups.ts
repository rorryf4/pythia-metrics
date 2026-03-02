import type { TeamPenaltyProfile, RefCrewProfile, GameInput } from "../types/game";
import type { RefMatchups } from "../types/sheet";

/**
 * Compute ref impact for one side
 * Returns score in [-1, 1] where positive = refs favor this team
 */
export function computeRefImpactForSide(
  teamPenalties: TeamPenaltyProfile,
  refCrew: RefCrewProfile,
  isHome: boolean
): number {
  // 1) Compute penalty pain
  const disciplineImpact =
    (refCrew.overallFlagRate - 0.5) * (1 - teamPenalties.discipline);

  const dbImpact =
    teamPenalties.dbPhysicality *
    (refCrew.dpiBias * 0.6 + refCrew.defHoldBias * 0.4);

  const olImpact =
    teamPenalties.olHoldingTendency * refCrew.offHoldBias;

  const passRushImpact =
    teamPenalties.passRushViolence * refCrew.roughnessStrictness;

  const penaltyPain =
    0.35 * disciplineImpact +
    0.25 * dbImpact +
    0.20 * olImpact +
    0.20 * passRushImpact;

  // 2) Home bias
  const homeBiasImpact = isHome ? refCrew.homeBias : -refCrew.homeBias;

  // 3) Raw score = home bias minus pain
  const rawScore = homeBiasImpact - penaltyPain;

  // 4) Scale and clamp into [-1, 1]
  const SCALE = 1.3;
  const scaled = rawScore * SCALE;

  return Math.max(-1, Math.min(1, scaled));
}

/**
 * Compute ref matchups for both teams
 */
export function computeRefMatchups(game: GameInput): RefMatchups {
  const { homeTeam, awayTeam, refs } = game;

  const homeRefsScore = computeRefImpactForSide(
    homeTeam.penalties,
    refs.crew,
    true
  );

  const awayRefsScore = computeRefImpactForSide(
    awayTeam.penalties,
    refs.crew,
    false
  );

  return {
    homeRefsScore,
    awayRefsScore,
  };
}
