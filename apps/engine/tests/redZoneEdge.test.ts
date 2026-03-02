import { describe, it, expect } from "vitest";
import { computeRedZoneEdgeForGame, type RedZoneEdgeResult } from "../src/metrics/redZoneEdge";
import type { RedZoneOffenseProfile, RedZoneDefenseProfile } from "../src/types/game";

describe("redZoneEdge", () => {
  describe("Offensive advantages", () => {
    it("1. Strong favorite RZ offense vs weak dog RZ defense → favoriteScore clearly positive", () => {
      const strongOffense: RedZoneOffenseProfile = {
        runPush: 0.85,
        condensedWrValue: 0.80,
        teUtility: 0.75,
        discipline: 0.85,
      };

      const weakDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.30,
        rzPassContest: 0.35,
        compressionSkill: 0.40,
        stopRate: 0.35,
      };

      const neutralOffense: RedZoneOffenseProfile = {
        runPush: 0.5,
        condensedWrValue: 0.5,
        teUtility: 0.5,
        discipline: 0.75,
      };

      const neutralDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.5,
        rzPassContest: 0.5,
        compressionSkill: 0.5,
        stopRate: 0.5,
      };

      const result = computeRedZoneEdgeForGame({
        favoriteOffense: strongOffense,
        favoriteDefense: neutralDefense,
        dogOffense: neutralOffense,
        dogDefense: weakDefense,
      });

      // Strong favorite offense vs weak dog defense should produce strong positive favoriteScore
      expect(result.favoriteScore).toBeGreaterThan(0.20);
      expect(result.advantageForFavorite).toBeGreaterThan(0);
      expect(result.reasonsFavorite.length).toBeGreaterThan(0);
    });

    it("2. Strong dog RZ offense vs weak favorite RZ defense → dogScore clearly positive", () => {
      const weakDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.25,
        rzPassContest: 0.30,
        compressionSkill: 0.35,
        stopRate: 0.30,
      };

      const strongOffense: RedZoneOffenseProfile = {
        runPush: 0.90,
        condensedWrValue: 0.85,
        teUtility: 0.80,
        discipline: 0.90,
      };

      const neutralOffense: RedZoneOffenseProfile = {
        runPush: 0.5,
        condensedWrValue: 0.5,
        teUtility: 0.5,
        discipline: 0.75,
      };

      const neutralDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.5,
        rzPassContest: 0.5,
        compressionSkill: 0.5,
        stopRate: 0.5,
      };

      const result = computeRedZoneEdgeForGame({
        favoriteOffense: neutralOffense,
        favoriteDefense: weakDefense,
        dogOffense: strongOffense,
        dogDefense: neutralDefense,
      });

      // Strong dog offense vs weak favorite defense should produce strong positive dogScore
      expect(result.dogScore).toBeGreaterThan(0.25);
      expect(result.advantageForDog).toBeGreaterThan(0);
      expect(result.reasonsDog.length).toBeGreaterThan(0);
    });

    it("3. Elite TE-heavy favorite offense → high teUtility produces reasons", () => {
      const teHeavyOffense: RedZoneOffenseProfile = {
        runPush: 0.60,
        condensedWrValue: 0.65,
        teUtility: 0.85, // Elite TE usage
        discipline: 0.80,
      };

      const averageDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.50,
        rzPassContest: 0.45,
        compressionSkill: 0.50,
        stopRate: 0.50,
      };

      const neutralOffense: RedZoneOffenseProfile = {
        runPush: 0.5,
        condensedWrValue: 0.5,
        teUtility: 0.5,
        discipline: 0.75,
      };

      const neutralDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.5,
        rzPassContest: 0.5,
        compressionSkill: 0.5,
        stopRate: 0.5,
      };

      const result = computeRedZoneEdgeForGame({
        favoriteOffense: teHeavyOffense,
        favoriteDefense: neutralDefense,
        dogOffense: neutralOffense,
        dogDefense: averageDefense,
      });

      // Should produce positive edge and reasons mentioning TE reliability
      expect(result.favoriteScore).toBeGreaterThan(0);
      expect(result.reasonsFavorite.some(r => r.toLowerCase().includes("te"))).toBe(true);
    });
  });

  describe("Defensive advantages", () => {
    it("4. Elite favorite RZ defense vs weak dog RZ offense → negative dogScore", () => {
      const eliteDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.90,
        rzPassContest: 0.85,
        compressionSkill: 0.85,
        stopRate: 0.90,
      };

      const weakOffense: RedZoneOffenseProfile = {
        runPush: 0.30,
        condensedWrValue: 0.35,
        teUtility: 0.30,
        discipline: 0.60,
      };

      const neutralOffense: RedZoneOffenseProfile = {
        runPush: 0.5,
        condensedWrValue: 0.5,
        teUtility: 0.5,
        discipline: 0.75,
      };

      const neutralDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.5,
        rzPassContest: 0.5,
        compressionSkill: 0.5,
        stopRate: 0.5,
      };

      const result = computeRedZoneEdgeForGame({
        favoriteOffense: neutralOffense,
        favoriteDefense: eliteDefense,
        dogOffense: weakOffense,
        dogDefense: neutralDefense,
      });

      // Dog offense vs elite favorite defense should produce negative dogScore
      expect(result.dogScore).toBeLessThan(0);
      expect(result.advantageForFavorite).toBeGreaterThan(0);
    });

    it("5. Penalty-undisciplined favorite offense lowers offense score", () => {
      const disciplinedOffense: RedZoneOffenseProfile = {
        runPush: 0.70,
        condensedWrValue: 0.70,
        teUtility: 0.70,
        discipline: 0.90, // Very disciplined
      };

      const undisciplinedOffense: RedZoneOffenseProfile = {
        runPush: 0.70,
        condensedWrValue: 0.70,
        teUtility: 0.70,
        discipline: 0.30, // Very undisciplined
      };

      const neutralDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.5,
        rzPassContest: 0.5,
        compressionSkill: 0.5,
        stopRate: 0.5,
      };

      const disciplinedResult = computeRedZoneEdgeForGame({
        favoriteOffense: disciplinedOffense,
        favoriteDefense: neutralDefense,
        dogOffense: disciplinedOffense,
        dogDefense: neutralDefense,
      });

      const undisciplinedResult = computeRedZoneEdgeForGame({
        favoriteOffense: undisciplinedOffense,
        favoriteDefense: neutralDefense,
        dogOffense: disciplinedOffense,
        dogDefense: neutralDefense,
      });

      // Undisciplined offense should have lower score than disciplined
      expect(undisciplinedResult.favoriteScore).toBeLessThan(disciplinedResult.favoriteScore);
      expect(undisciplinedResult.advantageForFavorite).toBeLessThan(0);
    });
  });

  describe("Output structure and bounds", () => {
    it("6. Clamping behavior → scores never exceed [-1, 1]", () => {
      const extremeOffense: RedZoneOffenseProfile = {
        runPush: 1.0,
        condensedWrValue: 1.0,
        teUtility: 1.0,
        discipline: 1.0,
      };

      const extremeDefense: RedZoneDefenseProfile = {
        gapIntegrity: 1.0,
        rzPassContest: 1.0,
        compressionSkill: 1.0,
        stopRate: 1.0,
      };

      const terribleOffense: RedZoneOffenseProfile = {
        runPush: 0.0,
        condensedWrValue: 0.0,
        teUtility: 0.0,
        discipline: 0.0,
      };

      const terribleDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.0,
        rzPassContest: 0.0,
        compressionSkill: 0.0,
        stopRate: 0.0,
      };

      const extremeResult = computeRedZoneEdgeForGame({
        favoriteOffense: extremeOffense,
        favoriteDefense: extremeDefense,
        dogOffense: terribleOffense,
        dogDefense: terribleDefense,
      });

      // All scores must be clamped to [-1, 1]
      expect(extremeResult.favoriteScore).toBeGreaterThanOrEqual(-1);
      expect(extremeResult.favoriteScore).toBeLessThanOrEqual(1);
      expect(extremeResult.dogScore).toBeGreaterThanOrEqual(-1);
      expect(extremeResult.dogScore).toBeLessThanOrEqual(1);
      expect(extremeResult.advantageForFavorite).toBeGreaterThanOrEqual(-2);
      expect(extremeResult.advantageForFavorite).toBeLessThanOrEqual(2);
    });

    it("7. Reasons present when meaningful gaps exist (≥ 0.10)", () => {
      const goodOffense: RedZoneOffenseProfile = {
        runPush: 0.75,
        condensedWrValue: 0.75,
        teUtility: 0.75,
        discipline: 0.85,
      };

      const poorDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.40,
        rzPassContest: 0.40,
        compressionSkill: 0.40,
        stopRate: 0.40,
      };

      const neutralOffense: RedZoneOffenseProfile = {
        runPush: 0.5,
        condensedWrValue: 0.5,
        teUtility: 0.5,
        discipline: 0.75,
      };

      const neutralDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.5,
        rzPassContest: 0.5,
        compressionSkill: 0.5,
        stopRate: 0.5,
      };

      const result = computeRedZoneEdgeForGame({
        favoriteOffense: goodOffense,
        favoriteDefense: neutralDefense,
        dogOffense: neutralOffense,
        dogDefense: poorDefense,
      });

      // With meaningful gap, should generate 2-3 reasons
      expect(result.reasonsFavorite.length).toBeGreaterThan(0);
      expect(result.reasonsFavorite.length).toBeLessThanOrEqual(3);

      // Reasons should be strings
      result.reasonsFavorite.forEach(reason => {
        expect(typeof reason).toBe("string");
        expect(reason.length).toBeGreaterThan(0);
      });
    });

    it("8. Neutral matchup produces near-zero advantage", () => {
      const neutralOffense: RedZoneOffenseProfile = {
        runPush: 0.5,
        condensedWrValue: 0.5,
        teUtility: 0.5,
        discipline: 0.75,
      };

      const neutralDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.5,
        rzPassContest: 0.5,
        compressionSkill: 0.5,
        stopRate: 0.5,
      };

      const result = computeRedZoneEdgeForGame({
        favoriteOffense: neutralOffense,
        favoriteDefense: neutralDefense,
        dogOffense: neutralOffense,
        dogDefense: neutralDefense,
      });

      // Neutral vs neutral should produce equal scores
      expect(Math.abs(result.favoriteScore - result.dogScore)).toBeLessThan(0.01);
      expect(Math.abs(result.advantageForFavorite)).toBeLessThan(0.01);
      expect(Math.abs(result.advantageForDog)).toBeLessThan(0.01);
    });

    it("9. Advantage calculations are consistent", () => {
      const result = computeRedZoneEdgeForGame({
        favoriteOffense: {
          runPush: 0.7,
          condensedWrValue: 0.6,
          teUtility: 0.6,
          discipline: 0.8,
        },
        favoriteDefense: {
          gapIntegrity: 0.5,
          rzPassContest: 0.5,
          compressionSkill: 0.5,
          stopRate: 0.5,
        },
        dogOffense: {
          runPush: 0.5,
          condensedWrValue: 0.5,
          teUtility: 0.5,
          discipline: 0.75,
        },
        dogDefense: {
          gapIntegrity: 0.4,
          rzPassContest: 0.4,
          compressionSkill: 0.4,
          stopRate: 0.4,
        },
      });

      // Advantage calculations must be consistent
      expect(result.advantageForFavorite).toBeCloseTo(result.favoriteScore - result.dogScore, 5);
      expect(result.advantageForDog).toBeCloseTo(-result.advantageForFavorite, 5);
      expect(result.advantageForDog).toBeCloseTo(result.dogScore - result.favoriteScore, 5);
    });
  });

  describe("Weighted scoring verification", () => {
    it("10. Verifies runPush has 0.35 weight in offense score", () => {
      const highRunPush: RedZoneOffenseProfile = {
        runPush: 1.0,
        condensedWrValue: 0.0,
        teUtility: 0.0,
        discipline: 0.0,
      };

      const neutralDefense: RedZoneDefenseProfile = {
        gapIntegrity: 0.0,
        rzPassContest: 0.0,
        compressionSkill: 0.0,
        stopRate: 0.0,
      };

      const result = computeRedZoneEdgeForGame({
        favoriteOffense: highRunPush,
        favoriteDefense: neutralDefense,
        dogOffense: { runPush: 0, condensedWrValue: 0, teUtility: 0, discipline: 0 },
        dogDefense: neutralDefense,
      });

      // Pure runPush (1.0) vs no defense should be close to 0.35 (the weight)
      expect(result.favoriteScore).toBeCloseTo(0.35, 2);
    });

    it("11. Verifies gapIntegrity has 0.35 weight in defense score", () => {
      const neutralOffense: RedZoneOffenseProfile = {
        runPush: 0.0,
        condensedWrValue: 0.0,
        teUtility: 0.0,
        discipline: 0.0,
      };

      const highGapIntegrity: RedZoneDefenseProfile = {
        gapIntegrity: 1.0,
        rzPassContest: 0.0,
        compressionSkill: 0.0,
        stopRate: 0.0,
      };

      const result = computeRedZoneEdgeForGame({
        favoriteOffense: neutralOffense,
        favoriteDefense: { gapIntegrity: 0, rzPassContest: 0, compressionSkill: 0, stopRate: 0 },
        dogOffense: neutralOffense,
        dogDefense: highGapIntegrity,
      });

      // Pure gapIntegrity (1.0) should reduce favoriteScore by ~0.35
      expect(result.favoriteScore).toBeCloseTo(-0.35, 2);
    });
  });
});
