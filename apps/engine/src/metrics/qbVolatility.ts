import type { OffenseInput } from "../types/game";

function clamp(value: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

function getBaseVolatilityByArchetype(archetype: string): number {
  switch (archetype) {
    case "gunslinger":
      return 0.7;
    case "volatile-playmaker":
      return 0.8;
    case "dual-threat":
      return 0.65;
    case "field-general":
      return 0.4;
    case "game-manager":
      return 0.35;
    default:
      return 0.5;
  }
}

export function computeVolatilityForTeam(
  offense: OffenseInput,
  olPassAdvantage: number
): number {
  // Start with base volatility by archetype
  let volatility = getBaseVolatilityByArchetype(offense.qb.archetype);

  // Adjust for QB attributes
  volatility += 0.15 * offense.qb.aggression;
  volatility += 0.2 * offense.qb.turnoverRisk;
  volatility += 0.1 * offense.qb.scrambleAbility;
  volatility -= 0.15 * offense.qb.sackAvoidance;

  // Adjust for pass protection
  if (olPassAdvantage < 0) {
    // Bad protection increases chaos (negative value reduces volatility further)
    volatility += 0.2 * olPassAdvantage;
  } else if (olPassAdvantage > 0.3) {
    // Good protection stabilizes things slightly
    volatility -= 0.05;
  }

  // Clamp to [0, 1]
  return clamp(volatility);
}
