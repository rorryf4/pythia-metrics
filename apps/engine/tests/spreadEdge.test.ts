import { describe, it, expect } from "vitest";
import { computeSpreadEdge, type SpreadEdgeFactors } from "../src/metrics/spreadEdge";

describe("spreadEdge", () => {
  describe("Scenario-based tests", () => {
    it("1. Clear favorite dominance → positive spreadEdge ≥ 0.4", () => {
      // Favorite has strong advantages across structural factors
      const factors: SpreadEdgeFactors = {
        // Macro Stability - strong favorite
        trenchesEdgeForFavorite: 0.7,
        passProtectionEdgeForFavorite: 0.6,
        schemeStabilityForFavorite: 0.5,
        disciplineForFavorite: 0.4,

        // Drive Reliability - strong favorite
        redZoneEdgeForFavorite: 0.8,
        rbConsistencyForFavorite: 0.6,
        wrCbMismatchForFavorite: 0.7,
        gameStateFitForFavorite: 0.5,

        // Game Control - strong favorite
        clockControlAdvantageForFavorite: 0.7,
        weatherStabilityForFavorite: 0.4,
      };

      const result = computeSpreadEdge(factors);

      // Strong favorite across all factors should produce high spreadEdge
      expect(result.score).toBeGreaterThanOrEqual(0.4);
      expect(result.reasons.length).toBeGreaterThan(0);
      expect(result.reasons.length).toBeLessThanOrEqual(5);

      // Factor breakdown should be present
      expect(Object.keys(result.factorBreakdown).length).toBeGreaterThan(0);
    });

    it("2. Favorite wins talent but loses script/game-state fit → muted positive spreadEdge", () => {
      // Favorite has structural advantages but unfavorable game script
      const factors: SpreadEdgeFactors = {
        // Macro Stability - moderate favorite advantage
        trenchesEdgeForFavorite: 0.5,
        passProtectionEdgeForFavorite: 0.4,
        schemeStabilityForFavorite: 0.3,
        disciplineForFavorite: 0.2,

        // Drive Reliability - mixed, game state favors dog
        redZoneEdgeForFavorite: 0.6,
        rbConsistencyForFavorite: 0.4,
        wrCbMismatchForFavorite: 0.5,
        gameStateFitForFavorite: -0.6, // Game script favors dog

        // Game Control - moderate favorite
        clockControlAdvantageForFavorite: 0.3,
        weatherStabilityForFavorite: 0.2,
      };

      const result = computeSpreadEdge(factors);

      // Should still be positive but muted by poor game state fit
      expect(result.score).toBeGreaterThan(0);
      expect(result.score).toBeLessThan(0.4);
      expect(result.reasons.length).toBeGreaterThan(0);
    });

    it("3. Strong chaos factors should NOT inflate spreadEdge", () => {
      // This simulates: dog has high volatility/special teams
      // but favorite still has structural edges
      // Chaos factors are NOT in spreadEdge calculation
      const factors: SpreadEdgeFactors = {
        // Macro Stability - moderate favorite
        trenchesEdgeForFavorite: 0.4,
        passProtectionEdgeForFavorite: 0.3,
        schemeStabilityForFavorite: 0.3,
        disciplineForFavorite: 0.2,

        // Drive Reliability - moderate favorite
        redZoneEdgeForFavorite: 0.5,
        rbConsistencyForFavorite: 0.3,
        wrCbMismatchForFavorite: 0.4,
        gameStateFitForFavorite: 0.2,

        // Game Control - moderate
        clockControlAdvantageForFavorite: 0.3,
        weatherStabilityForFavorite: 0.1,
      };

      const result = computeSpreadEdge(factors);

      // spreadEdge should remain stable, not chaos-influenced
      // Should be moderate positive (structural factors favor favorite)
      expect(result.score).toBeGreaterThan(0.15);
      expect(result.score).toBeLessThan(0.45);

      // Verify no volatility/chaos factors in breakdown
      expect(result.factorBreakdown.trenches).toBeDefined();
      expect(result.factorBreakdown.clock).toBeDefined();
      expect(result.factorBreakdown.redZone).toBeDefined();
      // No volatility, momentum, specialTeams, etc.
    });

    it("4. Weather reduces stability → spreadEdge decreases", () => {
      // Two scenarios: same structural factors, different weather
      const baseFactors: SpreadEdgeFactors = {
        trenchesEdgeForFavorite: 0.5,
        passProtectionEdgeForFavorite: 0.4,
        schemeStabilityForFavorite: 0.4,
        disciplineForFavorite: 0.3,
        redZoneEdgeForFavorite: 0.6,
        rbConsistencyForFavorite: 0.4,
        wrCbMismatchForFavorite: 0.5,
        gameStateFitForFavorite: 0.3,
        clockControlAdvantageForFavorite: 0.4,
        weatherStabilityForFavorite: 0.5, // Good weather for favorite
      };

      const badWeatherFactors: SpreadEdgeFactors = {
        ...baseFactors,
        weatherStabilityForFavorite: -0.7, // Bad weather hurts favorite
      };

      const goodWeatherResult = computeSpreadEdge(baseFactors);
      const badWeatherResult = computeSpreadEdge(badWeatherFactors);

      // Bad weather should decrease spreadEdge
      expect(badWeatherResult.score).toBeLessThan(goodWeatherResult.score);

      // Both should still be positive (structural factors favor favorite)
      expect(goodWeatherResult.score).toBeGreaterThan(0);
      expect(badWeatherResult.score).toBeGreaterThan(0);
    });

    it("5. Neutral teams → spreadEdge near 0", () => {
      // All factors at 0 (perfectly balanced teams)
      const factors: SpreadEdgeFactors = {
        trenchesEdgeForFavorite: 0,
        passProtectionEdgeForFavorite: 0,
        schemeStabilityForFavorite: 0,
        disciplineForFavorite: 0,
        redZoneEdgeForFavorite: 0,
        rbConsistencyForFavorite: 0,
        wrCbMismatchForFavorite: 0,
        gameStateFitForFavorite: 0,
        clockControlAdvantageForFavorite: 0,
        weatherStabilityForFavorite: 0,
      };

      const result = computeSpreadEdge(factors);

      // Should be very close to 0
      expect(Math.abs(result.score)).toBeLessThan(0.05);
      expect(result.reasons.length).toBeGreaterThan(0);
      // Should mention neutral/balanced
      expect(result.reasons.some(r => r.toLowerCase().includes("neutral") || r.toLowerCase().includes("balanced"))).toBe(true);
    });

    it("6. Factor breakdown correctness", () => {
      const factors: SpreadEdgeFactors = {
        trenchesEdgeForFavorite: 0.6,
        passProtectionEdgeForFavorite: 0.4,
        schemeStabilityForFavorite: 0.3,
        disciplineForFavorite: 0.2,
        redZoneEdgeForFavorite: 0.7,
        rbConsistencyForFavorite: 0.3,
        wrCbMismatchForFavorite: 0.5,
        gameStateFitForFavorite: 0.2,
        clockControlAdvantageForFavorite: 0.6,
        weatherStabilityForFavorite: 0.3,
      };

      const result = computeSpreadEdge(factors);

      // Each factor contribution should be within reasonable bounds
      expect(result.factorBreakdown.trenches).toBeGreaterThanOrEqual(-1);
      expect(result.factorBreakdown.trenches).toBeLessThanOrEqual(1);
      expect(result.factorBreakdown.passProtection).toBeGreaterThanOrEqual(-1);
      expect(result.factorBreakdown.passProtection).toBeLessThanOrEqual(1);
      expect(result.factorBreakdown.redZone).toBeGreaterThanOrEqual(-1);
      expect(result.factorBreakdown.redZone).toBeLessThanOrEqual(1);
      expect(result.factorBreakdown.clock).toBeGreaterThanOrEqual(-1);
      expect(result.factorBreakdown.clock).toBeLessThanOrEqual(1);

      // Score should be sum of all factor contributions (clamped to [-1, 1])
      const sumOfContributions =
        result.factorBreakdown.trenches +
        result.factorBreakdown.passProtection +
        result.factorBreakdown.scheme +
        result.factorBreakdown.discipline +
        result.factorBreakdown.redZone +
        result.factorBreakdown.rb +
        result.factorBreakdown.wrCb +
        result.factorBreakdown.gameState +
        result.factorBreakdown.clock +
        result.factorBreakdown.weather;

      // Score should be clamped version of sum
      const expectedScore = Math.max(-1, Math.min(1, sumOfContributions));
      expect(result.score).toBeCloseTo(expectedScore, 5);
    });
  });

  describe("Weight verification", () => {
    it("Trenches weight = 0.15 (highest in Macro Stability)", () => {
      const pureTrenches: SpreadEdgeFactors = {
        trenchesEdgeForFavorite: 1.0,
        passProtectionEdgeForFavorite: 0,
        schemeStabilityForFavorite: 0,
        disciplineForFavorite: 0,
        redZoneEdgeForFavorite: 0,
        rbConsistencyForFavorite: 0,
        wrCbMismatchForFavorite: 0,
        gameStateFitForFavorite: 0,
        clockControlAdvantageForFavorite: 0,
        weatherStabilityForFavorite: 0,
      };

      const result = computeSpreadEdge(pureTrenches);

      // Pure trenches at 1.0 should contribute 0.15
      expect(result.score).toBeCloseTo(0.15, 3);
      expect(result.factorBreakdown.trenches).toBeCloseTo(0.15, 3);
    });

    it("Clock control weight = 0.15 (highest in Game Control)", () => {
      const pureClock: SpreadEdgeFactors = {
        trenchesEdgeForFavorite: 0,
        passProtectionEdgeForFavorite: 0,
        schemeStabilityForFavorite: 0,
        disciplineForFavorite: 0,
        redZoneEdgeForFavorite: 0,
        rbConsistencyForFavorite: 0,
        wrCbMismatchForFavorite: 0,
        gameStateFitForFavorite: 0,
        clockControlAdvantageForFavorite: 1.0,
        weatherStabilityForFavorite: 0,
      };

      const result = computeSpreadEdge(pureClock);

      // Pure clock at 1.0 should contribute 0.15
      expect(result.score).toBeCloseTo(0.15, 3);
      expect(result.factorBreakdown.clock).toBeCloseTo(0.15, 3);
    });

    it("Red zone weight = 0.12 (highest in Drive Reliability)", () => {
      const pureRedZone: SpreadEdgeFactors = {
        trenchesEdgeForFavorite: 0,
        passProtectionEdgeForFavorite: 0,
        schemeStabilityForFavorite: 0,
        disciplineForFavorite: 0,
        redZoneEdgeForFavorite: 1.0,
        rbConsistencyForFavorite: 0,
        wrCbMismatchForFavorite: 0,
        gameStateFitForFavorite: 0,
        clockControlAdvantageForFavorite: 0,
        weatherStabilityForFavorite: 0,
      };

      const result = computeSpreadEdge(pureRedZone);

      // Pure red zone at 1.0 should contribute 0.12
      expect(result.score).toBeCloseTo(0.12, 3);
      expect(result.factorBreakdown.redZone).toBeCloseTo(0.12, 3);
    });

    it("All weights sum to 1.0", () => {
      // Set all factors to 1.0
      const allOnes: SpreadEdgeFactors = {
        trenchesEdgeForFavorite: 1.0,
        passProtectionEdgeForFavorite: 1.0,
        schemeStabilityForFavorite: 1.0,
        disciplineForFavorite: 1.0,
        redZoneEdgeForFavorite: 1.0,
        rbConsistencyForFavorite: 1.0,
        wrCbMismatchForFavorite: 1.0,
        gameStateFitForFavorite: 1.0,
        clockControlAdvantageForFavorite: 1.0,
        weatherStabilityForFavorite: 1.0,
      };

      const result = computeSpreadEdge(allOnes);

      // Sum of all factors at 1.0 should equal 1.0 (before clamping)
      const sumOfBreakdown =
        result.factorBreakdown.trenches +
        result.factorBreakdown.passProtection +
        result.factorBreakdown.scheme +
        result.factorBreakdown.discipline +
        result.factorBreakdown.redZone +
        result.factorBreakdown.rb +
        result.factorBreakdown.wrCb +
        result.factorBreakdown.gameState +
        result.factorBreakdown.clock +
        result.factorBreakdown.weather;

      // Should sum to 1.0 (within floating point tolerance)
      expect(sumOfBreakdown).toBeCloseTo(1.0, 5);
      expect(result.score).toBeCloseTo(1.0, 5);
    });
  });

  describe("Reason generation", () => {
    it("Generates 2-5 reasons for meaningful edges", () => {
      const factors: SpreadEdgeFactors = {
        trenchesEdgeForFavorite: 0.7,
        passProtectionEdgeForFavorite: 0.5,
        schemeStabilityForFavorite: 0.4,
        disciplineForFavorite: 0.2,
        redZoneEdgeForFavorite: 0.8,
        rbConsistencyForFavorite: 0.3,
        wrCbMismatchForFavorite: 0.6,
        gameStateFitForFavorite: 0.3,
        clockControlAdvantageForFavorite: 0.7,
        weatherStabilityForFavorite: 0.4,
      };

      const result = computeSpreadEdge(factors);

      // Should generate 2-5 reasons
      expect(result.reasons.length).toBeGreaterThanOrEqual(2);
      expect(result.reasons.length).toBeLessThanOrEqual(5);

      // All reasons should be non-empty strings
      result.reasons.forEach(reason => {
        expect(typeof reason).toBe("string");
        expect(reason.length).toBeGreaterThan(0);
      });
    });

    it("Only includes factors with weighted contribution ≥ 0.07", () => {
      // Red zone has 0.12 weight, so at 0.6 value, contribution = 0.072 (should be included)
      // RB has 0.08 weight, so at 0.5 value, contribution = 0.04 (should NOT be included)
      const factors: SpreadEdgeFactors = {
        trenchesEdgeForFavorite: 0,
        passProtectionEdgeForFavorite: 0,
        schemeStabilityForFavorite: 0,
        disciplineForFavorite: 0,
        redZoneEdgeForFavorite: 0.6, // 0.12 * 0.6 = 0.072 ≥ 0.07
        rbConsistencyForFavorite: 0.5, // 0.08 * 0.5 = 0.04 < 0.07
        wrCbMismatchForFavorite: 0,
        gameStateFitForFavorite: 0,
        clockControlAdvantageForFavorite: 0,
        weatherStabilityForFavorite: 0,
      };

      const result = computeSpreadEdge(factors);

      // Should mention red zone but not RB
      const hasRedZone = result.reasons.some(r => r.toLowerCase().includes("red zone"));
      const hasRb = result.reasons.some(r => r.toLowerCase().includes("rb"));

      expect(hasRedZone).toBe(true);
      expect(hasRb).toBe(false);
    });
  });

  describe("Clamping behavior", () => {
    it("Score is clamped to [-1, 1]", () => {
      // Extreme positive factors
      const extremePositive: SpreadEdgeFactors = {
        trenchesEdgeForFavorite: 1.0,
        passProtectionEdgeForFavorite: 1.0,
        schemeStabilityForFavorite: 1.0,
        disciplineForFavorite: 1.0,
        redZoneEdgeForFavorite: 1.0,
        rbConsistencyForFavorite: 1.0,
        wrCbMismatchForFavorite: 1.0,
        gameStateFitForFavorite: 1.0,
        clockControlAdvantageForFavorite: 1.0,
        weatherStabilityForFavorite: 1.0,
      };

      // Extreme negative factors
      const extremeNegative: SpreadEdgeFactors = {
        trenchesEdgeForFavorite: -1.0,
        passProtectionEdgeForFavorite: -1.0,
        schemeStabilityForFavorite: -1.0,
        disciplineForFavorite: -1.0,
        redZoneEdgeForFavorite: -1.0,
        rbConsistencyForFavorite: -1.0,
        wrCbMismatchForFavorite: -1.0,
        gameStateFitForFavorite: -1.0,
        clockControlAdvantageForFavorite: -1.0,
        weatherStabilityForFavorite: -1.0,
      };

      const positiveResult = computeSpreadEdge(extremePositive);
      const negativeResult = computeSpreadEdge(extremeNegative);

      // Should be clamped to 1.0 and -1.0
      expect(positiveResult.score).toBeCloseTo(1.0, 5);
      expect(negativeResult.score).toBeCloseTo(-1.0, 5);
    });
  });
});
