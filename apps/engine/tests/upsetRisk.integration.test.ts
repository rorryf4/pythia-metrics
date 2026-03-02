import { describe, it, expect } from "vitest";
import { computeUpsetRisk } from "../src/metrics/upsetRisk";
import type { UpsetRiskFactors } from "../src/types/sheet";

describe("upsetRisk integration", () => {
  describe("Synthetic integration scenarios", () => {
    it("Scenario 1: Mega favorite, low chaos → low upset risk", () => {
      // Dog is significantly worse structurally, chaos is neutral
      const factors: UpsetRiskFactors = {
        // Structural factors heavily negative (favorite is much better)
        trenchesEdgeForDog: -0.7,
        explosiveEdgeForDog: -0.6,
        schemeEdgeForDog: -0.5,
        rbEdgeForDog: -0.4,
        wrCbEdgeForDog: -0.5,           // Not weighted but included
        wrCbArchetypeEdgeForDog: -0.6,
        redZoneEdgeForDog: -0.5,
        passRushEdgeForDog: -0.4,

        // Volatility/context near neutral
        volatilityEdgeForDog: 0.0,
        refTiltForDog: 0.0,
        weatherEdgeForDog: 0.0,
        specialTeamsVolatilityForDog: 0.0,
        gameStateEdgeForDog: 0.0,       // Not weighted but included
        momentumEdgeForDog: 0.0,
      };

      const result = computeUpsetRisk("FAV", "DOG", factors);

      // With heavily negative structural factors and neutral chaos,
      // upset risk should be low (dog is significantly weaker)
      expect(result.riskScore).toBeLessThan(0.35);
      expect(result.favoriteTeamId).toBe("FAV");
      expect(result.underdogTeamId).toBe("DOG");
    });

    it("Scenario 2: Mega favorite, high chaos tilted to dog → elevated upset risk", () => {
      // Same structural disadvantage as Scenario 1, but now chaos favors dog
      const factors: UpsetRiskFactors = {
        // Structural factors heavily negative (same as Scenario 1)
        trenchesEdgeForDog: -0.7,
        explosiveEdgeForDog: -0.6,
        schemeEdgeForDog: -0.5,
        rbEdgeForDog: -0.4,
        wrCbEdgeForDog: -0.5,
        wrCbArchetypeEdgeForDog: -0.6,
        redZoneEdgeForDog: -0.5,
        passRushEdgeForDog: -0.4,

        // Volatility/context now strongly favor dog
        volatilityEdgeForDog: 0.7,
        refTiltForDog: 0.5,
        weatherEdgeForDog: 0.6,
        specialTeamsVolatilityForDog: 0.8,
        gameStateEdgeForDog: 0.5,
        momentumEdgeForDog: 0.6,
      };

      const result = computeUpsetRisk("FAV", "DOG", factors);

      // With chaos factors helping the dog, upset risk should be meaningfully higher
      // than Scenario 1, but dog still shouldn't be favored
      expect(result.riskScore).toBeGreaterThan(0.30);
      expect(result.riskScore).toBeLessThan(0.70);
    });

    it("Scenario 3: Even teams, neutral chaos → mid-range upset risk", () => {
      // All factors near zero
      const factors: UpsetRiskFactors = {
        trenchesEdgeForDog: 0.0,
        explosiveEdgeForDog: 0.0,
        schemeEdgeForDog: 0.0,
        rbEdgeForDog: 0.0,
        wrCbEdgeForDog: 0.0,
        wrCbArchetypeEdgeForDog: 0.0,
        redZoneEdgeForDog: 0.0,
        passRushEdgeForDog: 0.0,
        volatilityEdgeForDog: 0.0,
        refTiltForDog: 0.0,
        weatherEdgeForDog: 0.0,
        specialTeamsVolatilityForDog: 0.0,
        gameStateEdgeForDog: 0.0,
        momentumEdgeForDog: 0.0,
      };

      const result = computeUpsetRisk("FAV", "DOG", factors);

      // With everything neutral, upset risk should be around 0.5
      expect(result.riskScore).toBeGreaterThan(0.45);
      expect(result.riskScore).toBeLessThan(0.55);
    });

    it("Scenario 4: Even teams, chaos skewed to dog → elevated upset risk", () => {
      // Structural factors balanced, but volatility favors dog
      const factors: UpsetRiskFactors = {
        trenchesEdgeForDog: 0.0,
        explosiveEdgeForDog: 0.0,
        schemeEdgeForDog: 0.0,
        rbEdgeForDog: 0.0,
        wrCbEdgeForDog: 0.0,
        wrCbArchetypeEdgeForDog: 0.0,
        redZoneEdgeForDog: 0.0,
        passRushEdgeForDog: 0.0,

        // Volatility factors favor dog
        volatilityEdgeForDog: 0.6,
        refTiltForDog: 0.4,
        weatherEdgeForDog: 0.5,
        specialTeamsVolatilityForDog: 0.7,
        gameStateEdgeForDog: 0.4,
        momentumEdgeForDog: 0.5,
      };

      const result = computeUpsetRisk("FAV", "DOG", factors);

      // With volatility favoring the dog, upset risk should be clearly above neutral
      expect(result.riskScore).toBeGreaterThan(0.55);
      expect(result.riskScore).toBeLessThan(0.75);
    });

    it("Scenario 5: Elite defense favorite vs explosive dog → non-trivial upset risk", () => {
      // Favorite has structural advantages in trenches, pass rush, red zone
      // Dog has advantages in explosives and WR/CB matchups
      const factors: UpsetRiskFactors = {
        // Favorite's strengths
        trenchesEdgeForDog: -0.6,
        passRushEdgeForDog: -0.5,
        redZoneEdgeForDog: -0.4,
        rbEdgeForDog: -0.3,
        schemeEdgeForDog: -0.2,

        // Dog's strengths
        explosiveEdgeForDog: 0.7,
        wrCbEdgeForDog: 0.5,
        wrCbArchetypeEdgeForDog: 0.6,

        // Neutral/mild dog advantage
        volatilityEdgeForDog: 0.3,
        refTiltForDog: 0.1,
        weatherEdgeForDog: 0.2,
        specialTeamsVolatilityForDog: 0.4,
        gameStateEdgeForDog: 0.2,
        momentumEdgeForDog: 0.3,
      };

      const result = computeUpsetRisk("FAV", "DOG", factors);

      // Dog has explosive potential and matchup advantages, so upset risk
      // should be non-trivial (dog has a live path) but not maxed
      expect(result.riskScore).toBeGreaterThan(0.35);
      expect(result.riskScore).toBeLessThan(0.65);
    });
  });

  describe("Factor range validation", () => {
    it("All factors are properly normalized to [-1, 1] before weighting", () => {
      // Test with extreme values to ensure clamping works
      const factors: UpsetRiskFactors = {
        trenchesEdgeForDog: 1.0,
        explosiveEdgeForDog: 1.0,
        schemeEdgeForDog: 1.0,
        rbEdgeForDog: 1.0,
        wrCbEdgeForDog: 1.0,
        wrCbArchetypeEdgeForDog: 1.0,
        redZoneEdgeForDog: 1.0,
        passRushEdgeForDog: 1.0,
        volatilityEdgeForDog: 1.0,
        refTiltForDog: 1.0,
        weatherEdgeForDog: 1.0,
        specialTeamsVolatilityForDog: 1.0,
        gameStateEdgeForDog: 1.0,
        momentumEdgeForDog: 1.0,
      };

      const result = computeUpsetRisk("FAV", "DOG", factors);

      // With all factors at +1.0 (maximum dog advantage), risk should be 1.0
      expect(result.riskScore).toBeCloseTo(1.0, 2);
    });

    it("Minimum risk score is 0.0", () => {
      // All factors at -1.0 (maximum favorite advantage)
      const factors: UpsetRiskFactors = {
        trenchesEdgeForDog: -1.0,
        explosiveEdgeForDog: -1.0,
        schemeEdgeForDog: -1.0,
        rbEdgeForDog: -1.0,
        wrCbEdgeForDog: -1.0,
        wrCbArchetypeEdgeForDog: -1.0,
        redZoneEdgeForDog: -1.0,
        passRushEdgeForDog: -1.0,
        volatilityEdgeForDog: -1.0,
        refTiltForDog: -1.0,
        weatherEdgeForDog: -1.0,
        specialTeamsVolatilityForDog: -1.0,
        gameStateEdgeForDog: -1.0,
        momentumEdgeForDog: -1.0,
      };

      const result = computeUpsetRisk("FAV", "DOG", factors);

      // With all factors at -1.0 (maximum favorite advantage), risk should be 0.0
      expect(result.riskScore).toBeCloseTo(0.0, 2);
    });
  });

  describe("Sign convention consistency", () => {
    it("Positive factors increase upset risk, negative factors decrease it", () => {
      const positiveFactors: UpsetRiskFactors = {
        trenchesEdgeForDog: 0.5,
        explosiveEdgeForDog: 0.5,
        schemeEdgeForDog: 0.5,
        rbEdgeForDog: 0.5,
        wrCbEdgeForDog: 0.5,
        wrCbArchetypeEdgeForDog: 0.5,
        redZoneEdgeForDog: 0.5,
        passRushEdgeForDog: 0.5,
        volatilityEdgeForDog: 0.5,
        refTiltForDog: 0.5,
        weatherEdgeForDog: 0.5,
        specialTeamsVolatilityForDog: 0.5,
        gameStateEdgeForDog: 0.5,
        momentumEdgeForDog: 0.5,
      };

      const negativeFactors: UpsetRiskFactors = {
        trenchesEdgeForDog: -0.5,
        explosiveEdgeForDog: -0.5,
        schemeEdgeForDog: -0.5,
        rbEdgeForDog: -0.5,
        wrCbEdgeForDog: -0.5,
        wrCbArchetypeEdgeForDog: -0.5,
        redZoneEdgeForDog: -0.5,
        passRushEdgeForDog: -0.5,
        volatilityEdgeForDog: -0.5,
        refTiltForDog: -0.5,
        weatherEdgeForDog: -0.5,
        specialTeamsVolatilityForDog: -0.5,
        gameStateEdgeForDog: -0.5,
        momentumEdgeForDog: -0.5,
      };

      const positiveResult = computeUpsetRisk("FAV", "DOG", positiveFactors);
      const negativeResult = computeUpsetRisk("FAV", "DOG", negativeFactors);

      // Positive factors should produce higher upset risk than negative factors
      expect(positiveResult.riskScore).toBeGreaterThan(0.5);
      expect(negativeResult.riskScore).toBeLessThan(0.5);
      expect(positiveResult.riskScore).toBeGreaterThan(negativeResult.riskScore);
    });
  });

  describe("Weight proportions", () => {
    it("Structural factors have ~67% weight, volatility ~33%", () => {
      // Test with only structural factors positive
      const structuralOnly: UpsetRiskFactors = {
        // Structural factors at +1.0
        trenchesEdgeForDog: 1.0,
        explosiveEdgeForDog: 1.0,
        schemeEdgeForDog: 1.0,
        rbEdgeForDog: 1.0,
        wrCbArchetypeEdgeForDog: 1.0,
        redZoneEdgeForDog: 1.0,
        passRushEdgeForDog: 1.0,

        // Volatility factors at 0
        volatilityEdgeForDog: 0.0,
        refTiltForDog: 0.0,
        weatherEdgeForDog: 0.0,
        specialTeamsVolatilityForDog: 0.0,
        momentumEdgeForDog: 0.0,

        // Unused factors
        wrCbEdgeForDog: 0.0,
        gameStateEdgeForDog: 0.0,
      };

      // Test with only volatility factors positive
      const volatilityOnly: UpsetRiskFactors = {
        // Structural factors at 0
        trenchesEdgeForDog: 0.0,
        explosiveEdgeForDog: 0.0,
        schemeEdgeForDog: 0.0,
        rbEdgeForDog: 0.0,
        wrCbArchetypeEdgeForDog: 0.0,
        redZoneEdgeForDog: 0.0,
        passRushEdgeForDog: 0.0,

        // Volatility factors at +1.0
        volatilityEdgeForDog: 1.0,
        refTiltForDog: 1.0,
        weatherEdgeForDog: 1.0,
        specialTeamsVolatilityForDog: 1.0,
        momentumEdgeForDog: 1.0,

        // Unused factors
        wrCbEdgeForDog: 0.0,
        gameStateEdgeForDog: 0.0,
      };

      const structuralResult = computeUpsetRisk("FAV", "DOG", structuralOnly);
      const volatilityResult = computeUpsetRisk("FAV", "DOG", volatilityOnly);

      // Structural weight sum should be ~0.67, volatility ~0.33
      // With normalized [0, 1] scores: structural = 0.5 + 0.67/2 = 0.835
      // volatility = 0.5 + 0.33/2 = 0.665
      expect(structuralResult.riskScore).toBeCloseTo(0.835, 2);
      expect(volatilityResult.riskScore).toBeCloseTo(0.665, 2);

      // Structural should have about 2x the impact of volatility
      expect(structuralResult.riskScore - 0.5).toBeGreaterThan((volatilityResult.riskScore - 0.5) * 1.8);
    });
  });
});
