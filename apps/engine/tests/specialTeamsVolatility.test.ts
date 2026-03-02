import { describe, it, expect } from "vitest";
import { computeSpecialTeamsVolatility, type SpecialTeamsVolatilityResult } from "../src/metrics/specialTeamsVolatility";
import type { SpecialTeamsProfile } from "../src/types/game";

describe("specialTeamsVolatility", () => {
  describe("Chaos advantage scenarios", () => {
    it("1. High dog chaos + low favorite chaos → strong positive volatilityForDog", () => {
      const chaosyDog: SpecialTeamsProfile = {
        returnThreat: 0.90,        // Elite return game
        returnLiability: 0.70,     // Also gives up returns (high variance)
        kickerStability: 0.60,
        punterStability: 0.60,
        blockAndMuffRisk: 0.75,    // High chaos potential
        coverageDiscipline: 0.40,
      };

      const stableFavorite: SpecialTeamsProfile = {
        returnThreat: 0.30,
        returnLiability: 0.30,
        kickerStability: 0.90,
        punterStability: 0.90,
        blockAndMuffRisk: 0.20,
        coverageDiscipline: 0.85,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: stableFavorite,
        dog: chaosyDog,
      });

      // Dog has high chaos, favorite has low chaos → positive volatilityForDog
      expect(result.dogChaosIndex).toBeGreaterThan(0.20);
      expect(result.favoriteChaosIndex).toBeLessThan(-0.10);
      expect(result.volatilityForDog).toBeGreaterThan(0.30);
      expect(result.reasons.length).toBeGreaterThan(0);
    });

    it("2. High favorite stability vs neutral dog → dog still has chaos edge", () => {
      const neutralDog: SpecialTeamsProfile = {
        returnThreat: 0.50,
        returnLiability: 0.50,
        kickerStability: 0.70,
        punterStability: 0.70,
        blockAndMuffRisk: 0.40,
        coverageDiscipline: 0.60,
      };

      const eliteStableFavorite: SpecialTeamsProfile = {
        returnThreat: 0.20,
        returnLiability: 0.20,
        kickerStability: 0.95,     // Elite kicker
        punterStability: 0.95,     // Elite punter
        blockAndMuffRisk: 0.10,
        coverageDiscipline: 0.90,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: eliteStableFavorite,
        dog: neutralDog,
      });

      // Elite favorite stability should produce very negative chaos index
      expect(result.favoriteChaosIndex).toBeLessThan(-0.20);
      // Neutral dog (~0) vs elite stable favorite (very negative) → positive volatilityForDog
      // This is correct: dog has MORE chaos than favorite, which benefits the underdog
      expect(result.dogChaosIndex).toBeGreaterThan(result.favoriteChaosIndex);
      expect(result.volatilityForDog).toBeGreaterThan(0);
    });

    it("3. Elite dog return threat generates high chaos score", () => {
      const eliteReturnDog: SpecialTeamsProfile = {
        returnThreat: 0.95,        // Elite returner (e.g., Tyreek Hill caliber)
        returnLiability: 0.40,
        kickerStability: 0.70,
        punterStability: 0.70,
        blockAndMuffRisk: 0.30,
        coverageDiscipline: 0.60,
      };

      const averageFavorite: SpecialTeamsProfile = {
        returnThreat: 0.50,
        returnLiability: 0.50,
        kickerStability: 0.70,
        punterStability: 0.70,
        blockAndMuffRisk: 0.30,
        coverageDiscipline: 0.60,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: averageFavorite,
        dog: eliteReturnDog,
      });

      // Elite return threat should produce positive dog chaos index
      expect(result.dogChaosIndex).toBeGreaterThan(0);
      expect(result.volatilityForDog).toBeGreaterThan(0);
      expect(result.reasons.some(r => r.toLowerCase().includes("return"))).toBe(true);
    });

    it("4. High blockAndMuffRisk increases chaos significantly", () => {
      const chaosyBlockRisk: SpecialTeamsProfile = {
        returnThreat: 0.50,
        returnLiability: 0.50,
        kickerStability: 0.60,
        punterStability: 0.60,
        blockAndMuffRisk: 0.85,    // Very high block/muff risk
        coverageDiscipline: 0.50,
      };

      const normalFavorite: SpecialTeamsProfile = {
        returnThreat: 0.50,
        returnLiability: 0.50,
        kickerStability: 0.70,
        punterStability: 0.70,
        blockAndMuffRisk: 0.25,    // Low risk
        coverageDiscipline: 0.70,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: normalFavorite,
        dog: chaosyBlockRisk,
      });

      // High block/muff risk should increase dog chaos index
      expect(result.dogChaosIndex).toBeGreaterThan(result.favoriteChaosIndex);
      expect(result.volatilityForDog).toBeGreaterThan(0);
    });
  });

  describe("Neutral and balanced scenarios", () => {
    it("5. Symmetric profiles → near-zero volatilityForDog", () => {
      const symmetricProfile: SpecialTeamsProfile = {
        returnThreat: 0.50,
        returnLiability: 0.50,
        kickerStability: 0.75,
        punterStability: 0.75,
        blockAndMuffRisk: 0.25,
        coverageDiscipline: 0.60,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: symmetricProfile,
        dog: symmetricProfile,
      });

      // Identical profiles should produce equal chaos indices
      expect(result.favoriteChaosIndex).toBeCloseTo(result.dogChaosIndex, 5);
      expect(Math.abs(result.volatilityForDog)).toBeLessThan(0.01);
    });

    it("6. Neutral matchup produces minimal or empty reasons", () => {
      const neutralProfile: SpecialTeamsProfile = {
        returnThreat: 0.48,
        returnLiability: 0.52,
        kickerStability: 0.73,
        punterStability: 0.77,
        blockAndMuffRisk: 0.27,
        coverageDiscipline: 0.58,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: neutralProfile,
        dog: neutralProfile,
      });

      // With |volatilityForDog| < 0.05, should produce neutral reason or no specific reasons
      expect(Math.abs(result.volatilityForDog)).toBeLessThan(0.05);
      if (result.reasons.length > 0) {
        expect(result.reasons.some(r => r.toLowerCase().includes("neutral") || r.toLowerCase().includes("balanced"))).toBe(true);
      }
    });
  });

  describe("Output structure and bounds", () => {
    it("7. Clamping behavior → all indices stay within [-1, 1]", () => {
      const extremeChaos: SpecialTeamsProfile = {
        returnThreat: 1.0,
        returnLiability: 1.0,
        kickerStability: 0.0,
        punterStability: 0.0,
        blockAndMuffRisk: 1.0,
        coverageDiscipline: 0.0,
      };

      const extremeStability: SpecialTeamsProfile = {
        returnThreat: 0.0,
        returnLiability: 0.0,
        kickerStability: 1.0,
        punterStability: 1.0,
        blockAndMuffRisk: 0.0,
        coverageDiscipline: 1.0,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: extremeStability,
        dog: extremeChaos,
      });

      // All indices must be clamped to [-1, 1]
      expect(result.favoriteChaosIndex).toBeGreaterThanOrEqual(-1);
      expect(result.favoriteChaosIndex).toBeLessThanOrEqual(1);
      expect(result.dogChaosIndex).toBeGreaterThanOrEqual(-1);
      expect(result.dogChaosIndex).toBeLessThanOrEqual(1);
      expect(result.volatilityForDog).toBeGreaterThanOrEqual(-1);
      expect(result.volatilityForDog).toBeLessThanOrEqual(1);
    });

    it("8. Reasons present when |volatilityForDog| ≥ 0.10", () => {
      const highChaos: SpecialTeamsProfile = {
        returnThreat: 0.80,
        returnLiability: 0.60,
        kickerStability: 0.60,
        punterStability: 0.60,
        blockAndMuffRisk: 0.65,
        coverageDiscipline: 0.50,
      };

      const lowChaos: SpecialTeamsProfile = {
        returnThreat: 0.30,
        returnLiability: 0.30,
        kickerStability: 0.85,
        punterStability: 0.85,
        blockAndMuffRisk: 0.20,
        coverageDiscipline: 0.80,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: lowChaos,
        dog: highChaos,
      });

      // With meaningful gap, should generate 2-4 reasons
      expect(Math.abs(result.volatilityForDog)).toBeGreaterThan(0.10);
      expect(result.reasons.length).toBeGreaterThan(0);
      expect(result.reasons.length).toBeLessThanOrEqual(4);

      // Reasons should be strings
      result.reasons.forEach(reason => {
        expect(typeof reason).toBe("string");
        expect(reason.length).toBeGreaterThan(0);
      });
    });

    it("9. volatilityForDog calculation is consistent", () => {
      const profileA: SpecialTeamsProfile = {
        returnThreat: 0.70,
        returnLiability: 0.50,
        kickerStability: 0.80,
        punterStability: 0.75,
        blockAndMuffRisk: 0.30,
        coverageDiscipline: 0.70,
      };

      const profileB: SpecialTeamsProfile = {
        returnThreat: 0.40,
        returnLiability: 0.40,
        kickerStability: 0.90,
        punterStability: 0.85,
        blockAndMuffRisk: 0.20,
        coverageDiscipline: 0.85,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: profileB,
        dog: profileA,
      });

      // volatilityForDog must equal dogChaosIndex - favoriteChaosIndex
      expect(result.volatilityForDog).toBeCloseTo(result.dogChaosIndex - result.favoriteChaosIndex, 5);
    });
  });

  describe("Weight verification", () => {
    it("10. Verifies returnThreat has 0.45 weight in chaos score", () => {
      const pureReturnThreat: SpecialTeamsProfile = {
        returnThreat: 1.0,
        returnLiability: 0.0,
        kickerStability: 0.0,
        punterStability: 0.0,
        blockAndMuffRisk: 0.0,
        coverageDiscipline: 0.0,
      };

      const zeroProfile: SpecialTeamsProfile = {
        returnThreat: 0.0,
        returnLiability: 0.0,
        kickerStability: 0.0,
        punterStability: 0.0,
        blockAndMuffRisk: 0.0,
        coverageDiscipline: 0.0,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: zeroProfile,
        dog: pureReturnThreat,
      });

      // Pure returnThreat (1.0) should produce chaos score ≈ 0.45
      // With zero stability, net chaos index should be close to 0.45
      expect(result.dogChaosIndex).toBeCloseTo(0.45, 2);
    });

    it("11. Verifies kickerStability has 0.30 weight in stability score", () => {
      const pureKickerStability: SpecialTeamsProfile = {
        returnThreat: 0.0,
        returnLiability: 0.0,
        kickerStability: 1.0,
        punterStability: 0.0,
        blockAndMuffRisk: 0.0,
        coverageDiscipline: 0.0,
      };

      const zeroProfile: SpecialTeamsProfile = {
        returnThreat: 0.0,
        returnLiability: 0.0,
        kickerStability: 0.0,
        punterStability: 0.0,
        blockAndMuffRisk: 0.0,
        coverageDiscipline: 0.0,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: pureKickerStability,
        dog: zeroProfile,
      });

      // Pure kickerStability (1.0) should produce stability score = 0.30
      // With zero chaos, net chaos index should be -0.30
      expect(result.favoriteChaosIndex).toBeCloseTo(-0.30, 2);
    });

    it("12. Verifies returnLiability appears in both formulas with correct signs", () => {
      const highReturnLiability: SpecialTeamsProfile = {
        returnThreat: 0.0,
        returnLiability: 1.0,
        kickerStability: 0.0,
        punterStability: 0.0,
        blockAndMuffRisk: 0.0,
        coverageDiscipline: 0.0,
      };

      const zeroProfile: SpecialTeamsProfile = {
        returnThreat: 0.0,
        returnLiability: 0.0,
        kickerStability: 0.0,
        punterStability: 0.0,
        blockAndMuffRisk: 0.0,
        coverageDiscipline: 0.0,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: zeroProfile,
        dog: highReturnLiability,
      });

      // returnLiability (1.0): chaos = +0.20, stability = -0.20
      // Net chaos index = 0.20 - (-0.20) = 0.40
      expect(result.dogChaosIndex).toBeCloseTo(0.40, 2);
    });
  });

  describe("Integration scenarios", () => {
    it("13. Real-world scenario: Elite return team (Chiefs-type) vs disciplined coverage (Ravens-type)", () => {
      const eliteReturnTeam: SpecialTeamsProfile = {
        returnThreat: 0.90,        // Mecole Hardman, elite return game
        returnLiability: 0.45,     // Decent coverage
        kickerStability: 0.85,     // Harrison Butker
        punterStability: 0.75,
        blockAndMuffRisk: 0.25,
        coverageDiscipline: 0.70,
      };

      const disciplinedCoverage: SpecialTeamsProfile = {
        returnThreat: 0.50,
        returnLiability: 0.25,     // Elite coverage unit
        kickerStability: 0.90,     // Justin Tucker
        punterStability: 0.85,
        blockAndMuffRisk: 0.15,
        coverageDiscipline: 0.90,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: disciplinedCoverage,
        dog: eliteReturnTeam,
      });

      // Dog has elite return threat, favorite has elite stability
      // Should produce positive volatilityForDog but moderated by favorite's discipline
      expect(result.volatilityForDog).toBeGreaterThan(0);
      expect(result.reasons.length).toBeGreaterThan(0);
    });

    it("14. Real-world scenario: Chaotic special teams (Jets-type) vs another chaotic unit", () => {
      const chaoticTeam: SpecialTeamsProfile = {
        returnThreat: 0.65,
        returnLiability: 0.70,     // Bad coverage
        kickerStability: 0.50,     // Inconsistent kicker
        punterStability: 0.60,
        blockAndMuffRisk: 0.60,    // High risk of mistakes
        coverageDiscipline: 0.40,
      };

      const result = computeSpecialTeamsVolatility({
        favorite: chaoticTeam,
        dog: chaoticTeam,
      });

      // Both chaotic → near-zero volatilityForDog
      // But both should have high positive chaos indices
      expect(result.favoriteChaosIndex).toBeGreaterThan(0);
      expect(result.dogChaosIndex).toBeGreaterThan(0);
      expect(Math.abs(result.volatilityForDog)).toBeLessThan(0.05);
    });
  });
});
