import type { EdgeTilt, FactorCommentary, UpsetRiskFactors } from "../types/sheet";

/**
 * Convert a numeric edge into a categorical tilt.
 * Edge is from the underdog's perspective: positive = helps dog, negative = helps favorite.
 */
export function describeEdge(edge: number): EdgeTilt {
  if (edge >= 0.35) return "strongDog";
  if (edge >= 0.10) return "mildDog";
  if (edge <= -0.35) return "strongFav";
  if (edge <= -0.10) return "mildFav";
  return "neutral";
}

/**
 * Build human-readable commentary for all upset risk factors.
 */
export function buildFactorCommentary(factors: UpsetRiskFactors): FactorCommentary {
  return {
    trenches: {
      tilt: describeEdge(factors.trenchesEdgeForDog),
      text: "Trench play: OL/DL matchup quality",
    },
    explosive: {
      tilt: describeEdge(factors.explosiveEdgeForDog),
      text: "Explosive plays: big-play upside",
    },
    scheme: {
      tilt: describeEdge(factors.schemeEdgeForDog),
      text: "Scheme matchup: offensive/defensive fit",
    },
    volatility: {
      tilt: describeEdge(factors.volatilityEdgeForDog),
      text: "Volatility: chaos and variance",
    },
    refs: {
      tilt: describeEdge(factors.refTiltForDog),
      text: "Referee crew: flag tendency and bias",
    },
    weather: {
      tilt: describeEdge(factors.weatherEdgeForDog),
      text: "Weather conditions: impact on playstyle",
    },
    rb: {
      tilt: describeEdge(factors.rbEdgeForDog),
      text: "RB outlook: ground game environment",
    },
    wrCb: {
      tilt: describeEdge(factors.wrCbEdgeForDog),
      text: "WR/CB matchups: receiving corps vs coverage",
    },
    wrCbArchetype: {
      tilt: describeEdge(factors.wrCbArchetypeEdgeForDog),
      text: "WR/CB archetypes: specific body type & skill matchups",
    },
    redZone: {
      tilt: describeEdge(factors.redZoneEdgeForDog),
      text: "Red zone finishing: TD conversion vs resistance",
    },
    specialTeams: {
      tilt: describeEdge(factors.specialTeamsVolatilityForDog),
      text: "Special teams volatility: chaos and swing plays",
    },
    gameState: {
      tilt: describeEdge(factors.gameStateEdgeForDog),
      text: "Game script: expected flow and pace",
    },
    momentum: {
      tilt: describeEdge(factors.momentumEdgeForDog),
      text: "Momentum: form and pressure handling",
    },
    passRush: {
      tilt: describeEdge(factors.passRushEdgeForDog),
      text: "Pass rush vs protection: comfort in the pocket",
    },
  };
}
