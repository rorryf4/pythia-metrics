import { describe, it, expect } from "vitest";
import { computeRefImpactForSide, computeRefMatchups } from "../src/metrics/refsMatchups";
import type { TeamPenaltyProfile, RefCrewProfile, GameInput } from "../src/types/game";

// Helper to create penalty profile
function createPenalties(
  discipline: number,
  dbPhysicality: number,
  olHoldingTendency: number,
  passRushViolence: number
): TeamPenaltyProfile {
  return { discipline, dbPhysicality, olHoldingTendency, passRushViolence };
}

// Helper to create ref crew profile
function createRefCrew(
  overallFlagRate: number,
  dpiBias: number,
  defHoldBias: number,
  offHoldBias: number,
  roughnessStrictness: number,
  homeBias: number
): RefCrewProfile {
  return {
    overallFlagRate,
    dpiBias,
    defHoldBias,
    offHoldBias,
    roughnessStrictness,
    homeBias,
  };
}

describe("refsMatchups", () => {
  describe("computeRefImpactForSide", () => {
    it("undisciplined, physical team with flag-happy crew should get negative score", () => {
      const penalties = createPenalties(0.3, 0.8, 0.7, 0.7); // low discipline, high physicality
      const crew = createRefCrew(0.8, 0.8, 0.7, 0.6, 0.7, 0); // flag-happy crew
      const score = computeRefImpactForSide(penalties, crew, false);

      // Should be clearly negative due to penalty pain
      expect(score).toBeLessThan(-0.2);
      expect(score).toBeGreaterThanOrEqual(-1);
    });

    it("disciplined, less physical team with flag-happy crew should be closer to neutral", () => {
      const penalties = createPenalties(0.8, 0.3, 0.3, 0.2); // high discipline, low physicality
      const crew = createRefCrew(0.8, 0.8, 0.7, 0.6, 0.7, 0); // flag-happy crew
      const score = computeRefImpactForSide(penalties, crew, false);

      // Should be closer to neutral or slightly negative
      expect(score).toBeGreaterThan(-0.3);
      expect(score).toBeLessThan(0.2);
    });

    it("positive homeBias should boost home score", () => {
      const penalties = createPenalties(0.6, 0.5, 0.5, 0.5);
      const crew = createRefCrew(0.5, 0.5, 0.5, 0.5, 0.5, 0.3); // strong home bias

      const homeScore = computeRefImpactForSide(penalties, crew, true);
      const awayScore = computeRefImpactForSide(penalties, crew, false);

      // Home should be higher than away
      expect(homeScore).toBeGreaterThan(awayScore);
      expect(homeScore - awayScore).toBeCloseTo(0.3 * 2 * 1.3, 1); // homeBias diff * SCALE
    });

    it("should clamp extreme values to [-1, 1]", () => {
      const penalties = createPenalties(0.0, 1.0, 1.0, 1.0); // extreme penalties
      const crew = createRefCrew(1.0, 1.0, 1.0, 1.0, 1.0, 0.5); // extreme crew

      const score = computeRefImpactForSide(penalties, crew, true);

      expect(score).toBeGreaterThanOrEqual(-1);
      expect(score).toBeLessThanOrEqual(1);
    });

    it("neutral crew and neutral penalties should produce reasonable score", () => {
      const penalties = createPenalties(0.5, 0.5, 0.5, 0.5);
      const crew = createRefCrew(0.5, 0.5, 0.5, 0.5, 0.5, 0); // all neutral

      const score = computeRefImpactForSide(penalties, crew, false);

      // Should be within reasonable bounds (some penalty pain from average discipline)
      expect(Math.abs(score)).toBeLessThan(0.5);
    });

    it("high DB physicality with high DPI bias should hurt team", () => {
      const penalties = createPenalties(0.6, 0.9, 0.4, 0.4); // very physical DBs
      const crew = createRefCrew(0.6, 0.9, 0.8, 0.5, 0.5, 0); // calls lots of DPI

      const score = computeRefImpactForSide(penalties, crew, false);

      // DB impact should cause negative score
      expect(score).toBeLessThan(0);
    });

    it("high OL holding tendency with strict holding crew should hurt team", () => {
      const penalties = createPenalties(0.6, 0.4, 0.85, 0.4); // OL holds a lot
      const crew = createRefCrew(0.6, 0.5, 0.5, 0.9, 0.5, 0); // strict on OL holding

      const score = computeRefImpactForSide(penalties, crew, false);

      // OL holding impact should cause negative score
      expect(score).toBeLessThan(0);
    });
  });

  describe("computeRefMatchups integration", () => {
    it("should compute matchups for both teams", () => {
      const mockGame = {
        homeTeam: {
          penalties: createPenalties(0.7, 0.5, 0.5, 0.5),
        },
        awayTeam: {
          penalties: createPenalties(0.5, 0.7, 0.6, 0.6),
        },
        refs: {
          crew: createRefCrew(0.6, 0.6, 0.5, 0.5, 0.5, 0.15),
        },
      } as GameInput;

      const result = computeRefMatchups(mockGame);

      expect(result).toHaveProperty("homeRefsScore");
      expect(result).toHaveProperty("awayRefsScore");
      expect(typeof result.homeRefsScore).toBe("number");
      expect(typeof result.awayRefsScore).toBe("number");
      expect(result.homeRefsScore).toBeGreaterThan(-1);
      expect(result.homeRefsScore).toBeLessThan(1);
      expect(result.awayRefsScore).toBeGreaterThan(-1);
      expect(result.awayRefsScore).toBeLessThan(1);

      // Home should benefit from home bias
      expect(result.homeRefsScore).toBeGreaterThan(result.awayRefsScore);
    });

    it("should handle asymmetric penalty profiles correctly", () => {
      const mockGame = {
        homeTeam: {
          penalties: createPenalties(0.8, 0.3, 0.3, 0.3), // very disciplined
        },
        awayTeam: {
          penalties: createPenalties(0.4, 0.8, 0.7, 0.7), // undisciplined, physical
        },
        refs: {
          crew: createRefCrew(0.75, 0.75, 0.7, 0.65, 0.65, 0), // flag-happy, no home bias
        },
      } as GameInput;

      const result = computeRefMatchups(mockGame);

      // Home (disciplined) should have better score than away (undisciplined)
      expect(result.homeRefsScore).toBeGreaterThan(result.awayRefsScore);

      // Away team should be clearly penalized
      expect(result.awayRefsScore).toBeLessThan(-0.1);
    });
  });
});
