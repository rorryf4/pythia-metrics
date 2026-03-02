import type { RedZoneOffenseProfile, RedZoneDefenseProfile } from "../types/game";

/**
 * Red Zone Edge Module
 *
 * Measures how reliably an offense finishes drives in condensed space
 * vs how reliably a defense stops them.
 */

export interface RedZoneEdgeResult {
  favoriteScore: number;         // -1 to 1
  dogScore: number;              // -1 to 1
  advantageForFavorite: number;  // favoriteScore - dogScore
  advantageForDog: number;       // dogScore - favoriteScore
  reasonsFavorite: string[];
  reasonsDog: string[];
}

/**
 * Compute offensive red zone score from profile
 */
function computeOffenseRzScore(o: RedZoneOffenseProfile): number {
  return (
    0.35 * o.runPush +
    0.30 * o.condensedWrValue +
    0.20 * o.teUtility +
    0.15 * o.discipline
  );
}

/**
 * Compute defensive red zone score from profile
 */
function computeDefenseRzScore(d: RedZoneDefenseProfile): number {
  return (
    0.35 * d.gapIntegrity +
    0.30 * d.rzPassContest +
    0.20 * d.compressionSkill +
    0.15 * d.stopRate
  );
}

/**
 * Clamp value to [-1, 1] range
 */
function clampToEdgeRange(x: number): number {
  return Math.max(-1, Math.min(1, x));
}

/**
 * Build reason strings for favorite's red zone edge
 */
function buildRedZoneReasonsFavorite(params: {
  favoriteOffScore: number;
  favoriteDefScore: number;
  dogOffScore: number;
  dogDefScore: number;
  favoriteOffense: RedZoneOffenseProfile;
  favoriteDefense: RedZoneDefenseProfile;
  dogOffense: RedZoneOffenseProfile;
  dogDefense: RedZoneDefenseProfile;
}): string[] {
  const reasons: string[] = [];

  const { favoriteOffScore, dogDefScore, favoriteOffense, dogDefense } = params;
  const gap = favoriteOffScore - dogDefScore;

  if (gap < 0.10) {
    return reasons; // No significant advantage
  }

  // Check specific component advantages
  if (favoriteOffense.runPush - dogDefense.gapIntegrity >= 0.15) {
    reasons.push("Favorite offense has superior run push in the red zone");
  }

  if (favoriteOffense.condensedWrValue >= 0.65 && dogDefense.rzPassContest <= 0.50) {
    reasons.push("Favorite WR/TE group excels in compressed space vs dog coverage");
  }

  if (favoriteOffense.teUtility >= 0.70) {
    reasons.push("Favorite TE group provides reliable red zone targets");
  }

  if (favoriteOffense.discipline >= 0.75 && dogDefense.stopRate <= 0.50) {
    reasons.push("Favorite avoids drive-killing penalties inside the 20");
  }

  return reasons.slice(0, 3);
}

/**
 * Build reason strings for dog's red zone edge
 */
function buildRedZoneReasonsDog(params: {
  favoriteOffScore: number;
  favoriteDefScore: number;
  dogOffScore: number;
  dogDefScore: number;
  favoriteOffense: RedZoneOffenseProfile;
  favoriteDefense: RedZoneDefenseProfile;
  dogOffense: RedZoneOffenseProfile;
  dogDefense: RedZoneDefenseProfile;
}): string[] {
  const reasons: string[] = [];

  const { dogOffScore, favoriteDefScore, dogOffense, favoriteDefense } = params;
  const gap = dogOffScore - favoriteDefScore;

  if (gap < 0.10) {
    return reasons; // No significant advantage
  }

  // Check specific component advantages
  if (dogOffense.runPush - favoriteDefense.gapIntegrity >= 0.15) {
    reasons.push("Dog offense has superior run push in the red zone");
  }

  if (dogOffense.condensedWrValue >= 0.65 && favoriteDefense.rzPassContest <= 0.50) {
    reasons.push("Dog WR/TE group excels in compressed space vs favorite coverage");
  }

  if (dogOffense.teUtility >= 0.70) {
    reasons.push("Dog TE group provides reliable red zone targets");
  }

  if (dogOffense.discipline >= 0.75 && favoriteDefense.stopRate <= 0.50) {
    reasons.push("Dog avoids drive-killing penalties inside the 20");
  }

  // Defensive advantages
  if (favoriteDefense.gapIntegrity >= 0.70 && dogOffense.runPush <= 0.50) {
    reasons.push("Favorite defense struggles with gap integrity near the goal line");
  }

  if (favoriteDefense.rzPassContest <= 0.40) {
    reasons.push("Favorite secondary vulnerable to red zone throws");
  }

  return reasons.slice(0, 3);
}

/**
 * Main computation: compute red zone edge for both teams
 */
export function computeRedZoneEdgeForGame(params: {
  favoriteOffense: RedZoneOffenseProfile;
  favoriteDefense: RedZoneDefenseProfile;
  dogOffense: RedZoneOffenseProfile;
  dogDefense: RedZoneDefenseProfile;
}): RedZoneEdgeResult {
  const favoriteOffScore = computeOffenseRzScore(params.favoriteOffense);
  const favoriteDefScore = computeDefenseRzScore(params.favoriteDefense);
  const dogOffScore = computeOffenseRzScore(params.dogOffense);
  const dogDefScore = computeDefenseRzScore(params.dogDefense);

  // Edge = offense score - opponent defense score
  const favoriteScore = clampToEdgeRange(favoriteOffScore - dogDefScore);
  const dogScore = clampToEdgeRange(dogOffScore - favoriteDefScore);

  const advantageForFavorite = favoriteScore - dogScore;
  const advantageForDog = dogScore - favoriteScore;

  const reasonsFavorite = buildRedZoneReasonsFavorite({
    favoriteOffScore,
    favoriteDefScore,
    dogOffScore,
    dogDefScore,
    favoriteOffense: params.favoriteOffense,
    favoriteDefense: params.favoriteDefense,
    dogOffense: params.dogOffense,
    dogDefense: params.dogDefense,
  });

  const reasonsDog = buildRedZoneReasonsDog({
    favoriteOffScore,
    favoriteDefScore,
    dogOffScore,
    dogDefScore,
    favoriteOffense: params.favoriteOffense,
    favoriteDefense: params.favoriteDefense,
    dogOffense: params.dogOffense,
    dogDefense: params.dogDefense,
  });

  return {
    favoriteScore,
    dogScore,
    advantageForFavorite,
    advantageForDog,
    reasonsFavorite,
    reasonsDog,
  };
}
