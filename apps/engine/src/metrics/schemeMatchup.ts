import type { OffenseInput, DefenseInput, GameInput } from "../types/game";
import type { SchemeMatchupScore, SchemeMatchups } from "../types/sheet";
import type { OffenseScheme, CoverageScheme, FrontStyle } from "../types/schemes";

function clamp(value: number, min = -1, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Evaluate pass scheme fit: offense scheme vs coverage shell
 * Returns [-0.3, 0.3] where positive = offense has scheme edge in passing game
 */
function getPassSchemeScore(
  offenseScheme: OffenseScheme,
  coverageScheme: CoverageScheme
): number {
  // spread-air offense
  if (offenseScheme === "spread-air") {
    if (coverageScheme === "man-heavy") return 0.2;        // Lots of space vs man
    if (coverageScheme === "cover-3") return 0.15;         // Exploit single-high voids
    if (coverageScheme === "zone-heavy") return 0.1;       // Some space vs zone
    if (coverageScheme === "match-quarters") return -0.05; // Quarters handles spread well
    if (coverageScheme === "quarters") return -0.05;       // Quarters handles spread well
    if (coverageScheme === "2-high-shell") return 0.0;     // Neutral
  }

  // spread-rpo offense
  if (offenseScheme === "spread-rpo") {
    if (coverageScheme === "cover-3") return 0.2;          // Single-high vulnerable to RPO reads
    if (coverageScheme === "man-heavy") return 0.1;        // Man can get caught in run fits
    if (coverageScheme === "zone-heavy") return 0.05;      // Zone defenders in run fits
    if (coverageScheme === "match-quarters") return -0.1;  // Quarters defender discipline vs RPO
    if (coverageScheme === "quarters") return -0.1;        // Quarters defender discipline vs RPO
    if (coverageScheme === "2-high-shell") return -0.05;   // Two-high generally limits RPO
  }

  // power-run offense
  if (offenseScheme === "power-run") {
    if (coverageScheme === "man-heavy") return 0.05;       // Light boxes in man coverage
    if (coverageScheme === "cover-3") return 0.0;          // Neutral for pass
    if (coverageScheme === "zone-heavy") return 0.0;       // Neutral for pass
    if (coverageScheme === "match-quarters") return -0.05; // Heavy coverage, less pass threat
    if (coverageScheme === "quarters") return -0.05;       // Heavy coverage, less pass threat
    if (coverageScheme === "2-high-shell") return 0.0;     // Neutral
  }

  // vertical-shot offense
  if (offenseScheme === "vertical-shot") {
    if (coverageScheme === "man-heavy") return 0.15;       // Man coverage vulnerable to vertical shots
    if (coverageScheme === "cover-3") return 0.1;          // Single-high allows some vertical
    if (coverageScheme === "2-high-shell") return -0.2;    // Two-high kills vertical passing
    if (coverageScheme === "match-quarters") return -0.15; // Quarters limits deep shots
    if (coverageScheme === "quarters") return -0.15;       // Quarters limits deep shots
    if (coverageScheme === "zone-heavy") return -0.1;      // Zone drops limit vertical
  }

  // heavy-play-action offense
  if (offenseScheme === "heavy-play-action") {
    if (coverageScheme === "man-heavy") return 0.1;        // Man LBs bite on PA
    if (coverageScheme === "cover-3") return 0.15;         // Single-high LBs vulnerable to PA
    if (coverageScheme === "zone-heavy") return 0.05;      // Some PA advantage
    if (coverageScheme === "match-quarters") return 0.0;   // Neutral
    if (coverageScheme === "quarters") return 0.0;         // Neutral
    if (coverageScheme === "2-high-shell") return 0.0;     // Neutral
  }

  return 0.0; // Default neutral
}

/**
 * Evaluate run scheme fit: offense scheme vs front style
 * Returns [-0.3, 0.3] where positive = offense has scheme edge in running game
 */
function getRunSchemeScore(
  offenseScheme: OffenseScheme,
  frontStyle: FrontStyle
): number {
  // spread-air offense
  if (offenseScheme === "spread-air") {
    if (frontStyle === "four-man-rush") return 0.1;              // Light boxes for run
    if (frontStyle === "blitz-heavy") return 0.0;                // Mixed
    if (frontStyle === "gap-control-run-first") return -0.05;    // Stout vs run
    if (frontStyle === "stunt-heavy") return 0.05;               // Stunts create gaps
  }

  // spread-rpo offense
  if (offenseScheme === "spread-rpo") {
    if (frontStyle === "four-man-rush") return 0.15;             // Light boxes, RPO exploits
    if (frontStyle === "blitz-heavy") return 0.2;                // Blitzing LBs create RPO voids
    if (frontStyle === "gap-control-run-first") return -0.1;     // Disciplined fits hurt RPO
    if (frontStyle === "stunt-heavy") return 0.1;                // Stunts create running lanes
  }

  // power-run offense
  if (offenseScheme === "power-run") {
    if (frontStyle === "four-man-rush") return 0.1;              // Light boxes favor power
    if (frontStyle === "blitz-heavy") return 0.15;               // Blitzes create running lanes
    if (frontStyle === "gap-control-run-first") return -0.15;    // Gap control designed to stop power
    if (frontStyle === "stunt-heavy") return 0.2;                // Stunts leave interior soft
  }

  // vertical-shot offense
  if (offenseScheme === "vertical-shot") {
    if (frontStyle === "four-man-rush") return 0.0;              // Neutral for run game
    if (frontStyle === "blitz-heavy") return -0.1;               // Blitzes limit run game
    if (frontStyle === "gap-control-run-first") return -0.05;    // Slight disadvantage
    if (frontStyle === "stunt-heavy") return 0.0;                // Neutral
  }

  // heavy-play-action offense
  if (offenseScheme === "heavy-play-action") {
    if (frontStyle === "four-man-rush") return 0.1;              // Good for run
    if (frontStyle === "blitz-heavy") return 0.2;                // Blitzing LBs vulnerable to PA and run
    if (frontStyle === "gap-control-run-first") return -0.1;     // Disciplined gaps hurt run game
    if (frontStyle === "stunt-heavy") return 0.15;               // Stunts create running lanes
  }

  return 0.0; // Default neutral
}

/**
 * Compute overall scheme advantage for one side (offense vs opposing defense)
 * Weights: pass scheme 60%, run scheme 40%
 */
function computeSchemeForSide(
  offense: OffenseInput,
  defense: DefenseInput
): SchemeMatchupScore {
  const passScore = getPassSchemeScore(offense.scheme, defense.coverageScheme);
  const runScore = getRunSchemeScore(offense.scheme, defense.frontStyle);

  // Weight pass game more heavily (60/40 split)
  const advantage = 0.6 * passScore + 0.4 * runScore;

  const reasoning = `Pass scheme (${offense.scheme} vs ${defense.coverageScheme}): ${passScore.toFixed(2)}; Run scheme (${offense.scheme} vs ${defense.frontStyle}): ${runScore.toFixed(2)}`;

  return {
    advantage: clamp(advantage, -0.3, 0.3),
    reasoning,
  };
}

export function computeSchemeMatchups(game: GameInput): SchemeMatchups {
  const home = computeSchemeForSide(game.homeTeam.offense, game.awayTeam.defense);
  const away = computeSchemeForSide(game.awayTeam.offense, game.homeTeam.defense);

  return { home, away };
}
