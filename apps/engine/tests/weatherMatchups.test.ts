import { describe, it, expect } from "vitest";
import { computeWeatherMatchups, computeWeatherEdgeForDog } from "../src/metrics/weatherMatchups";
import { runMetricsForGame } from "../src/pipeline/runMetricsForGame";
import type { GameInput, WeatherInput } from "../src/types/game";

// Helper to create weather input
function createWeather(
  temperatureF: number,
  windMph: number,
  windGustMph: number | null,
  precipitationType: 'none' | 'rain' | 'snow',
  precipitationIntensity: number,
  fieldType: 'grass' | 'turf' | 'dome'
): WeatherInput {
  return {
    temperatureF,
    windMph,
    windGustMph,
    precipitationType,
    precipitationIntensity,
    fieldType,
  };
}

// Minimal game helper
function createMinimalGame(
  weather: WeatherInput,
  homeRunLean: number,
  homeWrExplosiveness: number,
  homeSchemeVerticality: number,
  homeBallSecurity: number,
  homeTrenchScore: number,
  awayRunLean: number,
  awayWrExplosiveness: number,
  awaySchemeVerticality: number,
  awayBallSecurity: number,
  awayTrenchScore: number
): Partial<GameInput> {
  return {
    homeTeam: {
      teamId: "HOME",
      offense: {
        script: { runLean: homeRunLean, pace: 0.5, protectLeadTendency: 0.5, comebackTendency: 0.5 },
        explosives: { wrExplosiveness: homeWrExplosiveness, rbExplosiveness: 0.5, qbAggressiveness: 0.5, schemeVerticality: homeSchemeVerticality },
        volatility: { aggression: 0.5, mistakeProneness: 0.5, sackSensitivity: 0.5, ballSecurity: homeBallSecurity },
      } as any,
    } as any,
    awayTeam: {
      teamId: "AWAY",
      offense: {
        script: { runLean: awayRunLean, pace: 0.5, protectLeadTendency: 0.5, comebackTendency: 0.5 },
        explosives: { wrExplosiveness: awayWrExplosiveness, rbExplosiveness: 0.5, qbAggressiveness: 0.5, schemeVerticality: awaySchemeVerticality },
        volatility: { aggression: 0.5, mistakeProneness: 0.5, sackSensitivity: 0.5, ballSecurity: awayBallSecurity },
      } as any,
    } as any,
    weather,
  };
}

