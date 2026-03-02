import { describe, it, expect } from "vitest";
import { computeExplosiveMatchups, computeExplosiveEdgeForDog } from "../src/metrics/explosivesMatchups";
import type { GameInput, OffenseExplosivesProfile, DefenseExplosivesProfile } from "../src/types/game";

// Helper to create offensive explosives profile
function createOffExplosives(
  wrExplosiveness: number,
  rbExplosiveness: number,
  qbAggressiveness: number,
  schemeVerticality: number
): OffenseExplosivesProfile {
  return { wrExplosiveness, rbExplosiveness, qbAggressiveness, schemeVerticality };
}

// Helper to create defensive explosives profile
function createDefExplosives(
  explosivePassAllowed: number,
  explosiveRunAllowed: number,
  bustRate: number,
  tackleReliability: number
): DefenseExplosivesProfile {
  return { explosivePassAllowed, explosiveRunAllowed, bustRate, tackleReliability };
}

// Minimal game helper
function createMinimalGame(
  homeOffExplosives: OffenseExplosivesProfile,
  homeDefExplosives: DefenseExplosivesProfile,
  awayOffExplosives: OffenseExplosivesProfile,
  awayDefExplosives: DefenseExplosivesProfile
): Partial<GameInput> {
  return {
    homeTeam: {
      teamId: "HOME",
      offense: {
        explosives: homeOffExplosives,
      } as any,
      defense: {
        explosives: homeDefExplosives,
      } as any,
    } as any,
    awayTeam: {
      teamId: "AWAY",
      offense: {
        explosives: awayOffExplosives,
      } as any,
      defense: {
        explosives: awayDefExplosives,
      } as any,
    } as any,
  };
}

