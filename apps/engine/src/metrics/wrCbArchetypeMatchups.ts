import type {
  WrCbArchetypeInputForSide,
  WrCbArchetypeEdge,
  DetailedReceiverProfile,
  DetailedCornerProfile,
  CoverageTendencies,
  ReceiverArchetype,
  CornerArchetype,
} from "../types/game";

function normalizeToUnitRange(value: number, min: number, max: number): number {
  const clamped = Math.max(min, Math.min(max, value));
  const normalized = (clamped - min) / (max - min); // 0–1
  return normalized * 2 - 1; // -1 to 1
}

/**
 * Base archetype synergy/mismatch matrix.
 * Returns a base score in [-1, 1] where positive favors WR, negative favors CB.
 */
function archetypeBaseScore(
  wr: DetailedReceiverProfile,
  cb: DetailedCornerProfile
): number {
  const wa = wr.archetype;
  const ca = cb.archetype;

  // Base matchup scores based on archetype interactions
  if (wa === "bigBodyX" && ca === "pressBoundary") return 0.1;   // physical vs physical = slight lean to CB
  if (wa === "bigBodyX" && ca === "offZone") return 0.4;         // big body kills soft zones on in-breakers
  if (wa === "speedZ" && ca === "offZone") return 0.3;           // free releases vs cushion
  if (wa === "speedZ" && ca === "matchMan") return -0.2;         // if CB can run, this is harder
  if (wa === "slotQuick" && ca === "slotNickel") return -0.1;    // nickel is built for this
  if (wa === "slotQuick" && ca === "offZone") return 0.3;        // space underneath zones
  if (wa === "possession" && ca === "pressBoundary") return 0.0; // wash
  if (wa === "fieldStretcher" && ca === "safetyHybrid") return -0.3; // safety help over top
  if (wa === "gadget" && ca === "offZone") return 0.2;
  if (wa === "gadget" && ca === "slotNickel") return 0.0;

  return 0.0; // neutral default
}

/**
 * Trait mismatch scoring based on physical and skill differentials.
 * Returns a score in roughly [-1, 1] where positive favors WR.
 */
function traitMismatchScore(
  wr: DetailedReceiverProfile,
  cb: DetailedCornerProfile,
  coverage: CoverageTendencies
): number {
  const w = wr.traits;
  const c = cb.traits;

  // Basic trait diffs
  const sizeDiff = w.size - c.size; // positive = WR bigger
  const speedDiff = w.speed - c.speed;
  const quickDiff = w.shortAreaQuickness - c.shortAreaQuickness;
  const routeVsZone = w.routeCraft - c.zoneInstincts;
  const contestedVsPhysical = w.contestedCatch - c.physicality;
  const yakVsTackle = w.yak - c.physicality;

  const { manRate, zoneRate, pressRate } = coverage;

  // Heuristic weighting: emphasize different traits in different coverages
  let score = 0;

  // Man coverage: speed & quicks matter
  score += manRate * (0.4 * speedDiff + 0.4 * quickDiff + 0.2 * contestedVsPhysical);

  // Zone coverage: route craft and finding space
  score += zoneRate * (0.5 * routeVsZone + 0.3 * yakVsTackle + 0.2 * sizeDiff);

  // Press: size + physicality interaction
  score += pressRate * (0.4 * sizeDiff + 0.3 * quickDiff + 0.3 * contestedVsPhysical);

  // Clamp to reasonable band
  if (score > 1.0) score = 1.0;
  if (score < -1.0) score = -1.0;

  return score;
}

/**
 * Combine archetype base and trait mismatch into a single matchup score.
 */
function rawWrVsCbMatchupScore(
  wr: DetailedReceiverProfile,
  cb: DetailedCornerProfile,
  coverage: CoverageTendencies
): number {
  const base = archetypeBaseScore(wr, cb);         // [-1, 1]
  const traits = traitMismatchScore(wr, cb, coverage); // [-1, 1]

  // blend: traits carry more weight, archetype is bias
  let combined = 0.6 * traits + 0.4 * base;

  // soft clamp bigger band, we'll normalize later
  if (combined > 1.5) combined = 1.5;
  if (combined < -1.5) combined = -1.5;

  return combined;
}

