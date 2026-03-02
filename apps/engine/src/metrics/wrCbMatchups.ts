import type { TeamInput, ReceiverProfile, CornerProfile } from "../types/game";
import type { WrCbMatchups } from "../types/sheet";

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function computePairMismatch(
  wr: ReceiverProfile,
  cb: CornerProfile
): number {
  // Clamp all inputs to [0, 1] defensively
  const wrSize = clamp(wr.size, 0, 1);
  const wrSpeed = clamp(wr.speed, 0, 1);
  const wrSeparation = clamp(wr.separation, 0, 1);
  const wrContestedCatch = clamp(wr.contestedCatch, 0, 1);

  const cbSize = clamp(cb.size, 0, 1);
  const cbSpeed = clamp(cb.speed, 0, 1);
  const cbCoverageGrade = clamp(cb.coverageGrade, 0, 1);
  const cbZone = clamp(cb.zone, 0, 1);
  const cbBallSkills = clamp(cb.ballSkills, 0, 1);

  // Physical advantage
  const sizeDiff = wrSize - cbSize;   // -1 to 1
  const speedDiff = wrSpeed - cbSpeed; // -1 to 1
  const physicalAdv = 0.35 * ((sizeDiff + speedDiff) / 2);

  // Separation vs coverage
  const coverageComposite = 0.5 * cbCoverageGrade + 0.5 * cbZone;
  const separationAdv = wrSeparation - coverageComposite; // -1 to 1
  const separationTerm = 0.40 * separationAdv;

  // Contested catch vs ball skills
  const contestedAdv = wrContestedCatch - cbBallSkills; // -1 to 1
  const contestedTerm = 0.25 * contestedAdv;

  // Total pair score
  const raw = physicalAdv + separationTerm + contestedTerm;
  // Rough range [-1, 1], but clamp to be safe
  return clamp(raw, -1, 1);
}

export function computeWrMismatchForSide(
  offense: TeamInput,
  defense: TeamInput
): number {
  const { receivers } = offense;
  const { corners } = defense;

  type Pair = { score: number; weight: number };

  const pairs: Pair[] = [];

  if (receivers.wr1 && corners.cb1) {
    const score = computePairMismatch(receivers.wr1, corners.cb1);
    pairs.push({ score, weight: receivers.wr1.alphaLevel });
  }

  if (receivers.wr2 && corners.cb2) {
    const score = computePairMismatch(receivers.wr2, corners.cb2);
    pairs.push({ score, weight: receivers.wr2.alphaLevel });
  }

  if (receivers.slot && corners.slot) {
    const score = computePairMismatch(receivers.slot, corners.slot);
    // Slot alpha is still alphaLevel; if missing, treat as 0
    pairs.push({ score, weight: receivers.slot.alphaLevel });
  }

  // Normalize weights
  const totalWeight = pairs.reduce((sum, p) => sum + p.weight, 0);

  if (totalWeight === 0 || pairs.length === 0) {
    return 0; // neutral if we have no defined matchups
  }

  const weightedSum = pairs.reduce(
    (sum, p) => sum + p.score * (p.weight / totalWeight),
    0
  );

  return clamp(weightedSum, -1, 1);
}

export function computeWrCbMatchups(
  homeTeam: TeamInput,
  awayTeam: TeamInput,
  favoriteIsHome: boolean
): WrCbMatchups {
  const homeWrMismatchScore = computeWrMismatchForSide(
    homeTeam,
    awayTeam
  );

  const awayWrMismatchScore = computeWrMismatchForSide(
    awayTeam,
    homeTeam
  );

  const favoriteScore = favoriteIsHome
    ? homeWrMismatchScore
    : awayWrMismatchScore;

  const dogScore = favoriteIsHome
    ? awayWrMismatchScore
    : homeWrMismatchScore;

  const rawEdge = dogScore - favoriteScore; // theoretical [-2, 2]
  const wrMismatchEdgeForDog = clamp(rawEdge, -1, 1);

  return {
    homeWrMismatchScore,
    awayWrMismatchScore,
    wrMismatchEdgeForDog,
  };
}
