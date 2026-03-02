import { describe, it, expect } from "vitest";
import {
  computeMomentumForSide,
  computeMomentumMatchups,
  computeMomentumEdgeForDog,
} from "../src/metrics/momentumMatchups";
import type {
  TeamInput,
  TeamScriptProfile,
  GameContextInput,
  MomentumInput,
} from "../src/types/game";

// Helper to create momentum profile
function createMomentum(
  momentumForm: number,
  pressureHandling: number,
  collapseRisk: number,
  slowStartRisk: number
): MomentumInput {
  return { momentumForm, pressureHandling, collapseRisk, slowStartRisk };
}

// Helper to create script profile
function createScript(
  runLean: number,
  pace: number,
  protectLeadTendency: number,
  comebackTendency: number
): TeamScriptProfile {
  return { runLean, pace, protectLeadTendency, comebackTendency };
}

// Helper to create minimal team
function createTeam(momentum: MomentumInput): TeamInput {
  return {
    teamId: "TEST",
    name: "Test Team",
    momentum,
  } as TeamInput;
}

// Helper to create context
function createContext(spread: number, totalPoints: number): GameContextInput {
  return { spread, totalPoints };
}

describe("momentumMatchups", () => {
  describe("computeMomentumForSide", () => {
    it("hot favorite with good pressure handling in tight game should score well", () => {
      const team = createTeam(
        createMomentum(0.7, 0.8, 0.2, 0.15) // hot, handles pressure, low collapse, low slow start
      );
      const script = createScript(0.5, 0.5, 0.75, 0.3); // strong protect lead tendency
      const context = createContext(-3.5, 48); // tight spread = high pressure
      const isFavorite = true;

      const result = computeMomentumForSide(team, script, context, isFavorite);

      // Should be positive: hot momentum + good pressure handling + script fit
      expect(result).toBeGreaterThan(0);
      expect(result).toBeLessThanOrEqual(1);
    });

    it("cold favorite with collapse risk in blowout should score poorly", () => {
      const team = createTeam(
        createMomentum(-0.6, 0.3, 0.8, 0.4) // cold, poor pressure handling, high collapse, moderate slow start
      );
      const script = createScript(0.5, 0.5, 0.4, 0.6); // poor script fit for favorite (prefers comeback)
      const context = createContext(-14, 45); // blowout spread = low pressure
      const isFavorite = true;

      const result = computeMomentumForSide(team, script, context, isFavorite);

      // Should be negative: cold + collapse risk + poor script fit
      expect(result).toBeLessThan(0);
      expect(result).toBeGreaterThanOrEqual(-1);
    });

    it("hot underdog with comeback ability in tight game should score well", () => {
      const team = createTeam(
        createMomentum(0.6, 0.7, 0.25, 0.3) // hot, good pressure handling, low collapse
      );
      const script = createScript(0.4, 0.6, 0.3, 0.85); // strong comeback tendency
      const context = createContext(-3.0, 50); // tight spread = high pressure
      const isFavorite = false;

      const result = computeMomentumForSide(team, script, context, isFavorite);

      // Should be positive: hot + pressure handling + comeback script fit
      expect(result).toBeGreaterThan(0);
      expect(result).toBeLessThanOrEqual(1);
    });

    it("favorite with high slow start risk should be penalized more in tight games", () => {
      const team = createTeam(
        createMomentum(0.0, 0.5, 0.5, 0.8) // neutral form, high slow start risk
      );
      const script = createScript(0.5, 0.5, 0.5, 0.5); // neutral script
      const tightContext = createContext(-2.5, 45); // tight game
      const blowoutContext = createContext(-14, 45); // blowout

      const tightResult = computeMomentumForSide(team, script, tightContext, true);
      const blowoutResult = computeMomentumForSide(team, script, blowoutContext, true);

      // The slow start penalty is 0.3 * slowStartRisk * (0.5 + 0.5 * pressureIndex)
      // In tight games, pressureIndex is higher, so penalty is larger (more negative impact)
      // Since we're subtracting the penalty, a larger penalty means lower final score
      expect(tightResult).toBeLessThan(blowoutResult);
    });

    it("underdog should not be penalized for slow start risk", () => {
      const team = createTeam(
        createMomentum(0.5, 0.6, 0.3, 0.9) // high slow start risk
      );
      const script = createScript(0.4, 0.6, 0.3, 0.8);
      const context = createContext(-7, 48);

      const dogResult = computeMomentumForSide(team, script, context, false);

      // Result shouldn't be heavily penalized since slow start only hits favorites
      expect(dogResult).toBeGreaterThanOrEqual(-1);
      expect(dogResult).toBeLessThanOrEqual(1);
    });

    it("pressure index should scale with spread tightness", () => {
      const team = createTeam(
        createMomentum(0.0, 0.9, 0.1, 0.2) // neutral form, excellent pressure handling
      );
      const script = createScript(0.5, 0.5, 0.5, 0.5);

      const pickEmContext = createContext(-0.5, 45); // pick 'em = max pressure
      const blowoutContext = createContext(-21, 45); // huge spread = min pressure

      const pickEmResult = computeMomentumForSide(team, script, pickEmContext, true);
      const blowoutResult = computeMomentumForSide(team, script, blowoutContext, true);

      // Pick 'em should benefit more from pressure handling
      expect(pickEmResult).toBeGreaterThan(blowoutResult);
    });

    it("script fit should favor protect lead for favorites", () => {
      const team = createTeam(
        createMomentum(0.0, 0.5, 0.5, 0.3) // neutral everything
      );
      const protectScript = createScript(0.6, 0.4, 0.9, 0.2); // strong protect lead
      const comebackScript = createScript(0.4, 0.6, 0.2, 0.9); // strong comeback
      const context = createContext(-7, 48);

      const protectResult = computeMomentumForSide(team, protectScript, context, true);
      const comebackResult = computeMomentumForSide(team, comebackScript, context, true);

      // Favorite should prefer protect lead tendency
      expect(protectResult).toBeGreaterThan(comebackResult);
    });

    it("script fit should favor comeback tendency for underdogs", () => {
      const team = createTeam(
        createMomentum(0.0, 0.5, 0.5, 0.3) // neutral everything
      );
      const protectScript = createScript(0.6, 0.4, 0.9, 0.2); // strong protect lead
      const comebackScript = createScript(0.4, 0.6, 0.2, 0.9); // strong comeback
      const context = createContext(-7, 48);

      const protectResult = computeMomentumForSide(team, protectScript, context, false);
      const comebackResult = computeMomentumForSide(team, comebackScript, context, false);

      // Underdog should prefer comeback tendency
      expect(comebackResult).toBeGreaterThan(protectResult);
    });

    it("collapse risk should hurt momentum score", () => {
      const lowCollapseTeam = createTeam(
        createMomentum(0.5, 0.6, 0.1, 0.2) // low collapse risk
      );
      const highCollapseTeam = createTeam(
        createMomentum(0.5, 0.6, 0.9, 0.2) // high collapse risk
      );
      const script = createScript(0.5, 0.5, 0.6, 0.4);
      const context = createContext(-5, 47);

      const lowCollapseResult = computeMomentumForSide(lowCollapseTeam, script, context, true);
      const highCollapseResult = computeMomentumForSide(highCollapseTeam, script, context, true);

      // High collapse risk should produce lower score
      expect(lowCollapseResult).toBeGreaterThan(highCollapseResult);
    });

    it("result should always be clamped to [-1, 1]", () => {
      // Extreme positive scenario
      const superHotTeam = createTeam(
        createMomentum(1.0, 1.0, 0.0, 0.0) // all best values
      );
      const perfectScript = createScript(0.5, 0.5, 1.0, 0.0); // perfect for favorite
      const tightContext = createContext(-1, 45);

      const maxResult = computeMomentumForSide(superHotTeam, perfectScript, tightContext, true);
      expect(maxResult).toBeLessThanOrEqual(1);
      expect(maxResult).toBeGreaterThanOrEqual(-1);

      // Extreme negative scenario
      const terribleTeam = createTeam(
        createMomentum(-1.0, 0.0, 1.0, 1.0) // all worst values
      );
      const badScript = createScript(0.5, 0.5, 0.0, 1.0); // terrible for favorite

      const minResult = computeMomentumForSide(terribleTeam, badScript, tightContext, true);
      expect(minResult).toBeLessThanOrEqual(1);
      expect(minResult).toBeGreaterThanOrEqual(-1);
    });
  });

  describe("computeMomentumMatchups", () => {
    it("should compute momentum scores for both teams", () => {
      const homeTeam = createTeam(
        createMomentum(0.6, 0.7, 0.3, 0.2)
      );
      const awayTeam = createTeam(
        createMomentum(0.0, 0.5, 0.6, 0.5)
      );
      const homeScript = createScript(0.5, 0.5, 0.8, 0.3);
      const awayScript = createScript(0.4, 0.6, 0.3, 0.8);
      const context = createContext(-6, 48);
      const favoriteIsHome = true;

      const result = computeMomentumMatchups(
        homeTeam,
        awayTeam,
        homeScript,
        awayScript,
        context,
        favoriteIsHome
      );

      expect(result).toHaveProperty("homeMomentumScore");
      expect(result).toHaveProperty("awayMomentumScore");
      expect(result.homeMomentumScore).toBeGreaterThanOrEqual(-1);
      expect(result.homeMomentumScore).toBeLessThanOrEqual(1);
      expect(result.awayMomentumScore).toBeGreaterThanOrEqual(-1);
      expect(result.awayMomentumScore).toBeLessThanOrEqual(1);
    });

    it("hot home favorite should outscore cold away underdog", () => {
      const homeTeam = createTeam(
        createMomentum(0.7, 0.8, 0.2, 0.15) // hot, clutch
      );
      const awayTeam = createTeam(
        createMomentum(-0.5, 0.3, 0.7, 0.6) // cold, shaky
      );
      const homeScript = createScript(0.6, 0.4, 0.85, 0.25);
      const awayScript = createScript(0.4, 0.6, 0.3, 0.75);
      const context = createContext(-7, 45);
      const favoriteIsHome = true;

      const result = computeMomentumMatchups(
        homeTeam,
        awayTeam,
        homeScript,
        awayScript,
        context,
        favoriteIsHome
      );

      expect(result.homeMomentumScore).toBeGreaterThan(result.awayMomentumScore);
    });
  });

  describe("computeMomentumEdgeForDog", () => {
    it("should return positive when dog has better momentum", () => {
      const matchups = {
        homeMomentumScore: -0.3, // favorite (home) struggling
        awayMomentumScore: 0.5,  // dog (away) rolling
      };
      const favoriteIsHome = true;

      const edge = computeMomentumEdgeForDog(matchups, favoriteIsHome);

      expect(edge).toBeGreaterThan(0);
      expect(edge).toBe(0.8); // 0.5 - (-0.3)
    });

    it("should return negative when favorite has better momentum", () => {
      const matchups = {
        homeMomentumScore: 0.6,  // favorite (home) hot
        awayMomentumScore: -0.2, // dog (away) cold
      };
      const favoriteIsHome = true;

      const edge = computeMomentumEdgeForDog(matchups, favoriteIsHome);

      expect(edge).toBeLessThan(0);
      expect(edge).toBe(-0.8); // -0.2 - 0.6
    });

    it("should handle favorite as away team correctly", () => {
      const matchups = {
        homeMomentumScore: 0.4,  // dog (home) decent
        awayMomentumScore: -0.3, // favorite (away) struggling
      };
      const favoriteIsHome = false;

      const edge = computeMomentumEdgeForDog(matchups, favoriteIsHome);

      expect(edge).toBeGreaterThan(0);
      expect(edge).toBe(0.7); // 0.4 - (-0.3)
    });

    it("should clamp result to [-1, 1]", () => {
      // Extreme scenario where dog much better
      const matchups1 = {
        homeMomentumScore: 0.9,
        awayMomentumScore: -0.9,
      };
      const edge1 = computeMomentumEdgeForDog(matchups1, false); // home is dog
      expect(edge1).toBeLessThanOrEqual(1);
      expect(edge1).toBeGreaterThanOrEqual(-1);

      // Extreme scenario where favorite much better
      const matchups2 = {
        homeMomentumScore: -0.95,
        awayMomentumScore: 0.95,
      };
      const edge2 = computeMomentumEdgeForDog(matchups2, true); // away is dog
      expect(edge2).toBeLessThanOrEqual(1);
      expect(edge2).toBeGreaterThanOrEqual(-1);
    });

    it("should return zero when both teams have equal momentum", () => {
      const matchups = {
        homeMomentumScore: 0.3,
        awayMomentumScore: 0.3,
      };
      const favoriteIsHome = true;

      const edge = computeMomentumEdgeForDog(matchups, favoriteIsHome);

      expect(edge).toBe(0);
    });
  });
});
