import { describe, it, expect } from "vitest";
import { computeVolatilityMatchups, computeVolatilityEdgeForDog } from "../src/metrics/volatilityMatchups";
import type { GameInput, OffenseVolatilityProfile, DefenseVolatilityProfile } from "../src/types/game";

// Helper to create offensive volatility profile
function createOffVolatility(
  aggression: number,
  mistakeProneness: number,
  sackSensitivity: number,
  ballSecurity: number
): OffenseVolatilityProfile {
  return { aggression, mistakeProneness, sackSensitivity, ballSecurity };
}

// Helper to create defensive volatility profile
function createDefVolatility(
  pressureRate: number,
  havocRate: number,
  ballHawkRate: number,
  tacklingVariance: number
): DefenseVolatilityProfile {
  return { pressureRate, havocRate, ballHawkRate, tacklingVariance };
}

// Minimal game helper
function createMinimalGame(
  homeOffVolatility: OffenseVolatilityProfile,
  homeDefVolatility: DefenseVolatilityProfile,
  awayOffVolatility: OffenseVolatilityProfile,
  awayDefVolatility: DefenseVolatilityProfile
): Partial<GameInput> {
  return {
    homeTeam: {
      teamId: "HOME",
      offense: {
        volatility: homeOffVolatility,
      } as any,
      defense: {
        volatility: homeDefVolatility,
      } as any,
    } as any,
    awayTeam: {
      teamId: "AWAY",
      offense: {
        volatility: awayOffVolatility,
      } as any,
      defense: {
        volatility: awayDefVolatility,
      } as any,
    } as any,
  };
}

