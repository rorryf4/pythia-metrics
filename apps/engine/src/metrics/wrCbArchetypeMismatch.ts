import type { WRArchetype, CBArchetype } from "../types/players";

/**
 * WR/CB Archetype Mismatch Module
 *
 * This module quantifies matchup advantages/disadvantages created by WR archetypes vs CB archetypes.
 * Positive values favor the WR, negative values favor the CB.
 */

// Archetype matchup matrix: [WR][CB] = coefficient (-1.0 to +1.0)
const ARCHETYPE_MATCHUP_MATRIX: Record<WRArchetype, Record<CBArchetype, number>> = {
  "speedster": {
    "press-man": 0.20,
    "off-man": 0.35,
    "match-zone": 0.10,
    "bail-deep": -0.25,
    "slot-shadow": 0.20,
    "physical-zone": 0.05,
  },
  "technician": {
    "press-man": 0.25,
    "off-man": 0.10,
    "match-zone": 0.30,
    "bail-deep": 0.10,
    "slot-shadow": -0.10,
    "physical-zone": 0.20,
  },
  "bully": {
    "press-man": 0.05,
    "off-man": 0.20,
    "match-zone": 0.15,
    "bail-deep": 0.30,
    "slot-shadow": -0.30,
    "physical-zone": 0.10,
  },
  "slot-burner": {
    "press-man": -0.20,
    "off-man": 0.15,
    "match-zone": 0.05,
    "bail-deep": -0.10,
    "slot-shadow": 0.35,
    "physical-zone": -0.10,
  },
  "contested": {
    "press-man": 0.10,
    "off-man": 0.10,
    "match-zone": -0.15,
    "bail-deep": 0.25,
    "slot-shadow": -0.25,
    "physical-zone": 0.40,
  },
  "big-slot": {
    "press-man": -0.10,
    "off-man": 0.15,
    "match-zone": 0.10,
    "bail-deep": 0.05,
    "slot-shadow": 0.20,
    "physical-zone": 0.30,
  },
  "deep-specialist": {
    "press-man": -0.10,
    "off-man": 0.30,
    "match-zone": -0.10,
    "bail-deep": -0.40,
    "slot-shadow": 0.10,
    "physical-zone": 0.00,
  },
};

/**
 * Get matchup coefficient for a specific WR vs CB matchup
 */
function getMatchupCoefficient(wr: WRArchetype, cb: CBArchetype): number {
  return ARCHETYPE_MATCHUP_MATRIX[wr][cb];
}

/**
 * Compute average matchup score for a WR room vs a CB room
 */
function computeRoomMatchupScore(wrRoom: WRArchetype[], cbRoom: CBArchetype[]): number {
  if (wrRoom.length === 0 || cbRoom.length === 0) {
    return 0;
  }

  let totalScore = 0;
  let count = 0;

  for (const wr of wrRoom) {
    for (const cb of cbRoom) {
      totalScore += getMatchupCoefficient(wr, cb);
      count++;
    }
  }

  return totalScore / count;
}

/**
 * Clamp value to range
 */
function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

/**
 * Build reason strings for why a team has WR/CB advantage
 */
function buildReasons(
  wrRoom: WRArchetype[],
  cbRoom: CBArchetype[],
  score: number
): string[] {
  if (Math.abs(score) < 0.15) {
    return [];
  }

  const reasons: string[] = [];

  // Analyze dominant patterns
  const wrCounts: Partial<Record<WRArchetype, number>> = {};
  const cbCounts: Partial<Record<CBArchetype, number>> = {};

  for (const wr of wrRoom) {
    wrCounts[wr] = (wrCounts[wr] || 0) + 1;
  }

  for (const cb of cbRoom) {
    cbCounts[cb] = (cbCounts[cb] || 0) + 1;
  }

  // Find strongest individual matchups
  const strongMatchups: Array<{ wr: WRArchetype; cb: CBArchetype; coef: number }> = [];

  for (const wr of wrRoom) {
    for (const cb of cbRoom) {
      const coef = getMatchupCoefficient(wr, cb);
      if ((score > 0 && coef > 0.15) || (score < 0 && coef < -0.15)) {
        strongMatchups.push({ wr, cb, coef });
      }
    }
  }

  // Sort by absolute coefficient value
  strongMatchups.sort((a, b) => Math.abs(b.coef) - Math.abs(a.coef));

  // Generate reason strings from top matchups
  const seen = new Set<string>();

  for (const matchup of strongMatchups.slice(0, 3)) {
    const key = `${matchup.wr}-${matchup.cb}`;
    if (seen.has(key)) continue;
    seen.add(key);

    if (matchup.coef > 0.25) {
      reasons.push(`${matchup.wr} WRs have strong advantage vs ${matchup.cb} coverage`);
    } else if (matchup.coef > 0.15) {
      reasons.push(`${matchup.wr} WRs exploit ${matchup.cb} corners`);
    } else if (matchup.coef < -0.15) {
      reasons.push(`${matchup.cb} corners neutralize ${matchup.wr} threats`);
    }
  }

  return reasons.slice(0, 3);
}

export interface WrCbMismatchInput {
  favoriteWrRoom: WRArchetype[];
  favoriteCbRoom: CBArchetype[];
  dogWrRoom: WRArchetype[];
  dogCbRoom: CBArchetype[];
}

export interface WrCbMismatchOutput {
  favoriteScore: number;          // -1 to 1
  dogScore: number;               // -1 to 1
  advantageForFavorite: number;   // difference
  advantageForDog: number;        // negative difference
  reasonsFavorite: string[];
  reasonsDog: string[];
}

/**
 * Main computation: compute WR/CB archetype mismatch for both teams
 */
export function computeWrCbArchetypeMismatch(
  input: WrCbMismatchInput
): WrCbMismatchOutput {
  const { favoriteWrRoom, favoriteCbRoom, dogWrRoom, dogCbRoom } = input;

  // Compute raw scores
  const favoriteRawScore = computeRoomMatchupScore(favoriteWrRoom, dogCbRoom);
  const dogRawScore = computeRoomMatchupScore(dogWrRoom, favoriteCbRoom);

  // Clamp to [-1, 1]
  const favoriteScore = clamp(favoriteRawScore, -1, 1);
  const dogScore = clamp(dogRawScore, -1, 1);

  // Compute advantages
  const advantageForFavorite = favoriteScore - dogScore;
  const advantageForDog = -advantageForFavorite;

  // Generate reasons
  const reasonsFavorite = buildReasons(favoriteWrRoom, dogCbRoom, favoriteScore);
  const reasonsDog = buildReasons(dogWrRoom, favoriteCbRoom, dogScore);

  return {
    favoriteScore,
    dogScore,
    advantageForFavorite,
    advantageForDog,
    reasonsFavorite,
    reasonsDog,
  };
}
