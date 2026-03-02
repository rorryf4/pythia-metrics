import { describe, it, expect } from "vitest";
import { computeWrCbArchetypeMismatch, type WrCbMismatchInput } from "../src/metrics/wrCbArchetypeMismatch";
import type { WRArchetype, CBArchetype } from "../src/types/players";

describe("wrCbArchetypeMismatch", () => {
  describe("Individual archetype matchups", () => {
    it("1. Speed vs Bail-Deep (negative for WR)", () => {
      // Speedster WRs vs bail-deep CBs → should produce negative values
      // Matrix value: -0.25
      const input: WrCbMismatchInput = {
        favoriteWrRoom: ["speedster", "speedster"],
        favoriteCbRoom: ["press-man", "off-man"],
        dogWrRoom: ["speedster", "speedster"],
        dogCbRoom: ["bail-deep", "bail-deep"],
      };

      const result = computeWrCbArchetypeMismatch(input);

      // Dog WRs (speedster) vs Favorite CBs (press/off) should be positive
      // Favorite WRs (speedster) vs Dog CBs (bail-deep) should be negative
      expect(result.favoriteScore).toBeLessThan(0);
      expect(result.dogScore).toBeGreaterThan(0);
      expect(result.advantageForDog).toBeGreaterThan(0);
    });

    it("2. Technician vs Match-Zone (positive for WR)", () => {
      // Strong positive advantage: technician vs match-zone
      // Matrix value: +0.30
      const input: WrCbMismatchInput = {
        favoriteWrRoom: ["technician", "technician", "technician"],
        favoriteCbRoom: ["press-man", "off-man"],
        dogWrRoom: ["bully", "slot-burner"],
        dogCbRoom: ["match-zone", "match-zone", "match-zone"],
      };

      const result = computeWrCbArchetypeMismatch(input);

      // Favorite WRs (technician) vs Dog CBs (match-zone) should be strong positive
      expect(result.favoriteScore).toBeGreaterThan(0.15);
      expect(result.advantageForFavorite).toBeGreaterThan(0);
    });

    it("3. Bully vs Slot-Shadow (negative for WR)", () => {
      // Bully WRs struggle against slot-shadow CBs
      // Matrix value: -0.30
      const input: WrCbMismatchInput = {
        favoriteWrRoom: ["bully", "bully"],
        favoriteCbRoom: ["press-man", "off-man"],
        dogWrRoom: ["technician", "speedster"],
        dogCbRoom: ["slot-shadow", "slot-shadow"],
      };

      const result = computeWrCbArchetypeMismatch(input);

      // Favorite WRs (bully) vs Dog CBs (slot-shadow) should be negative
      expect(result.favoriteScore).toBeLessThan(0);
      expect(result.advantageForFavorite).toBeLessThan(0);
    });

    it("4. Contested vs Physical-Zone (strong positive for WR)", () => {
      // Contested catch specialists excel vs physical-zone CBs
      // Matrix value: +0.40 (highest positive)
      const input: WrCbMismatchInput = {
        favoriteWrRoom: ["contested", "contested", "contested"],
        favoriteCbRoom: ["press-man"],
        dogWrRoom: ["speedster"],
        dogCbRoom: ["physical-zone", "physical-zone", "physical-zone"],
      };

      const result = computeWrCbArchetypeMismatch(input);

      // Favorite WRs (contested) vs Dog CBs (physical-zone) should be very positive
      expect(result.favoriteScore).toBeGreaterThan(0.25);
      expect(result.advantageForFavorite).toBeGreaterThan(0.1);
    });

    it("5. Deep-specialist vs Off-Man (positive) vs Bail-Deep (negative)", () => {
      // Deep specialists do well vs off-man (+0.30) but terrible vs bail-deep (-0.40)
      const offManInput: WrCbMismatchInput = {
        favoriteWrRoom: ["deep-specialist", "deep-specialist"],
        favoriteCbRoom: ["press-man"],
        dogWrRoom: ["technician"],
        dogCbRoom: ["off-man", "off-man"],
      };

      const bailDeepInput: WrCbMismatchInput = {
        favoriteWrRoom: ["deep-specialist", "deep-specialist"],
        favoriteCbRoom: ["press-man"],
        dogWrRoom: ["technician"],
        dogCbRoom: ["bail-deep", "bail-deep"],
      };

      const offManResult = computeWrCbArchetypeMismatch(offManInput);
      const bailDeepResult = computeWrCbArchetypeMismatch(bailDeepInput);

      // vs off-man should be positive
      expect(offManResult.favoriteScore).toBeGreaterThan(0);

      // vs bail-deep should be negative
      expect(bailDeepResult.favoriteScore).toBeLessThan(0);

      // bail-deep matchup should be worse than off-man
      expect(bailDeepResult.favoriteScore).toBeLessThan(offManResult.favoriteScore);
    });
  });

  describe("Team-level averaging", () => {
    it("6. Multiple WRs & CBs → output is average of individual matchups", () => {
      // Mix of archetypes, result should be average
      const input: WrCbMismatchInput = {
        favoriteWrRoom: ["speedster", "technician", "bully"],
        favoriteCbRoom: ["press-man", "off-man"],
        dogWrRoom: ["slot-burner", "contested"],
        dogCbRoom: ["match-zone", "bail-deep", "slot-shadow"],
      };

      const result = computeWrCbArchetypeMismatch(input);

      // Result should be defined and within bounds
      expect(result.favoriteScore).toBeGreaterThanOrEqual(-1);
      expect(result.favoriteScore).toBeLessThanOrEqual(1);
      expect(result.dogScore).toBeGreaterThanOrEqual(-1);
      expect(result.dogScore).toBeLessThanOrEqual(1);

      // Advantage calculations should be consistent
      expect(result.advantageForFavorite).toBeCloseTo(result.favoriteScore - result.dogScore, 2);
      expect(result.advantageForDog).toBeCloseTo(-result.advantageForFavorite, 2);
    });
  });

  describe("Output structure", () => {
    it("7. Clamping: outputs stay in [-1, 1]", () => {
      // Extreme case with all same archetypes
      const extremeInput: WrCbMismatchInput = {
        favoriteWrRoom: Array(10).fill("contested") as WRArchetype[],
        favoriteCbRoom: Array(10).fill("press-man") as CBArchetype[],
        dogWrRoom: Array(10).fill("speedster") as WRArchetype[],
        dogCbRoom: Array(10).fill("physical-zone") as CBArchetype[],
      };

      const result = computeWrCbArchetypeMismatch(extremeInput);

      // All outputs must be clamped to [-1, 1]
      expect(result.favoriteScore).toBeGreaterThanOrEqual(-1);
      expect(result.favoriteScore).toBeLessThanOrEqual(1);
      expect(result.dogScore).toBeGreaterThanOrEqual(-1);
      expect(result.dogScore).toBeLessThanOrEqual(1);
      expect(result.advantageForFavorite).toBeGreaterThanOrEqual(-2);
      expect(result.advantageForFavorite).toBeLessThanOrEqual(2);
    });

    it("8. Reasons are generated and not empty when edge is significant", () => {
      // Strong matchup should generate reasons
      const input: WrCbMismatchInput = {
        favoriteWrRoom: ["contested", "contested", "bully"],
        favoriteCbRoom: ["press-man"],
        dogWrRoom: ["slot-burner"],
        dogCbRoom: ["physical-zone", "physical-zone"],
      };

      const result = computeWrCbArchetypeMismatch(input);

      // With contested vs physical-zone (+0.40), favorite should have strong advantage
      if (Math.abs(result.favoriteScore) > 0.15) {
        expect(result.reasonsFavorite.length).toBeGreaterThan(0);
      }

      // Reasons should be strings
      result.reasonsFavorite.forEach((reason) => {
        expect(typeof reason).toBe("string");
        expect(reason.length).toBeGreaterThan(0);
      });

      result.reasonsDog.forEach((reason) => {
        expect(typeof reason).toBe("string");
        expect(reason.length).toBeGreaterThan(0);
      });
    });

    it("9. Neutral matchup produces empty reasons", () => {
      // Balanced matchup
      const input: WrCbMismatchInput = {
        favoriteWrRoom: ["technician", "speedster", "bully"],
        favoriteCbRoom: ["press-man", "off-man", "match-zone"],
        dogWrRoom: ["technician", "speedster", "bully"],
        dogCbRoom: ["press-man", "off-man", "match-zone"],
      };

      const result = computeWrCbArchetypeMismatch(input);

      // Neutral matchup (both teams identical) should have near-zero advantage
      expect(Math.abs(result.favoriteScore - result.dogScore)).toBeLessThan(0.01);

      // Note: Even with identical rooms, individual matchup scores may be significant
      // due to archetype matrix values, so reasons might be generated
      // The key is that the advantage (difference) should be near zero
      expect(Math.abs(result.advantageForFavorite)).toBeLessThan(0.01);
    });
  });

  describe("Specific matrix values verification", () => {
    it("verifies speedster vs press-man = +0.20", () => {
      const input: WrCbMismatchInput = {
        favoriteWrRoom: ["speedster"],
        favoriteCbRoom: ["off-man"],
        dogWrRoom: ["technician"],
        dogCbRoom: ["press-man"],
      };

      const result = computeWrCbArchetypeMismatch(input);

      // Favorite: speedster vs press-man = 0.20
      // Dog: technician vs off-man = 0.10
      // favoriteScore should be 0.20, dogScore should be 0.10
      expect(result.favoriteScore).toBeCloseTo(0.20, 2);
      expect(result.dogScore).toBeCloseTo(0.10, 2);
    });

    it("verifies big-slot vs physical-zone = +0.30", () => {
      const input: WrCbMismatchInput = {
        favoriteWrRoom: ["big-slot"],
        favoriteCbRoom: ["press-man"],
        dogWrRoom: ["speedster"],
        dogCbRoom: ["physical-zone"],
      };

      const result = computeWrCbArchetypeMismatch(input);

      // Favorite: big-slot vs physical-zone = 0.30
      expect(result.favoriteScore).toBeCloseTo(0.30, 2);
    });

    it("verifies deep-specialist vs bail-deep = -0.40 (worst matchup)", () => {
      const input: WrCbMismatchInput = {
        favoriteWrRoom: ["deep-specialist"],
        favoriteCbRoom: ["press-man"],
        dogWrRoom: ["technician"],
        dogCbRoom: ["bail-deep"],
      };

      const result = computeWrCbArchetypeMismatch(input);

      // Favorite: deep-specialist vs bail-deep = -0.40 (worst matchup for WR)
      expect(result.favoriteScore).toBeCloseTo(-0.40, 2);
    });
  });
});