describe("volatilityMatchups", () => {
  describe("computeVolatilityMatchups", () => {
    it("high aggression + mistakes + pressure should produce high volatility score", () => {
      const offVolatility = createOffVolatility(0.9, 0.85, 0.8, 0.4); // high chaos, low ball security
      const defVolatility = createDefVolatility(0.85, 0.8, 0.75, 0.7); // high pressure/havoc

      const game = createMinimalGame(
        offVolatility,
        createDefVolatility(0.5, 0.5, 0.5, 0.5), // home defense average
        createOffVolatility(0.5, 0.5, 0.5, 0.65),  // away offense average
        defVolatility // away defense high chaos
      ) as GameInput;

      const result = computeVolatilityMatchups(game);

      // Home offense vs away defense (high chaos) should be strongly positive
      expect(result.homeVolatilityScore).toBeGreaterThan(0.4);
      expect(result.homeVolatilityScore).toBeLessThanOrEqual(1);

      // Away offense (average) vs home defense (average) should be closer to neutral
      expect(Math.abs(result.awayVolatilityScore)).toBeLessThan(0.3);
    });

    it("conservative offense + low playmaking defense should produce low/negative volatility", () => {
      const offVolatility = createOffVolatility(0.3, 0.25, 0.2, 0.85); // low chaos, high ball security
      const defVolatility = createDefVolatility(0.3, 0.25, 0.2, 0.2); // low pressure/havoc

      const game = createMinimalGame(
        offVolatility,
        createDefVolatility(0.5, 0.5, 0.5, 0.5),
        createOffVolatility(0.5, 0.5, 0.5, 0.65),
        defVolatility
      ) as GameInput;

      const result = computeVolatilityMatchups(game);

      // Conservative offense vs low-playmaking defense should be negative
      expect(result.homeVolatilityScore).toBeLessThan(0);
      expect(result.homeVolatilityScore).toBeGreaterThanOrEqual(-1);
    });

    it("ball security should reduce volatility", () => {
      const baseOffVolatility = createOffVolatility(0.7, 0.65, 0.6, 0.3); // low ball security
      const highSecurityOffVolatility = createOffVolatility(0.7, 0.65, 0.6, 0.9); // high ball security

      const defVolatility = createDefVolatility(0.6, 0.6, 0.55, 0.5);

      const gameLowSecurity = createMinimalGame(
        baseOffVolatility,
        createDefVolatility(0.5, 0.5, 0.5, 0.5),
        createOffVolatility(0.5, 0.5, 0.5, 0.65),
        defVolatility
      ) as GameInput;

      const gameHighSecurity = createMinimalGame(
        highSecurityOffVolatility,
        createDefVolatility(0.5, 0.5, 0.5, 0.5),
        createOffVolatility(0.5, 0.5, 0.5, 0.65),
        defVolatility
      ) as GameInput;

      const resultLowSecurity = computeVolatilityMatchups(gameLowSecurity);
      const resultHighSecurity = computeVolatilityMatchups(gameHighSecurity);

      // High ball security should result in lower volatility
      expect(resultHighSecurity.homeVolatilityScore).toBeLessThan(resultLowSecurity.homeVolatilityScore);
    });

    it("havoc defense should increase volatility", () => {
      const offVolatility = createOffVolatility(0.6, 0.55, 0.5, 0.65);

      const lowHavocDefVolatility = createDefVolatility(0.4, 0.3, 0.35, 0.3); // low havoc
      const highHavocDefVolatility = createDefVolatility(0.8, 0.85, 0.75, 0.7); // high havoc

      const gameLowHavoc = createMinimalGame(
        offVolatility,
        createDefVolatility(0.5, 0.5, 0.5, 0.5),
        createOffVolatility(0.5, 0.5, 0.5, 0.65),
        lowHavocDefVolatility
      ) as GameInput;

      const gameHighHavoc = createMinimalGame(
        offVolatility,
        createDefVolatility(0.5, 0.5, 0.5, 0.5),
        createOffVolatility(0.5, 0.5, 0.5, 0.65),
        highHavocDefVolatility
      ) as GameInput;

      const resultLowHavoc = computeVolatilityMatchups(gameLowHavoc);
      const resultHighHavoc = computeVolatilityMatchups(gameHighHavoc);

      // High havoc defense should result in higher volatility
      expect(resultHighHavoc.homeVolatilityScore).toBeGreaterThan(resultLowHavoc.homeVolatilityScore);
    });

    it("scores should be clamped to [-1, 1]", () => {
      // Extreme values
      const maxOffVolatility = createOffVolatility(1.0, 1.0, 1.0, 0.0); // max chaos, min security
      const maxDefVolatility = createDefVolatility(1.0, 1.0, 1.0, 1.0); // max chaos

      const minOffVolatility = createOffVolatility(0.0, 0.0, 0.0, 1.0); // min chaos, max security
      const minDefVolatility = createDefVolatility(0.0, 0.0, 0.0, 0.0); // min chaos

      const gameMax = createMinimalGame(
        maxOffVolatility,
        minDefVolatility,
        minOffVolatility,
        maxDefVolatility
      ) as GameInput;

      const result = computeVolatilityMatchups(gameMax);

      // Both scores should be in [-1, 1]
      expect(result.homeVolatilityScore).toBeGreaterThanOrEqual(-1);
      expect(result.homeVolatilityScore).toBeLessThanOrEqual(1);
      expect(result.awayVolatilityScore).toBeGreaterThanOrEqual(-1);
      expect(result.awayVolatilityScore).toBeLessThanOrEqual(1);
    });

    it("neutral values should produce near-zero scores", () => {
      const neutralOffVolatility = createOffVolatility(0.5, 0.5, 0.5, 0.65);
      const neutralDefVolatility = createDefVolatility(0.5, 0.5, 0.5, 0.5);

      const game = createMinimalGame(
        neutralOffVolatility,
        neutralDefVolatility,
        neutralOffVolatility,
        neutralDefVolatility
      ) as GameInput;

      const result = computeVolatilityMatchups(game);

      // Neutral inputs should produce scores close to 0
      expect(Math.abs(result.homeVolatilityScore)).toBeLessThan(0.3);
      expect(Math.abs(result.awayVolatilityScore)).toBeLessThan(0.3);
    });

    it("mistake-prone offense should increase volatility", () => {
      const baseOffVolatility = createOffVolatility(0.6, 0.4, 0.5, 0.65); // low mistakes
      const mistakeProneOffVolatility = createOffVolatility(0.6, 0.9, 0.5, 0.65); // high mistakes

      const defVolatility = createDefVolatility(0.55, 0.5, 0.5, 0.45);

      const gameBase = createMinimalGame(
        baseOffVolatility,
        createDefVolatility(0.5, 0.5, 0.5, 0.5),
        createOffVolatility(0.5, 0.5, 0.5, 0.65),
        defVolatility
      ) as GameInput;

      const gameMistakeProne = createMinimalGame(
        mistakeProneOffVolatility,
        createDefVolatility(0.5, 0.5, 0.5, 0.5),
        createOffVolatility(0.5, 0.5, 0.5, 0.65),
        defVolatility
      ) as GameInput;

      const resultBase = computeVolatilityMatchups(gameBase);
      const resultMistakeProne = computeVolatilityMatchups(gameMistakeProne);

      // Mistake-prone offense should result in higher volatility
      expect(resultMistakeProne.homeVolatilityScore).toBeGreaterThan(resultBase.homeVolatilityScore);
    });
  });

  describe("computeVolatilityEdgeForDog", () => {
    it("dog with higher volatility should have positive edge", () => {
      const dogOffVolatility = createOffVolatility(0.8, 0.75, 0.7, 0.5); // high chaos dog
      const favOffVolatility = createOffVolatility(0.5, 0.45, 0.4, 0.75); // conservative favorite

      const dogDefVolatility = createDefVolatility(0.65, 0.6, 0.58, 0.55); // average dog defense
      const favDefVolatility = createDefVolatility(0.5, 0.5, 0.5, 0.4); // average favorite defense

      // Dog is away
      const game = createMinimalGame(
        favOffVolatility, // home = favorite
        dogDefVolatility,
        dogOffVolatility, // away = dog
        favDefVolatility
      ) as GameInput;

      const matchups = computeVolatilityMatchups(game);
      const edge = computeVolatilityEdgeForDog(matchups, false); // dog is away

      // Dog has more volatility, edge should be positive
      expect(edge).toBeGreaterThan(0);
    });

    it("favorite with higher volatility should have negative edge", () => {
      const favOffVolatility = createOffVolatility(0.85, 0.8, 0.75, 0.45); // high chaos favorite
      const dogOffVolatility = createOffVolatility(0.45, 0.4, 0.35, 0.8); // conservative dog

      const favDefVolatility = createDefVolatility(0.7, 0.65, 0.6, 0.6); // high chaos fav defense
      const dogDefVolatility = createDefVolatility(0.45, 0.4, 0.4, 0.35); // low chaos dog defense

      // Dog is home
      const game = createMinimalGame(
        dogOffVolatility, // home = dog
        favDefVolatility,
        favOffVolatility, // away = favorite
        dogDefVolatility
      ) as GameInput;

      const matchups = computeVolatilityMatchups(game);
      const edge = computeVolatilityEdgeForDog(matchups, true); // dog is home

      // Favorite has more volatility, edge should be negative
      expect(edge).toBeLessThan(0);
    });

    it("similar volatility scores should produce edge near zero", () => {
      const offVolatility = createOffVolatility(0.6, 0.55, 0.5, 0.65);
      const defVolatility = createDefVolatility(0.55, 0.5, 0.5, 0.45);

      const game = createMinimalGame(
        offVolatility,
        defVolatility,
        offVolatility,
        defVolatility
      ) as GameInput;

      const matchups = computeVolatilityMatchups(game);
      const edge = computeVolatilityEdgeForDog(matchups, false); // dog is away

      // Similar profiles should produce edge near 0
      expect(Math.abs(edge)).toBeLessThan(0.15);
    });

    it("edge should be clamped to [-1, 1]", () => {
      const maxOffVolatility = createOffVolatility(1.0, 1.0, 1.0, 0.0);
      const minOffVolatility = createOffVolatility(0.0, 0.0, 0.0, 1.0);

      const maxDefVolatility = createDefVolatility(1.0, 1.0, 1.0, 1.0);
      const minDefVolatility = createDefVolatility(0.0, 0.0, 0.0, 0.0);

      // Extreme case: dog has max volatility, favorite has min volatility
      const game = createMinimalGame(
        minOffVolatility, // home = favorite with min volatility
        maxDefVolatility,
        maxOffVolatility, // away = dog with max volatility
        minDefVolatility
      ) as GameInput;

      const matchups = computeVolatilityMatchups(game);
      const edge = computeVolatilityEdgeForDog(matchups, false); // dog is away

      expect(edge).toBeGreaterThanOrEqual(-1);
      expect(edge).toBeLessThanOrEqual(1);
    });
  });
});
