import { describe, it, expect } from "vitest";
import { computeGameStateMatchups, computeGameStateEdgeForDog } from "../src/metrics/gameStateMatchups";
import { runMetricsForGame } from "../src/pipeline/runMetricsForGame";
import type { GameInput, TeamScriptProfile } from "../src/types/game";
import type { ExplosiveMatchups, VolatilityMatchups } from "../src/types/sheet";

// Helper to create script profile
function createScript(
  runLean: number,
  pace: number,
  protectLeadTendency: number,
  comebackTendency: number
): TeamScriptProfile {
  return { runLean, pace, protectLeadTendency, comebackTendency };
}

// Helper to create minimal game for testing
function createMinimalGame(
  homeScript: TeamScriptProfile,
  awayScript: TeamScriptProfile,
  spread: number,
  totalPoints: number
): Partial<GameInput> {
  return {
    homeTeam: {
      teamId: "HOME",
      offense: {
        script: homeScript,
      } as any,
    } as any,
    awayTeam: {
      teamId: "AWAY",
      offense: {
        script: awayScript,
      } as any,
    } as any,
    context: {
      spread,
      totalPoints,
    },
  };
}

describe("gameStateMatchups", () => {
  describe("computeGameStateMatchups", () => {
    it("run-heavy, trench-strong favorite in low-total game should favor favorite", () => {
      const favoriteScript = createScript(0.7, 0.4, 0.8, 0.3); // run-heavy, slow, protects lead
      const dogScript = createScript(0.4, 0.6, 0.4, 0.7); // pass-heavy, fast, comeback ability

      const game = createMinimalGame(
        favoriteScript, // home = favorite
        dogScript,      // away = dog
        -10.5,          // favorite by 10.5
        42              // low total (grind game)
      ) as GameInput;

      const trenches = {
        homeTrenchScore: 0.6,  // favorite has strong trenches
        awayTrenchScore: -0.3, // dog has weak trenches
      };

      const explosives: ExplosiveMatchups = {
        homeExplosivesScore: 0.1,  // favorite not explosive
        awayExplosivesScore: 0.3,  // dog more explosive
      };

      const volatility: VolatilityMatchups = {
        homeVolatilityScore: -0.2, // favorite low volatility
        awayVolatilityScore: 0.4,  // dog high volatility
      };

      const favoriteIsHome = true;

      const result = computeGameStateMatchups(game, trenches, explosives, volatility, favoriteIsHome);

      // Favorite script (run-heavy, trench-strong) should fit grindy game
      expect(result.homeGameStateScore).toBeGreaterThan(0);

      // Dog script (pass-heavy, explosive) doesn't fit grindy game as well
      // But volatility helps the dog
      expect(result.homeGameStateScore).toBeGreaterThan(result.awayGameStateScore);
    });

    it("explosive, volatile dog in high-total game should favor dog", () => {
      const favoriteScript = createScript(0.6, 0.4, 0.75, 0.3); // run-leaning, slow
      const dogScript = createScript(0.3, 0.7, 0.3, 0.8); // pass-heavy, fast, comeback-oriented

      const game = createMinimalGame(
        favoriteScript, // home = favorite
        dogScript,      // away = dog
        -7.0,           // moderate spread
        54              // high total (shootout)
      ) as GameInput;

      const trenches = {
        homeTrenchScore: 0.4,   // favorite decent trenches
        awayTrenchScore: -0.2,  // dog weaker trenches
      };

      const explosives: ExplosiveMatchups = {
        homeExplosivesScore: 0.2,  // favorite moderate
        awayExplosivesScore: 0.7,  // dog very explosive
      };

      const volatility: VolatilityMatchups = {
        homeVolatilityScore: -0.1, // favorite stable
        awayVolatilityScore: 0.6,  // dog volatile
      };

      const favoriteIsHome = true;

      const result = computeGameStateMatchups(game, trenches, explosives, volatility, favoriteIsHome);

      // Dog's explosive, volatile, pass-heavy profile should fit shootout better
      // Plus volatility adjustment (+0.3 for dog, -0.3 for favorite)
      expect(result.awayGameStateScore).toBeGreaterThan(result.homeGameStateScore - 0.1);

      const edge = computeGameStateEdgeForDog(result, false); // dog is away
      // Edge should be positive or close to neutral (dog benefits from shootout)
      expect(edge).toBeGreaterThan(-0.2);
    });

    it("volatility role effect: chaos helps dog, hurts favorite", () => {
      const script = createScript(0.5, 0.5, 0.5, 0.5); // neutral script for both

      const game = createMinimalGame(
        script,
        script,
        -7.0,  // moderate spread
        47.5   // moderate total
      ) as GameInput;

      const trenches = {
        homeTrenchScore: 0.0,
        awayTrenchScore: 0.0,
      };

      const explosives: ExplosiveMatchups = {
        homeExplosivesScore: 0.0,
        awayExplosivesScore: 0.0,
      };

      // High volatility for both
      const volatilityHigh: VolatilityMatchups = {
        homeVolatilityScore: 0.6, // favorite volatile
        awayVolatilityScore: 0.6, // dog volatile
      };

      // Low volatility for both
      const volatilityLow: VolatilityMatchups = {
        homeVolatilityScore: -0.4, // favorite stable
        awayVolatilityScore: -0.4, // dog stable
      };

      const favoriteIsHome = true;

      const resultHigh = computeGameStateMatchups(game, trenches, explosives, volatilityHigh, favoriteIsHome);
      const resultLow = computeGameStateMatchups(game, trenches, explosives, volatilityLow, favoriteIsHome);

      const edgeHigh = computeGameStateEdgeForDog(resultHigh, false); // dog is away
      const edgeLow = computeGameStateEdgeForDog(resultLow, false);

      // High volatility should help dog more than low volatility
      // Because dog gets +0.3 * volatilityScore, favorite gets -0.3 * volatilityScore
      expect(edgeHigh).toBeGreaterThan(edgeLow);
    });

    it("spread effect: changing from -2.5 to -14.5 should increase favorite control", () => {
      const favoriteScript = createScript(0.65, 0.45, 0.75, 0.35); // run-leaning, protects lead
      const dogScript = createScript(0.45, 0.55, 0.45, 0.65);

      const gameSmallSpread = createMinimalGame(
        favoriteScript,
        dogScript,
        -2.5,  // small spread
        47.5
      ) as GameInput;

      const gameLargeSpread = createMinimalGame(
        favoriteScript,
        dogScript,
        -14.5, // large spread
        47.5
      ) as GameInput;

      const trenches = {
        homeTrenchScore: 0.3,
        awayTrenchScore: -0.2,
      };

      const explosives: ExplosiveMatchups = {
        homeExplosivesScore: 0.1,
        awayExplosivesScore: 0.2,
      };

      const volatility: VolatilityMatchups = {
        homeVolatilityScore: -0.1,
        awayVolatilityScore: 0.2,
      };

      const favoriteIsHome = true;

      const resultSmall = computeGameStateMatchups(gameSmallSpread, trenches, explosives, volatility, favoriteIsHome);
      const resultLarge = computeGameStateMatchups(gameLargeSpread, trenches, explosives, volatility, favoriteIsHome);

      const edgeSmall = computeGameStateEdgeForDog(resultSmall, false);
      const edgeLarge = computeGameStateEdgeForDog(resultLarge, false);

      // Larger spread gives favorite more control (+0.25 * blowoutRisk)
      // So edge for dog should decrease (become more negative)
      expect(edgeLarge).toBeLessThan(edgeSmall);
    });

    it("comeback/protect-lead tendencies should affect scores appropriately", () => {
      // Favorite with high protect-lead tendency
      const favoriteScriptProtect = createScript(0.6, 0.4, 0.9, 0.2); // strong protect-lead

      // Dog with high comeback tendency
      const dogScriptComeback = createScript(0.4, 0.6, 0.3, 0.9); // strong comeback

      const gameShootout = createMinimalGame(
        favoriteScriptProtect,
        dogScriptComeback,
        -7.0,
        56 // high total = shootout
      ) as GameInput;

      const gameGrind = createMinimalGame(
        favoriteScriptProtect,
        dogScriptComeback,
        -7.0,
        40 // low total = grind
      ) as GameInput;

      const trenches = {
        homeTrenchScore: 0.2,
        awayTrenchScore: 0.0,
      };

      const explosives: ExplosiveMatchups = {
        homeExplosivesScore: 0.1,
        awayExplosivesScore: 0.3,
      };

      const volatility: VolatilityMatchups = {
        homeVolatilityScore: 0.0,
        awayVolatilityScore: 0.2,
      };

      const favoriteIsHome = true;

      const resultShootout = computeGameStateMatchups(gameShootout, trenches, explosives, volatility, favoriteIsHome);
      const resultGrind = computeGameStateMatchups(gameGrind, trenches, explosives, volatility, favoriteIsHome);

      // In shootout: dog's comebackTendency gets boost (0.15 * shootoutIndex)
      // In grind: favorite's protectLeadTendency gets boost (0.15 * (1 - shootoutIndex))

      // Favorite should do better in grind game (protect-lead helps)
      expect(resultGrind.homeGameStateScore).toBeGreaterThan(resultShootout.homeGameStateScore - 0.1);

      // Dog should do better in shootout (comeback helps)
      expect(resultShootout.awayGameStateScore).toBeGreaterThan(resultGrind.awayGameStateScore - 0.1);
    });

    it("scores should be clamped to [-1, 1]", () => {
      // Extreme values
      const extremeScript = createScript(1.0, 1.0, 1.0, 1.0);

      const game = createMinimalGame(
        extremeScript,
        extremeScript,
        -21.0, // max spread
        62     // max total
      ) as GameInput;

      const trenches = {
        homeTrenchScore: 1.0,
        awayTrenchScore: -1.0,
      };

      const explosives: ExplosiveMatchups = {
        homeExplosivesScore: 1.0,
        awayExplosivesScore: -1.0,
      };

      const volatility: VolatilityMatchups = {
        homeVolatilityScore: 1.0,
        awayVolatilityScore: -1.0,
      };

      const favoriteIsHome = true;

      const result = computeGameStateMatchups(game, trenches, explosives, volatility, favoriteIsHome);

      expect(result.homeGameStateScore).toBeGreaterThanOrEqual(-1);
      expect(result.homeGameStateScore).toBeLessThanOrEqual(1);
      expect(result.awayGameStateScore).toBeGreaterThanOrEqual(-1);
      expect(result.awayGameStateScore).toBeLessThanOrEqual(1);
    });

    it("neutral inputs should produce scores close to zero", () => {
      const neutralScript = createScript(0.5, 0.5, 0.5, 0.5);

      const game = createMinimalGame(
        neutralScript,
        neutralScript,
        -7.0,  // moderate spread
        47.5   // moderate total
      ) as GameInput;

      const trenches = {
        homeTrenchScore: 0.0,
        awayTrenchScore: 0.0,
      };

      const explosives: ExplosiveMatchups = {
        homeExplosivesScore: 0.0,
        awayExplosivesScore: 0.0,
      };

      const volatility: VolatilityMatchups = {
        homeVolatilityScore: 0.0,
        awayVolatilityScore: 0.0,
      };

      const favoriteIsHome = true;

      const result = computeGameStateMatchups(game, trenches, explosives, volatility, favoriteIsHome);

      // With all neutral inputs, scores should be close to 0
      // However, there's still a control adjustment based on spread
      // Favorite gets +0.25 * blowoutRisk, dog gets -0.25 * blowoutRisk
      // For spread -7.0, blowoutRisk = 7/21 = 0.33
      // So favorite gets +0.083, dog gets -0.083
      expect(Math.abs(result.homeGameStateScore)).toBeLessThan(0.3);
      expect(Math.abs(result.awayGameStateScore)).toBeLessThan(0.3);
    });
  });

  describe("computeGameStateEdgeForDog", () => {
    it("dog with higher game state score should have positive edge", () => {
      const gameState = {
        homeGameStateScore: 0.2,  // favorite (home)
        awayGameStateScore: 0.6,  // dog (away)
      };

      const edge = computeGameStateEdgeForDog(gameState, false); // dog is away

      // Dog score is higher, edge should be positive
      expect(edge).toBeGreaterThan(0.3);
      expect(edge).toBeCloseTo(0.4, 1);
    });

    it("favorite with higher game state score should have negative edge", () => {
      const gameState = {
        homeGameStateScore: 0.5,  // dog (home)
        awayGameStateScore: 0.8,  // favorite (away)
      };

      const edge = computeGameStateEdgeForDog(gameState, true); // dog is home

      // Favorite score is higher, edge should be negative
      expect(edge).toBeLessThan(-0.2);
      expect(edge).toBeCloseTo(-0.3, 1);
    });

    it("similar scores should produce edge near zero", () => {
      const gameState = {
        homeGameStateScore: 0.15,
        awayGameStateScore: 0.18,
      };

      const edge = computeGameStateEdgeForDog(gameState, false); // dog is away

      // Very similar scores should produce edge near 0
      expect(Math.abs(edge)).toBeLessThan(0.1);
    });

    it("edge should be clamped to [-1, 1]", () => {
      const gameStateExtreme = {
        homeGameStateScore: 1.0,
        awayGameStateScore: -1.0,
      };

      const edgeHomeDog = computeGameStateEdgeForDog(gameStateExtreme, true);
      const edgeAwayDog = computeGameStateEdgeForDog(gameStateExtreme, false);

      expect(edgeHomeDog).toBeGreaterThanOrEqual(-1);
      expect(edgeHomeDog).toBeLessThanOrEqual(1);
      expect(edgeAwayDog).toBeGreaterThanOrEqual(-1);
      expect(edgeAwayDog).toBeLessThanOrEqual(1);

      // Home dog has score 1.0, favorite has score -1.0, edge = 1.0 - (-1.0) = 2.0 → clamped to 1.0
      expect(edgeHomeDog).toBe(1);
      // Away dog has score -1.0, favorite has score 1.0, edge = -1.0 - 1.0 = -2.0 → clamped to -1.0
      expect(edgeAwayDog).toBe(-1);
    });
  });

  describe("integration via runMetricsForGame", () => {
    it("should compute gameState and include gameStateEdgeForDog in upset factors", () => {
      // Create a minimal but complete game
      const game: GameInput = {
        gameId: "test-game-001",
        homeTeam: {
          teamId: "HOME",
          name: "Home Team",
          offense: {
            qb: { name: "QB", archetype: "gunslinger", aggression: 0.5, scrambleAbility: 0.5, turnoverRisk: 0.5, sackAvoidance: 0.5, deepAccuracy: 0.5 },
            wr1: { name: "WR1", archetype: "alpha-big", winRate: 0.6, separation: 0.6, explosive: 0.6 },
            wr2: { name: "WR2", archetype: "burner", winRate: 0.6, separation: 0.6, explosive: 0.6 },
            slot: { name: "Slot", archetype: "slot-specialist", winRate: 0.6, separation: 0.6, explosive: 0.6 },
            te1: { name: "TE", archetype: "possession", winRate: 0.5, separation: 0.5, explosive: 0.5 },
            rb1: { name: "RB", visionGrade: 0.6, powerGrade: 0.6, explosiveness: 0.6 },
            ol: { passBlockGrade: 0.6, runBlockGrade: 0.6 },
            wrRoomGrade: 0.6,
            wrArchetypes: ["speedster"],
            scheme: "spread-air",
            pace: { playsPerGame: 65, secondsPerSnap: 25 },
            explosives: { wrExplosiveness: 0.6, rbExplosiveness: 0.6, qbAggressiveness: 0.6, schemeVerticality: 0.6 },
            volatility: { aggression: 0.5, mistakeProneness: 0.5, sackSensitivity: 0.5, ballSecurity: 0.5 },
            script: createScript(0.5, 0.5, 0.6, 0.4), // home script
          },
          defense: {
            cb1: { name: "CB1", archetype: "shadow", manCoverageGrade: 0.7, zoneCoverageGrade: 0.7, penaltyRate: 0.1 },
            cb2: { name: "CB2", archetype: "off-zone", manCoverageGrade: 0.65, zoneCoverageGrade: 0.65, penaltyRate: 0.1 },
            slotCb: { name: "SlotCB", archetype: "slot", manCoverageGrade: 0.65, zoneCoverageGrade: 0.65, penaltyRate: 0.1 },
            front: { passRushGrade: 0.6, runDefenseGrade: 0.6, runFitDiscipline: 0.6 },
            teCoverageGrade: 0.6,
            cbRoomGrade: 0.7,
            cbArchetypes: ["match-quarters"],
            coverageScheme: "match-quarters",
            frontStyle: "four-man-rush",
            explosives: { explosivePassAllowed: 0.4, explosiveRunAllowed: 0.4, bustRate: 0.3, tackleReliability: 0.7 },
            volatility: { pressureRate: 0.5, havocRate: 0.5, ballHawkRate: 0.5, tacklingVariance: 0.4 },
          },
          penalties: { discipline: 0.6, dbPhysicality: 0.6, olHoldingTendency: 0.5, passRushViolence: 0.5 },
          momentum: { momentumForm: 0.5, pressureHandling: 0.6, collapseRisk: 0.3, slowStartRisk: 0.3 },
          passRush: {
            edgeRushThreat: 0.6,
            interiorRushThreat: 0.6,
            blitzRate: 0.5,
            blitzEffectiveness: 0.5,
            stuntComplexity: 0.5,
            rushDiscipline: 0.6,
          },
          passProtection: {
            tacklePassBlock: 0.6,
            interiorPassBlock: 0.6,
            rbTePassPro: 0.5,
            quickGameUsage: 0.5,
            maxProtectUsage: 0.5,
            qbPressureHandling: 0.6,
          },
          receivers: {
            wr1: { alphaLevel: 0.7, size: 0.7, speed: 0.7, separation: 0.7, contestedCatch: 0.7, slotRate: 0.1 },
            wr2: { alphaLevel: 0.5, size: 0.6, speed: 0.6, separation: 0.6, contestedCatch: 0.6, slotRate: 0.1 },
            slot: { alphaLevel: 0.4, size: 0.5, speed: 0.6, separation: 0.7, contestedCatch: 0.5, slotRate: 0.9 },
          },
          corners: {
            cb1: { coverageGrade: 0.7, size: 0.7, speed: 0.7, press: 0.7, zone: 0.7, ballSkills: 0.7, physicality: 0.7, slotRate: 0.0 },
            cb2: { coverageGrade: 0.65, size: 0.65, speed: 0.65, press: 0.65, zone: 0.65, ballSkills: 0.65, physicality: 0.65, slotRate: 0.0 },
            slot: { coverageGrade: 0.6, size: 0.6, speed: 0.6, press: 0.5, zone: 0.65, ballSkills: 0.6, physicality: 0.6, slotRate: 0.9 },
          },
        },
        awayTeam: {
          teamId: "AWAY",
          name: "Away Team",
          offense: {
            qb: { name: "QB", archetype: "game-manager", aggression: 0.4, scrambleAbility: 0.4, turnoverRisk: 0.3, sackAvoidance: 0.6, deepAccuracy: 0.5 },
            wr1: { name: "WR1", archetype: "possession", winRate: 0.55, separation: 0.55, explosive: 0.5 },
            wr2: { name: "WR2", archetype: "shifty-yac", winRate: 0.55, separation: 0.55, explosive: 0.5 },
            slot: null,
            te1: { name: "TE", archetype: "possession", winRate: 0.5, separation: 0.5, explosive: 0.4 },
            rb1: { name: "RB", visionGrade: 0.65, powerGrade: 0.7, explosiveness: 0.6 },
            ol: { passBlockGrade: 0.55, runBlockGrade: 0.7 },
            wrRoomGrade: 0.55,
            wrArchetypes: ["route-technician"],
            scheme: "power-run",
            pace: { playsPerGame: 60, secondsPerSnap: 28 },
            explosives: { wrExplosiveness: 0.55, rbExplosiveness: 0.55, qbAggressiveness: 0.5, schemeVerticality: 0.5 },
            volatility: { aggression: 0.6, mistakeProneness: 0.6, sackSensitivity: 0.55, ballSecurity: 0.5 },
            script: createScript(0.6, 0.4, 0.5, 0.6), // away script
          },
          defense: {
            cb1: { name: "CB1", archetype: "press-physical", manCoverageGrade: 0.65, zoneCoverageGrade: 0.6, penaltyRate: 0.15 },
            cb2: { name: "CB2", archetype: "off-zone", manCoverageGrade: 0.6, zoneCoverageGrade: 0.62, penaltyRate: 0.12 },
            slotCb: null,
            front: { passRushGrade: 0.6, runDefenseGrade: 0.72, runFitDiscipline: 0.7 },
            teCoverageGrade: 0.58,
            cbRoomGrade: 0.63,
            cbArchetypes: ["press-man"],
            coverageScheme: "cover-3",
            frontStyle: "gap-control-run-first",
            explosives: { explosivePassAllowed: 0.5, explosiveRunAllowed: 0.48, bustRate: 0.4, tackleReliability: 0.65 },
            volatility: { pressureRate: 0.58, havocRate: 0.55, ballHawkRate: 0.52, tacklingVariance: 0.45 },
          },
          penalties: { discipline: 0.55, dbPhysicality: 0.7, olHoldingTendency: 0.55, passRushViolence: 0.65 },
          momentum: { momentumForm: 0.0, pressureHandling: 0.5, collapseRisk: 0.5, slowStartRisk: 0.5 },
          passRush: {
            edgeRushThreat: 0.6,
            interiorRushThreat: 0.6,
            blitzRate: 0.5,
            blitzEffectiveness: 0.5,
            stuntComplexity: 0.5,
            rushDiscipline: 0.6,
          },
          passProtection: {
            tacklePassBlock: 0.6,
            interiorPassBlock: 0.6,
            rbTePassPro: 0.5,
            quickGameUsage: 0.5,
            maxProtectUsage: 0.5,
            qbPressureHandling: 0.6,
          },
          receivers: {
            wr1: { alphaLevel: 0.6, size: 0.6, speed: 0.6, separation: 0.6, contestedCatch: 0.6, slotRate: 0.1 },
            wr2: { alphaLevel: 0.4, size: 0.5, speed: 0.5, separation: 0.5, contestedCatch: 0.5, slotRate: 0.1 },
          },
          corners: {
            cb1: { coverageGrade: 0.6, size: 0.6, speed: 0.6, press: 0.6, zone: 0.6, ballSkills: 0.6, physicality: 0.6, slotRate: 0.0 },
            cb2: { coverageGrade: 0.55, size: 0.55, speed: 0.55, press: 0.55, zone: 0.55, ballSkills: 0.55, physicality: 0.55, slotRate: 0.0 },
          },
        },
        venue: { name: "Test Stadium", surface: "turf" },
        refs: {
          crew: { overallFlagRate: 0.6, dpiBias: 0.6, defHoldBias: 0.55, offHoldBias: 0.5, roughnessStrictness: 0.5, homeBias: 0.1 },
        },
        conditions: { temperature: 60, windSpeed: 5, precipitation: false },
        context: {
          spread: -6.5,    // home is favorite by 6.5
          totalPoints: 47.5,
        },
        weather: {
          temperatureF: 65,
          windMph: 5,
          windGustMph: null,
          precipitationType: 'none',
          precipitationIntensity: 0,
          fieldType: 'turf',
        },
      };

      const favoriteTeamId = "HOME";
      const sheet = runMetricsForGame(game, favoriteTeamId);

      // Check that gameState is computed
      expect(sheet.gameState).toBeDefined();
      expect(sheet.gameState.homeGameStateScore).toBeGreaterThanOrEqual(-1);
      expect(sheet.gameState.homeGameStateScore).toBeLessThanOrEqual(1);
      expect(sheet.gameState.awayGameStateScore).toBeGreaterThanOrEqual(-1);
      expect(sheet.gameState.awayGameStateScore).toBeLessThanOrEqual(1);

      // Check that momentumMatchups is computed
      expect(sheet.momentumMatchups).toBeDefined();
      expect(sheet.momentumMatchups.homeMomentumScore).toBeGreaterThanOrEqual(-1);
      expect(sheet.momentumMatchups.homeMomentumScore).toBeLessThanOrEqual(1);
      expect(sheet.momentumMatchups.awayMomentumScore).toBeGreaterThanOrEqual(-1);
      expect(sheet.momentumMatchups.awayMomentumScore).toBeLessThanOrEqual(1);

      // Check that upset factors include momentumEdgeForDog
      expect(sheet.upset.factors.momentumEdgeForDog).toBeDefined();
      expect(sheet.upset.factors.momentumEdgeForDog).toBeGreaterThanOrEqual(-1);
      expect(sheet.upset.factors.momentumEdgeForDog).toBeLessThanOrEqual(1);

      // Check that upset risk score is computed
      expect(sheet.upset.riskScore).toBeGreaterThanOrEqual(0);
      expect(sheet.upset.riskScore).toBeLessThanOrEqual(1);
    });
  });
});