/**
 * Get likely corner matchups for a given WR based on alignment.
 */
function getLikelyCornersForWr(
  wr: DetailedReceiverProfile,
  corners: DetailedCornerProfile[]
): { cb: DetailedCornerProfile; weight: number }[] {
  const alignment = wr.primaryAlignment;

  let candidates = corners;

  if (alignment === "boundary") {
    candidates = corners.filter(c =>
      c.primaryAlignment === "boundary" || c.primaryAlignment === "travel"
    );
  } else if (alignment === "slot") {
    candidates = corners.filter(c =>
      c.primaryAlignment === "slot" || c.primaryAlignment === "travel"
    );
  } else if (alignment === "field") {
    candidates = corners.filter(c =>
      c.primaryAlignment === "field" || c.primaryAlignment === "travel"
    );
  }

  if (candidates.length === 0) {
    candidates = corners; // fall back to whole room
  }

  const totalSnapShare = candidates.reduce((sum, c) => sum + (c.snapShareWeight || 0), 0) || 1;

  return candidates.map(c => ({
    cb: c,
    weight: (c.snapShareWeight || 0) / totalSnapShare || 1 / candidates.length,
  }));
}

/**
 * Main per-side computation: compute WR/CB archetype edge for one side.
 */
export function computeWrCbArchetypeEdgeForSide(
  input: WrCbArchetypeInputForSide
): WrCbArchetypeEdge {
  const { receivers, corners, coverage, passProtectionReliability = 0.5 } = input;

  if (receivers.length === 0 || corners.length === 0) {
    return {
      edgeScore: 0,
      primaryExploitableMatchups: [],
      primaryLockdownRisks: [],
    };
  }

  let weightedSum = 0;
  let weightTotal = 0;

  const matchupDetails: {
    wrName: string;
    wrArchetype: ReceiverArchetype;
    cbName: string;
    cbArchetype: CornerArchetype;
    score: number;
  }[] = [];

  for (const wr of receivers) {
    const wrWeight = wr.targetShareWeight || 0;
    if (wrWeight <= 0) continue;

    const cbCandidates = getLikelyCornersForWr(wr, corners);

    for (const { cb, weight: cbWeight } of cbCandidates) {
      const pairScore = rawWrVsCbMatchupScore(wr, cb, coverage);

      const combinedWeight = wrWeight * cbWeight;

      weightedSum += pairScore * combinedWeight;
      weightTotal += combinedWeight;

      matchupDetails.push({
        wrName: wr.name,
        wrArchetype: wr.archetype,
        cbName: cb.name,
        cbArchetype: cb.archetype,
        score: pairScore,
      });
    }
  }

  if (weightTotal === 0) {
    return {
      edgeScore: 0,
      primaryExploitableMatchups: [],
      primaryLockdownRisks: [],
    };
  }

  let avgScore = weightedSum / weightTotal; // roughly in [-1.5, 1.5]

  // Contextual scaling: better pass pro means WR edges matter more
  const scaling = 0.6 + 0.4 * passProtectionReliability; // 0.6–1.0
  avgScore *= scaling;

  // Normalize to [-1, 1]
  const edgeScore = normalizeToUnitRange(avgScore, -1.5, 1.5);

  // Extract top exploitable & lockdown matchups
  matchupDetails.sort((a, b) => b.score - a.score);
  const primaryExploitableMatchups = matchupDetails
    .filter(m => m.score > 0.2)
    .slice(0, 3)
    .map(
      m =>
        `${m.wrName} (${m.wrArchetype}) vs ${m.cbName} (${m.cbArchetype}) ~ ${m.score.toFixed(2)}`
    );

  const primaryLockdownRisks = matchupDetails
    .filter(m => m.score < -0.2)
    .slice(-3) // but list lowest scores
    .map(
      m =>
        `${m.wrName} (${m.wrArchetype}) vs ${m.cbName} (${m.cbArchetype}) ~ ${m.score.toFixed(2)}`
    );

  return {
    edgeScore,
    primaryExploitableMatchups,
    primaryLockdownRisks,
  };
}