describe("explosivesMatchups", () => {
  describe("computeExplosiveMatchups", () => {
    it("explosive offense vs leaky defense should produce strong positive score", () => {
      const offExplosives = createOffExplosives(0.9, 0.8, 0.85, 0.8); // very explosive
      const defExplosives = createDefExplosives(0.8, 0.75, 0.7, 0.4); // very leaky, poor tackling

      const game = createMinimalGame(
        offExplosives,
        createDefExplosives(0.5, 0.5, 0.5, 0.65), // home defense average
        createOffExplosives(0.5, 0.5, 0.5, 0.5),  // away offense average
        defExplosives // away defense leaky
      ) as GameInput;

      const result = computeExplosiveMatchups(game);

      // Home offense vs away defense (leaky) should be strongly positive
      expect(result.homeExplosivesScore).toBeGreaterThan(0.4);
      expect(result.homeExplosivesScore).toBeLessThanOrEqual(1);

      // Away offense (average) vs home defense (average) should be closer to neutral
      expect(Math.abs(result.awayExplosivesScore)).toBeLessThan(0.4);
    });

    it("explosive offense vs stingy defense should produce moderated score", () => {
      const offExplosives = createOffExplosives(0.85, 0.75, 0.8, 0.75); // explosive
      const defExplosives = createDefExplosives(0.25, 0.3, 0.2, 0.85); // stingy, good tackling

      const game = createMinimalGame(
        offExplosives,
        createDefExplosives(0.5, 0.5, 0.5, 0.65),
        createOffExplosives(0.5, 0.5, 0.5, 0.5),
        defExplosives // away defense stingy
      ) as GameInput;

      const result = computeExplosiveMatchups(game);

      // Home offense vs stingy defense should be less explosive (closer to neutral or slight positive)
      expect(result.homeExplosivesScore).toBeGreaterThan(-0.3);
      expect(result.homeExplosivesScore).toBeLessThan(0.5);
    });

    it("conservative offense vs strong defense should produce negative score", () => {
      const offExplosives = createOffExplosives(0.3, 0.35, 0.25, 0.3); // not explosive
      const defExplosives = createDefExplosives(0.2, 0.25, 0.15, 0.85); // strong defense

      const game = createMinimalGame(
        offExplosives,
        createDefExplosives(0.5, 0.5, 0.5, 0.65),
        createOffExplosives(0.5, 0.5, 0.5, 0.5),
        defExplosives
      ) as GameInput;

      const result = computeExplosiveMatchups(game);

      // Conservative offense vs strong defense should be negative
      expect(result.homeExplosivesScore).toBeLessThan(0);
      expect(result.homeExplosivesScore).toBeGreaterThanOrEqual(-1);
    });

    it("high RB explosiveness should increase score when defense allows explosive runs", () => {
      const baseOffExplosives = createOffExplosives(0.6, 0.5, 0.6, 0.5);
      const highRbOffExplosives = createOffExplosives(0.6, 0.9, 0.6, 0.5); // high RB explosiveness

      const defExplosives = createDefExplosives(0.5, 0.75, 0.5, 0.5); // allows explosive runs

      const gameBase = createMinimalGame(
        baseOffExplosives,
        createDefExplosives(0.5, 0.5, 0.5, 0.65),
        createOffExplosives(0.5, 0.5, 0.5, 0.5),
        defExplosives
      ) as GameInput;

      const gameHighRb = createMinimalGame(
        highRbOffExplosives,
        createDefExplosives(0.5, 0.5, 0.5, 0.65),
        createOffExplosives(0.5, 0.5, 0.5, 0.5),
        defExplosives
      ) as GameInput;

      const resultBase = computeExplosiveMatchups(gameBase);
      const resultHighRb = computeExplosiveMatchups(gameHighRb);

      // High RB explosiveness should increase the score
      expect(resultHighRb.homeExplosivesScore).toBeGreaterThan(resultBase.homeExplosivesScore);
    });

    it("scores should be clamped to [-1, 1]", () => {
      // Extreme values
      const maxOffExplosives = createOffExplosives(1.0, 1.0, 1.0, 1.0);
      const maxDefExplosives = createDefExplosives(1.0, 1.0, 1.0, 0.0); // max leak, min tackling

      const minOffExplosives = createOffExplosives(0.0, 0.0, 0.0, 0.0);
      const minDefExplosives = createDefExplosives(0.0, 0.0, 0.0, 1.0); // no leaks, max tackling

      const gameMax = createMinimalGame(
        maxOffExplosives,
        minDefExplosives,
        minOffExplosives,
        maxDefExplosives
      ) as GameInput;

      const result = computeExplosiveMatchups(gameMax);

      // Both scores should be in [-1, 1]
      expect(result.homeExplosivesScore).toBeGreaterThanOrEqual(-1);
      expect(result.homeExplosivesScore).toBeLessThanOrEqual(1);
      expect(result.awayExplosivesScore).toBeGreaterThanOrEqual(-1);
      expect(result.awayExplosivesScore).toBeLessThanOrEqual(1);
    });

    it("neutral values should produce near-zero scores", () => {
      const neutralOffExplosives = createOffExplosives(0.5, 0.5, 0.5, 0.5);
      const neutralDefExplosives = createDefExplosives(0.5, 0.5, 0.5, 0.65);

      const game = createMinimalGame(
        neutralOffExplosives,
        neutralDefExplosives,
        neutralOffExplosives,
        neutralDefExplosives
      ) as GameInput;

      const result = computeExplosiveMatchups(game);

      // Neutral inputs should produce scores close to 0
      expect(Math.abs(result.homeExplosivesScore)).toBeLessThan(0.3);
      expect(Math.abs(result.awayExplosivesScore)).toBeLessThan(0.3);
    });
  });

  describe("computeExplosiveEdgeForDog", () => {
    it("dog with higher explosive score should have positive edge", () => {
      const dogOffExplosives = createOffExplosives(0.85, 0.8, 0.8, 0.75); // explosive dog
      const favOffExplosives = createOffExplosives(0.5, 0.5, 0.5, 0.5);   // average favorite

      const dogDefExplosives = createDefExplosives(0.5, 0.5, 0.5, 0.65);
      const favDefExplosives = createDefExplosives(0.4, 0.4, 0.3, 0.7); // better defense

      // Dog is away
      const game = createMinimalGame(
        favOffExplosives, // home = favorite
        dogDefExplosives,
        dogOffExplosives, // away = dog
        favDefExplosives
      ) as GameInput;

      const matchups = computeExplosiveMatchups(game);
      const edge = computeExplosiveEdgeForDog(matchups, false, 0); // dog is away, no WR mismatch

      // Dog has more explosive upside, edge should be positive
      expect(edge).toBeGreaterThan(0);
    });

    it("favorite with higher explosive score should have negative edge", () => {
      const favOffExplosives = createOffExplosives(0.85, 0.8, 0.8, 0.75); // explosive favorite
      const dogOffExplosives = createOffExplosives(0.5, 0.5, 0.5, 0.5);   // average dog

      const favDefExplosives = createDefExplosives(0.5, 0.5, 0.5, 0.65);
      const dogDefExplosives = createDefExplosives(0.6, 0.6, 0.5, 0.6); // worse defense

      // Dog is home
      const game = createMinimalGame(
        dogOffExplosives, // home = dog
        favDefExplosives,
        favOffExplosives, // away = favorite
        dogDefExplosives
      ) as GameInput;

      const matchups = computeExplosiveMatchups(game);
      const edge = computeExplosiveEdgeForDog(matchups, true, 0); // dog is home, no WR mismatch

      // Favorite has more explosive upside, edge should be negative
      expect(edge).toBeLessThan(0);
    });

    it("similar explosive scores should produce edge near zero", () => {
      const offExplosives = createOffExplosives(0.65, 0.6, 0.62, 0.6);
      const defExplosives = createDefExplosives(0.45, 0.48, 0.4, 0.68);

      const game = createMinimalGame(
        offExplosives,
        defExplosives,
        offExplosives,
        defExplosives
      ) as GameInput;

      const matchups = computeExplosiveMatchups(game);
      const edge = computeExplosiveEdgeForDog(matchups, false, 0); // dog is away, no WR mismatch

      // Similar profiles should produce edge near 0
      expect(Math.abs(edge)).toBeLessThan(0.15);
    });

    it("edge should be clamped to [-1, 1]", () => {
      const maxOffExplosives = createOffExplosives(1.0, 1.0, 1.0, 1.0);
      const minOffExplosives = createOffExplosives(0.0, 0.0, 0.0, 0.0);

      const maxDefExplosives = createDefExplosives(1.0, 1.0, 1.0, 0.0);
      const minDefExplosives = createDefExplosives(0.0, 0.0, 0.0, 1.0);

      // Extreme case: dog has max explosives vs leaky defense, favorite has min explosives vs tight defense
      const game = createMinimalGame(
        minOffExplosives, // home = favorite with min explosives
        maxDefExplosives,
        maxOffExplosives, // away = dog with max explosives
        minDefExplosives
      ) as GameInput;

      const matchups = computeExplosiveMatchups(game);
      const edge = computeExplosiveEdgeForDog(matchups, false, 0); // dog is away, no WR mismatch

      expect(edge).toBeGreaterThanOrEqual(-1);
      expect(edge).toBeLessThanOrEqual(1);
    });
  });
});
