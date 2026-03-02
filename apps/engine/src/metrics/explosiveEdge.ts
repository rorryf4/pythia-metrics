import type { GameInput } from "../types/game";
import type { PythiaGameSheet, MatchupScore } from "../types/sheet";

export interface ExplosiveScores {
  home: number;
  away: number;
  edgeForDog: number;
}

function clamp(value: number, min = -1, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

// Helper to normalize a matchup advantage from [-1,1] → [0,1]
function norm(a: number): number {
  return Math.max(0, Math.min(1, (a + 1) / 2));
}

function computeTeamExplosiveScore(
  teamId: string,
  game: GameInput,
  trenchesPassAdvantage: number,
  teMatchup: MatchupScore | null
): number {
  // Find the team's offense
  const offense =
    game.homeTeam.teamId === teamId
      ? game.homeTeam.offense
      : game.awayTeam.offense;

  let score = 0;

  // WR contribution (using raw explosive values)
  score += 0.4 * offense.wr1.explosive;
  score += 0.3 * offense.wr2.explosive;

  if (offense.slot) {
    score += 0.2 * offense.slot.explosive;
  }

  // QB contribution
  score += 0.2 * offense.qb.deepAccuracy;
  score += 0.1 * offense.qb.aggression;

  // TE contribution
  if (offense.te1 && teMatchup) {
    score += 0.15 * (offense.te1.explosive + norm(teMatchup.advantage));
  }

  // Pass protection adjustment
  if (trenchesPassAdvantage < 0) {
    score += 0.1 * trenchesPassAdvantage; // negative reduces the score
  }

  // Normalize the score: divide by 2.5 and clamp to [0,1]
  return Math.max(0, Math.min(1, score / 2.5));
}

export function computeExplosiveScores(
  game: GameInput,
  trenches: PythiaGameSheet["trenches"],
  favoriteTeamId: string,
  te: PythiaGameSheet["te"]
): ExplosiveScores {
  // Compute scores for both teams
  const home = computeTeamExplosiveScore(
    game.homeTeam.teamId,
    game,
    trenches.home.olPass.advantage,
    te.home
  );

  const away = computeTeamExplosiveScore(
    game.awayTeam.teamId,
    game,
    trenches.away.olPass.advantage,
    te.away
  );

  // Determine underdog
  const dogId =
    favoriteTeamId === game.homeTeam.teamId
      ? game.awayTeam.teamId
      : game.homeTeam.teamId;

  const dogScore = dogId === game.homeTeam.teamId ? home : away;
  const favScore = dogId === game.homeTeam.teamId ? away : home;

  const edgeForDog = clamp(dogScore - favScore);

  return {
    home,
    away,
    edgeForDog,
  };
}