describe("weatherMatchups", () => {
  describe("high wind + rain vs pass-heavy offense", () => {
    it("should produce clearly negative score for pass-heavy team", () => {
      const weather = createWeather(55, 22, 28, 'rain', 0.7, 'grass'); // high wind + heavy rain

      const game = createMinimalGame(
        weather,
        0.3, // home: pass-heavy (low runLean)
        0.8, // high WR explosiveness
        0.8, // high scheme verticality (deep shots)
        0.6, // decent ball security
        0.0, // neutral trenches
        0.5, // away: balanced
        0.5,
        0.5,
        0.6,
        0.0
      ) as GameInput;

      const trenches = { homeTrenchScore: 0.0, awayTrenchScore: 0.0 };
      const result = computeWeatherMatchups(game, trenches);

      // Pass-heavy team should be hurt significantly
      expect(result.homeWeatherScore).toBeLessThan(-0.2);
      expect(result.homeWeatherScore).toBeGreaterThanOrEqual(-1);

      // Balanced team should be less hurt
      expect(result.awayWeatherScore).toBeGreaterThan(result.homeWeatherScore);
    });
  });

  describe("cold, wet, trench-strong run team benefits", () => {
    it("should produce positive score for run-heavy team with strong trenches", () => {
      const weather = createWeather(32, 10, 15, 'snow', 0.5, 'grass'); // cold + snow

      const game = createMinimalGame(
        weather,
        0.8, // home: run-heavy
        0.3, // low WR explosiveness
        0.3, // low scheme verticality
        0.8, // high ball security
        0.7, // strong trenches
        0.4, // away: more pass-leaning
        0.7,
        0.7,
        0.5,
        -0.3 // weak trenches
      ) as GameInput;

      const trenches = { homeTrenchScore: 0.7, awayTrenchScore: -0.3 };
      const result = computeWeatherMatchups(game, trenches);

      // Run-heavy team with strong trenches should benefit
      expect(result.homeWeatherScore).toBeGreaterThan(0);

      // Pass-heavy team with weak trenches should be hurt
      expect(result.awayWeatherScore).toBeLessThan(result.homeWeatherScore);
    });
  });

  describe("dome neutralizes weather", () => {
    it("should produce near-zero scores for dome games", () => {
      const badWeather = createWeather(25, 25, 30, 'snow', 0.9, 'dome'); // terrible weather, but dome

      const game = createMinimalGame(
        badWeather,
        0.3, // pass-heavy
        0.9,
        0.9,
        0.4,
        0.0,
        0.8, // run-heavy
        0.3,
        0.3,
        0.8,
        0.5
      ) as GameInput;

      const trenches = { homeTrenchScore: 0.0, awayTrenchScore: 0.5 };
      const result = computeWeatherMatchups(game, trenches);

      // Dome should neutralize all weather effects
      expect(Math.abs(result.homeWeatherScore)).toBeLessThan(0.1);
      expect(Math.abs(result.awayWeatherScore)).toBeLessThan(0.1);
    });

    it("turf should mitigate weather impact compared to grass", () => {
      const weather = createWeather(45, 12, 16, 'rain', 0.5, 'grass'); // moderate conditions
      const weatherTurf = createWeather(45, 12, 16, 'rain', 0.5, 'turf');

      const game = createMinimalGame(
        weather,
        0.35, 0.7, 0.7, 0.6, 0.0,
        0.35, 0.7, 0.7, 0.6, 0.0
      ) as GameInput;

      const gameTurf = createMinimalGame(
        weatherTurf,
        0.35, 0.7, 0.7, 0.6, 0.0,
        0.35, 0.7, 0.7, 0.6, 0.0
      ) as GameInput;

      const trenches = { homeTrenchScore: 0.0, awayTrenchScore: 0.0 };
      const resultGrass = computeWeatherMatchups(game, trenches);
      const resultTurf = computeWeatherMatchups(gameTurf, trenches);

      // Turf should have less severe impact than grass (closer to 0)
      expect(Math.abs(resultTurf.homeWeatherScore)).toBeLessThan(Math.abs(resultGrass.homeWeatherScore));
    });
  });

  describe("ball security matters", () => {
    it("low ball security should be penalized more in wet conditions", () => {
      const weather = createWeather(50, 5, 8, 'rain', 0.8, 'grass'); // heavy rain, low wind

      const gameGoodSecurity = createMinimalGame(
        weather,
        0.5, 0.5, 0.5, 0.9, // high ball security
        0.0,
        0.5, 0.5, 0.5, 0.5, 0.0
      ) as GameInput;

      const gamePoorSecurity = createMinimalGame(
        weather,
        0.5, 0.5, 0.5, 0.2, // low ball security
        0.0,
        0.5, 0.5, 0.5, 0.5, 0.0
      ) as GameInput;

      const trenches = { homeTrenchScore: 0.0, awayTrenchScore: 0.0 };
      const resultGood = computeWeatherMatchups(gameGoodSecurity, trenches);
      const resultPoor = computeWeatherMatchups(gamePoorSecurity, trenches);

      // Poor ball security should be hurt more in wet conditions
      expect(resultPoor.homeWeatherScore).toBeLessThan(resultGood.homeWeatherScore);
    });
  });

  describe("trenches amplify run advantage", () => {
    it("strong trenches should amplify run boost in bad weather", () => {
      const weather = createWeather(40, 18, 22, 'rain', 0.6, 'grass');

      const gameStrongTrenches = createMinimalGame(
        weather,
        0.7, // run-heavy
        0.4, 0.4, 0.7,
        0.8, // strong trenches
        0.7, 0.4, 0.4, 0.7, 0.0
      ) as GameInput;

      const gameWeakTrenches = createMinimalGame(
        weather,
        0.7, // run-heavy (same)
        0.4, 0.4, 0.7,
        -0.5, // weak trenches
        0.7, 0.4, 0.4, 0.7, 0.0
      ) as GameInput;

      const trenchesStrong = { homeTrenchScore: 0.8, awayTrenchScore: 0.0 };
      const trenchesWeak = { homeTrenchScore: -0.5, awayTrenchScore: 0.0 };

      const resultStrong = computeWeatherMatchups(gameStrongTrenches, trenchesStrong);
      const resultWeak = computeWeatherMatchups(gameWeakTrenches, trenchesWeak);

      // Strong trenches should amplify the run advantage in bad weather
      expect(resultStrong.homeWeatherScore).toBeGreaterThan(resultWeak.homeWeatherScore);
    });
  });

  describe("dog vs favorite edge sign", () => {
    it("favorite with better weather profile should have negative edge for dog", () => {
      const weather = createWeather(35, 16, 22, 'rain', 0.7, 'grass'); // bad weather

      // Favorite: run-heavy, good trenches, good ball security
      // Dog: pass-heavy, weak trenches, poor ball security
      const game = createMinimalGame(
        weather,
        0.75, // home = favorite, run-heavy
        0.4, 0.4,
        0.85, // good ball security
        0.7,  // strong trenches
        0.35, // away = dog, pass-heavy
        0.8, 0.8,
        0.4, // poor ball security
        -0.4 // weak trenches
      ) as GameInput;

      const trenches = { homeTrenchScore: 0.7, awayTrenchScore: -0.4 };
      const matchups = computeWeatherMatchups(game, trenches);
      const edge = computeWeatherEdgeForDog(matchups, false); // dog is away

      // Favorite is better suited for bad weather, so edge should be negative
      expect(edge).toBeLessThan(0);
    });

    it("dog with better weather profile should have positive edge", () => {
      const weather = createWeather(35, 18, 24, 'rain', 0.6, 'grass'); // bad weather

      // Favorite: pass-heavy, weak trenches, poor ball security
      // Dog: run-heavy, strong trenches, good ball security
      const game = createMinimalGame(
        weather,
        0.35, // home = favorite, pass-heavy
        0.85, 0.85,
        0.4, // poor ball security
        -0.3, // weak trenches
        0.8, // away = dog, run-heavy
        0.3, 0.3,
        0.9, // good ball security
        0.6  // strong trenches
      ) as GameInput;

      const trenches = { homeTrenchScore: -0.3, awayTrenchScore: 0.6 };
      const matchups = computeWeatherMatchups(game, trenches);
      const edge = computeWeatherEdgeForDog(matchups, false); // dog is away

      // Dog is better suited for bad weather, so edge should be positive
      expect(edge).toBeGreaterThan(0);
    });
  });

  describe("clamping", () => {
    it("extreme values should never exceed [-1, 1]", () => {
      const extremeWeather = createWeather(10, 30, 40, 'snow', 1.0, 'grass'); // extreme conditions

      const game = createMinimalGame(
        extremeWeather,
        0.0, // pure pass
        1.0, 1.0,
        0.0, // terrible ball security
        -1.0, // terrible trenches
        1.0, // pure run
        0.0, 0.0,
        1.0, // perfect ball security
        1.0  // perfect trenches
      ) as GameInput;

      const trenches = { homeTrenchScore: -1.0, awayTrenchScore: 1.0 };
      const result = computeWeatherMatchups(game, trenches);

      // Both scores should be clamped to [-1, 1]
      expect(result.homeWeatherScore).toBeGreaterThanOrEqual(-1);
      expect(result.homeWeatherScore).toBeLessThanOrEqual(1);
      expect(result.awayWeatherScore).toBeGreaterThanOrEqual(-1);
      expect(result.awayWeatherScore).toBeLessThanOrEqual(1);

      // Edge should also be clamped
      const edge = computeWeatherEdgeForDog(result, false);
      expect(edge).toBeGreaterThanOrEqual(-1);
      expect(edge).toBeLessThanOrEqual(1);
    });
  });

  describe("home familiarity bonus", () => {
    it("home team should get small bonus in bad weather", () => {
      const weather = createWeather(30, 20, 25, 'snow', 0.7, 'grass');

      // Identical teams except for home/away
      const game = createMinimalGame(
        weather,
        0.6, 0.5, 0.5, 0.7, 0.3,
        0.6, 0.5, 0.5, 0.7, 0.3
      ) as GameInput;

      const trenches = { homeTrenchScore: 0.3, awayTrenchScore: 0.3 };
      const result = computeWeatherMatchups(game, trenches);

      // Home should have slightly better score due to familiarity
      expect(result.homeWeatherScore).toBeGreaterThan(result.awayWeatherScore);
    });
  });

  describe("integration via runMetricsForGame", () => {
    it("should compute weatherMatchups and weatherEdgeForDog in sheet", () => {
      const game: GameInput = {
        gameId: "weather-test-001",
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
            explosives: { wrExplosiveness: 0.75, rbExplosiveness: 0.6, qbAggressiveness: 0.7, schemeVerticality: 0.75 },
            volatility: { aggression: 0.5, mistakeProneness: 0.5, sackSensitivity: 0.5, ballSecurity: 0.6 },
            script: { runLean: 0.4, pace: 0.6, protectLeadTendency: 0.5, comebackTendency: 0.5 }, // pass-leaning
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
          receivers: {
            wr1: { alphaLevel: 0.6, size: 0.6, speed: 0.6, separation: 0.6, contestedCatch: 0.6, slotRate: 0.1 },
          },
          corners: {
            cb1: { coverageGrade: 0.6, size: 0.6, speed: 0.6, press: 0.6, zone: 0.6, ballSkills: 0.6, physicality: 0.6, slotRate: 0.0 },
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
            explosives: { wrExplosiveness: 0.5, rbExplosiveness: 0.55, qbAggressiveness: 0.5, schemeVerticality: 0.45 },
            volatility: { aggression: 0.6, mistakeProneness: 0.6, sackSensitivity: 0.55, ballSecurity: 0.75 },
            script: { runLean: 0.7, pace: 0.4, protectLeadTendency: 0.6, comebackTendency: 0.5 }, // run-heavy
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
          receivers: {
            wr1: { alphaLevel: 0.6, size: 0.6, speed: 0.6, separation: 0.6, contestedCatch: 0.6, slotRate: 0.1 },
          },
          corners: {
            cb1: { coverageGrade: 0.6, size: 0.6, speed: 0.6, press: 0.6, zone: 0.6, ballSkills: 0.6, physicality: 0.6, slotRate: 0.0 },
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
        },
        venue: { name: "Test Stadium", surface: "grass" },
        refs: {
          crew: { overallFlagRate: 0.6, dpiBias: 0.6, defHoldBias: 0.55, offHoldBias: 0.5, roughnessStrictness: 0.5, homeBias: 0.1 },
        },
        conditions: { temperature: 60, windSpeed: 5, precipitation: false },
        context: { spread: -5.0, totalPoints: 47.5 }, // home is favorite by 5
        weather: createWeather(38, 16, 22, 'rain', 0.6, 'grass'), // bad weather
      };

      const favoriteTeamId = "HOME";
      const sheet = runMetricsForGame(game, favoriteTeamId);

      // Check weatherMatchups is computed
      expect(sheet.weatherMatchups).toBeDefined();
      expect(sheet.weatherMatchups.homeWeatherScore).toBeGreaterThanOrEqual(-1);
      expect(sheet.weatherMatchups.homeWeatherScore).toBeLessThanOrEqual(1);
      expect(sheet.weatherMatchups.awayWeatherScore).toBeGreaterThanOrEqual(-1);
      expect(sheet.weatherMatchups.awayWeatherScore).toBeLessThanOrEqual(1);

      // Check upset factors include weatherEdgeForDog
      expect(sheet.upset.factors.weatherEdgeForDog).toBeDefined();
      expect(sheet.upset.factors.weatherEdgeForDog).toBeGreaterThanOrEqual(-1);
      expect(sheet.upset.factors.weatherEdgeForDog).toBeLessThanOrEqual(1);

      // Check upset risk score is computed
      expect(sheet.upset.riskScore).toBeGreaterThanOrEqual(0);
      expect(sheet.upset.riskScore).toBeLessThanOrEqual(1);

      // In bad weather, away (run-heavy, better ball security) should do better than home (pass-heavy)
      expect(sheet.weatherMatchups.awayWeatherScore).toBeGreaterThan(sheet.weatherMatchups.homeWeatherScore);

      // Dog is away, so weatherEdgeForDog should be positive (weather helps dog)
      expect(sheet.upset.factors.weatherEdgeForDog).toBeGreaterThan(0);
    });

    it("perfect dome conditions should produce near-zero weather impact", () => {
      const game: GameInput = {
        gameId: "weather-dome-001",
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
            explosives: { wrExplosiveness: 0.9, rbExplosiveness: 0.6, qbAggressiveness: 0.8, schemeVerticality: 0.9 },
            volatility: { aggression: 0.5, mistakeProneness: 0.5, sackSensitivity: 0.5, ballSecurity: 0.4 },
            script: { runLean: 0.2, pace: 0.7, protectLeadTendency: 0.4, comebackTendency: 0.6 }, // very pass-heavy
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
          receivers: {
            wr1: { alphaLevel: 0.6, size: 0.6, speed: 0.6, separation: 0.6, contestedCatch: 0.6, slotRate: 0.1 },
          },
          corners: {
            cb1: { coverageGrade: 0.6, size: 0.6, speed: 0.6, press: 0.6, zone: 0.6, ballSkills: 0.6, physicality: 0.6, slotRate: 0.0 },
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
            ol: { passBlockGrade: 0.55, runBlockGrade: 0.75 },
            wrRoomGrade: 0.55,
            wrArchetypes: ["route-technician"],
            scheme: "power-run",
            pace: { playsPerGame: 60, secondsPerSnap: 28 },
            explosives: { wrExplosiveness: 0.4, rbExplosiveness: 0.55, qbAggressiveness: 0.4, schemeVerticality: 0.35 },
            volatility: { aggression: 0.6, mistakeProneness: 0.6, sackSensitivity: 0.55, ballSecurity: 0.85 },
            script: { runLean: 0.85, pace: 0.3, protectLeadTendency: 0.7, comebackTendency: 0.4 }, // very run-heavy
          },
          defense: {
            cb1: { name: "CB1", archetype: "press-physical", manCoverageGrade: 0.65, zoneCoverageGrade: 0.6, penaltyRate: 0.15 },
            cb2: { name: "CB2", archetype: "off-zone", manCoverageGrade: 0.6, zoneCoverageGrade: 0.62, penaltyRate: 0.12 },
            slotCb: null,
            front: { passRushGrade: 0.6, runDefenseGrade: 0.75, runFitDiscipline: 0.75 },
            teCoverageGrade: 0.58,
            cbRoomGrade: 0.63,
            cbArchetypes: ["press-man"],
            coverageScheme: "cover-3",
            frontStyle: "gap-control-run-first",
            explosives: { explosivePassAllowed: 0.5, explosiveRunAllowed: 0.48, bustRate: 0.4, tackleReliability: 0.65 },
            volatility: { pressureRate: 0.58, havocRate: 0.55, ballHawkRate: 0.52, tacklingVariance: 0.45 },
          },
          receivers: {
            wr1: { alphaLevel: 0.6, size: 0.6, speed: 0.6, separation: 0.6, contestedCatch: 0.6, slotRate: 0.1 },
          },
          corners: {
            cb1: { coverageGrade: 0.6, size: 0.6, speed: 0.6, press: 0.6, zone: 0.6, ballSkills: 0.6, physicality: 0.6, slotRate: 0.0 },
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
        },
        venue: { name: "Test Dome", surface: "turf" },
        refs: {
          crew: { overallFlagRate: 0.6, dpiBias: 0.6, defHoldBias: 0.55, offHoldBias: 0.5, roughnessStrictness: 0.5, homeBias: 0.1 },
        },
        conditions: { temperature: 72, windSpeed: 0, precipitation: false },
        context: { spread: -5.0, totalPoints: 47.5 },
        weather: createWeather(20, 30, 40, 'snow', 1.0, 'dome'), // terrible outside weather, but dome
      };

      const favoriteTeamId = "HOME";
      const sheet = runMetricsForGame(game, favoriteTeamId);

      // Dome should neutralize weather effects
      expect(Math.abs(sheet.weatherMatchups.homeWeatherScore)).toBeLessThan(0.15);
      expect(Math.abs(sheet.weatherMatchups.awayWeatherScore)).toBeLessThan(0.15);
      expect(Math.abs(sheet.upset.factors.weatherEdgeForDog)).toBeLessThan(0.2);
    });
  });
});
