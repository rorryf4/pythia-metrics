import type { OffenseInput, DefenseInput, GameInput } from "../types/game";
import type { MatchupScore } from "../types/sheet";

function clamp(value: number, min = -1, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

function archetypeStyleBonus(receiverArchetype: string, cornerArchetype: string): number {
  // Very simple heuristic: encode a few known rock-paper-scissors style edges.
  if (receiverArchetype === "alpha-big" && cornerArchetype === "off-zone") return 0.3;
  if (receiverArchetype === "burner" && cornerArchetype === "press-physical") return 0.225;
  if (receiverArchetype === "slot-specialist" && cornerArchetype !== "slot") return 0.15;
  return 0;
}

interface WrCbMatchups {
  wr1: MatchupScore;
  wr2: MatchupScore;
  slot: MatchupScore | null;
}

function computeSingleMatchup(
  receiver: OffenseInput["wr1"],
  corner: DefenseInput["cb1"],
  dbPenaltyBias: number
): MatchupScore {
  // Base from receiver vs corner grades
  const coverage = (corner.manCoverageGrade + corner.zoneCoverageGrade) / 2;
  let advantage = receiver.winRate - coverage;

  // Style bonus
  advantage += archetypeStyleBonus(receiver.archetype, corner.archetype);

  // Penalty bonus if refs are tough on DBs
  advantage += Math.max(0, dbPenaltyBias) * corner.penaltyRate * 0.3;

  // Explosive + flag combo bonus
  if (receiver.explosive > 0.65 && corner.penaltyRate > 0.15 && dbPenaltyBias > 0) {
    advantage += 0.05;
  }

  return {
    advantage: clamp(advantage),
    reasoning: "Heuristic WR vs CB matchup based on win rate, coverage grade, archetypes, and DB penalty bias.",
  };
}

export function computeWrCbMatchupsForTeam(
  offense: OffenseInput,
  defense: DefenseInput,
  dbPenaltyBias: number
): WrCbMatchups {
  const wr1 = computeSingleMatchup(offense.wr1, defense.cb1, dbPenaltyBias);
  const wr2 = computeSingleMatchup(offense.wr2, defense.cb2, dbPenaltyBias);

  let slot: MatchupScore | null = null;
  if (offense.slot) {
    if (defense.slotCb) {
      slot = computeSingleMatchup(offense.slot, defense.slotCb, dbPenaltyBias);
    } else {
      // Fallback to cb2 if no dedicated slot corner
      slot = computeSingleMatchup(offense.slot, defense.cb2, dbPenaltyBias);
    }
  }

  return { wr1, wr2, slot };
}

export function computeWrCbMatchups(game: GameInput) {
  const home = computeWrCbMatchupsForTeam(game.homeTeam.offense, game.awayTeam.defense, game.refs.crew.dpiBias);
  const away = computeWrCbMatchupsForTeam(game.awayTeam.offense, game.homeTeam.defense, game.refs.crew.dpiBias);
  return { home, away };
}
