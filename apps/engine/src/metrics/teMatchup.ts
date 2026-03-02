import type { GameInput, OffenseInput, DefenseInput } from "../types/game";
import type { MatchupScore } from "../types/sheet";

export interface TeMatchups {
  home: MatchupScore | null;
  away: MatchupScore | null;
}

function clamp(value: number, min = -1, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

function computeSingleTeMatchup(
  offense: OffenseInput,
  defense: DefenseInput
): MatchupScore | null {
  // If no TE, return null
  if (!offense.te1) {
    return null;
  }

  const te = offense.te1;
  const grade = defense.teCoverageGrade;

  // Base advantage: TE win rate vs defense TE coverage grade
  let advantage = te.winRate - grade;

  // Style bonus based on coverage scheme and TE archetype
  if (te.archetype === "alpha-big") {
    // Big TEs do well against zone schemes
    if (
      defense.coverageScheme === "zone-heavy" ||
      defense.coverageScheme === "cover-3" ||
      defense.coverageScheme === "quarters" ||
      defense.coverageScheme === "match-quarters"
    ) {
      advantage += 0.05;
    }
  }

  if (te.archetype === "shifty-yac") {
    // Shifty TEs do well against man coverage
    if (defense.coverageScheme === "man-heavy") {
      advantage += 0.05;
    }
  }

  // Scheme bonus: play-action heavy and power run schemes use TEs effectively
  if (offense.scheme === "heavy-play-action" || offense.scheme === "power-run") {
    advantage += 0.05;
  }

  // Clamp to [-1, 1]
  advantage = clamp(advantage);

  return {
    advantage,
    reasoning: "TE vs defense TE coverage grade and scheme-based style bonuses.",
  };
}

export function computeTeMatchups(game: GameInput): TeMatchups {
  // Home TE vs Away defense
  const home = computeSingleTeMatchup(game.homeTeam.offense, game.awayTeam.defense);

  // Away TE vs Home defense
  const away = computeSingleTeMatchup(game.awayTeam.offense, game.homeTeam.defense);

  return { home, away };
}
