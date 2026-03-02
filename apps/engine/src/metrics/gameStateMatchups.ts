import type { GameInput, TeamScriptProfile } from "../types/game";
import type { GameStateMatchups, ExplosiveMatchups, VolatilityMatchups } from "../types/sheet";

/**
 * Normalize total points into shootout index [0, 1]
 * 0 = grindy/low-scoring, 1 = shootout/high-scoring
 */
function normalizeShootoutIndex(totalPoints: number): number {
  const minTotal = 38;
  const maxTotal = 62;
  const clamped = Math.max(minTotal, Math.min(maxTotal, totalPoints));
  return (clamped - minTotal) / (maxTotal - minTotal);
}

/**
 * Normalize spread into blowout risk [0, 1]
 * 0 = pick'em, 1 = huge favorite (how much favorite controls script)
 */
function normalizeBlowoutRisk(spread: number): number {
  const absSpread = Math.abs(spread);
  const minSpread = 0;
  const maxSpread = 21; // 3 TDs
  const clamped = Math.max(minSpread, Math.min(maxSpread, absSpread));
  return clamped / maxSpread;
}

interface GameStateSideContext {
  script: TeamScriptProfile;
  trenchesScore: number;   // [-1, 1]
  explosivesScore: number; // [-1, 1]
  volatilityScore: number; // [-1, 1]
  isFavorite: boolean;
  shootoutIndex: number;   // [0, 1]
  blowoutRisk: number;     // [0, 1]
}

/**
 * Compute game state score for one side
 * Returns [-1, 1] where positive = script/environment favors this team
 */
function computeGameStateForSide(ctx: GameStateSideContext): number {
  const {
    script,
    trenchesScore,
    explosivesScore,
    volatilityScore,
    isFavorite,
    shootoutIndex,
    blowoutRisk,
  } = ctx;

  // Map runLean [0,1] → [-1,1]; -1 = pure pass, +1 = pure run
  const runLeanCentered = script.runLean * 2 - 1;

  // 1) Affinities
  // Shootout affinity: explosive, volatile, pass-leaning
  const shootoutAffinity =
    0.5 * explosivesScore +
    0.3 * volatilityScore +
    0.2 * (-runLeanCentered); // pass-leaning = negative runLeanCentered

  // Grind affinity: trenches, run-leaning, low volatility
  const grindAffinity =
    0.5 * trenchesScore +
    0.3 * runLeanCentered +
    0.2 * (-volatilityScore);

  // 2) Script fit: how well team's profile fits expected environment
  const scriptFit =
    shootoutIndex * shootoutAffinity +
    (1 - shootoutIndex) * grindAffinity;

  // 3) Role-based volatility adjustment
  // Chaos good for dog, bad for favorite
  const volatilityAdjustment = isFavorite
    ? -0.3 * volatilityScore
    : 0.3 * volatilityScore;

  // 4) Spread-based control: big favorites more likely to impose their preferred script
  const controlAdjustment = isFavorite
    ? 0.25 * blowoutRisk // favorite benefits from big spread
    : -0.25 * blowoutRisk; // big spread is bad for dog in terms of game state

  // 5) Comeback / protect-lead tendencies
  // Dogs with high comebackTendency benefit more when trailing scripts occur.
  // Favorites with high protectLeadTendency benefit from grindy scripts.
  const comebackImpact =
    (!isFavorite ? script.comebackTendency : 0) * 0.15 * shootoutIndex;
  const protectLeadImpact =
    (isFavorite ? script.protectLeadTendency : 0) * 0.15 * (1 - shootoutIndex);

  const raw =
    scriptFit +
    volatilityAdjustment +
    controlAdjustment +
    comebackImpact +
    protectLeadImpact;

  // 6) Clamp to [-1, 1]
  const clamped = Math.max(-1, Math.min(1, raw));

  return clamped;
}

interface TrenchMatchups {
  homeTrenchScore: number;
  awayTrenchScore: number;
}

/**
 * Compute game state matchups for both teams
 */
export function computeGameStateMatchups(
  game: GameInput,
  trenches: TrenchMatchups,
  explosives: ExplosiveMatchups,
  volatility: VolatilityMatchups,
  favoriteIsHome: boolean
): GameStateMatchups {
  const { context } = game;
  const shootoutIndex = normalizeShootoutIndex(context.totalPoints);
  const blowoutRisk = normalizeBlowoutRisk(context.spread);

  const homeIsFavorite = favoriteIsHome;
  const awayIsFavorite = !favoriteIsHome;

  const homeGameStateScore = computeGameStateForSide({
    script: game.homeTeam.offense.script,
    trenchesScore: trenches.homeTrenchScore,
    explosivesScore: explosives.homeExplosivesScore,
    volatilityScore: volatility.homeVolatilityScore,
    isFavorite: homeIsFavorite,
    shootoutIndex,
    blowoutRisk,
  });

  const awayGameStateScore = computeGameStateForSide({
    script: game.awayTeam.offense.script,
    trenchesScore: trenches.awayTrenchScore,
    explosivesScore: explosives.awayExplosivesScore,
    volatilityScore: volatility.awayVolatilityScore,
    isFavorite: awayIsFavorite,
    shootoutIndex,
    blowoutRisk,
  });

  return {
    homeGameStateScore,
    awayGameStateScore,
  };
}

/**
 * Compute game state edge for the underdog
 * Positive = expected script favors underdog
 * Negative = expected script favors favorite
 */
export function computeGameStateEdgeForDog(
  gameState: GameStateMatchups,
  dogIsHome: boolean
): number {
  const dogScore = dogIsHome
    ? gameState.homeGameStateScore
    : gameState.awayGameStateScore;

  const favoriteScore = dogIsHome
    ? gameState.awayGameStateScore
    : gameState.homeGameStateScore;

  const edge = dogScore - favoriteScore;
  return Math.max(-1, Math.min(1, edge));
}
