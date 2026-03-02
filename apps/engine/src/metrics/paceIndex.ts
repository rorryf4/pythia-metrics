import type { GameInput } from "../types/game";

export function computePaceEdge(game: GameInput): number {
  const homePace = game.homeTeam.offense.pace;
  const awayPace = game.awayTeam.offense.pace;

  const homePlays = homePace.playsPerGame;
  const awayPlays = awayPace.playsPerGame;

  if (homePlays + awayPlays === 0) return 0;

  const diff = homePlays - awayPlays;
  const normalized = diff / (homePlays + awayPlays); // roughly -1 to +1

  return Math.max(-1, Math.min(1, normalized));
}
