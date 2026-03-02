import { describe, it, expect } from "vitest";
import {
  computePassProComfortForSide,
  computePassRushMatchups,
} from "../src/metrics/passRushMatchups";
import type { TeamInput, PassRushUnit, PassProtectionUnit } from "../src/types/game";

// Helper to create a pass rush unit
function createPassRush(
  edgeRushThreat: number,
  interiorRushThreat: number,
  blitzRate: number,
  blitzEffectiveness: number,
  stuntComplexity: number,
  rushDiscipline: number
): PassRushUnit {
  return {
    edgeRushThreat,
    interiorRushThreat,
    blitzRate,
    blitzEffectiveness,
    stuntComplexity,
    rushDiscipline,
  };
}

// Helper to create a pass protection unit
function createPassPro(
  tacklePassBlock: number,
  interiorPassBlock: number,
  rbTePassPro: number,
  quickGameUsage: number,
  maxProtectUsage: number,
  qbPressureHandling: number
): PassProtectionUnit {
  return {
    tacklePassBlock,
    interiorPassBlock,
    rbTePassPro,
    quickGameUsage,
    maxProtectUsage,
    qbPressureHandling,
  };
}

// Helper to create minimal TeamInput with pass rush and pass pro
function createTeam(
  passRush: PassRushUnit,
  passProtection: PassProtectionUnit
): TeamInput {
  return {
    teamId: "TEST",
    name: "Test Team",
    passRush,
    passProtection,
  } as TeamInput;
}

describe("passRushMatchups - Milestone 1.15", () => {
  describe("computePassProComfortForSide - Basic Matchups", () => {
    it("Elite pass pro vs weak pass rush should produce high comfort", () => {
      const passRush = createPassRush(0.3, 0.3, 0.2, 0.2, 0.3, 0.5);
      const passPro = createPassPro(0.85, 0.85, 0.8, 0.7, 0.6, 0.8);

      const offense = createTeam(passRush, passPro);
      const defense = createTeam(passRush, passPro);

      const comfort = computePassProComfortForSide(offense, defense);

      // Expect high comfort (offense handles rush well)
      expect(comfort).toBeGreaterThan(0.4);
      expect(comfort).toBeLessThanOrEqual(1);
    });

    it("Weak pass pro vs elite pass rush should produce low comfort", () => {
      const eliteRush = createPassRush(0.9, 0.85, 0.8, 0.85, 0.8, 0.7);
      const weakPro = createPassPro(0.4, 0.4, 0.3, 0.3, 0.2, 0.35);

      const offense = createTeam(eliteRush, weakPro);
      const defense = createTeam(eliteRush, weakPro);

      const comfort = computePassProComfortForSide(offense, defense);

      // Expect low comfort (offense struggles vs elite rush)
      expect(comfort).toBeLessThan(-0.4);
      expect(comfort).toBeGreaterThanOrEqual(-1);
    });

    it("Blitz-heavy defense vs strong blitz counters should mitigate discomfort", () => {
      const blitzHeavy = createPassRush(0.6, 0.6, 0.9, 0.85, 0.7, 0.5); // high blitz rate and effectiveness
      const blitzCounters = createPassPro(0.6, 0.6, 0.75, 0.9, 0.8, 0.85); // high quick game, max protect, QB handling

      const offense = createTeam(blitzHeavy, blitzCounters);
      const defense = createTeam(blitzHeavy, blitzCounters);

      const comfort = computePassProComfortForSide(offense, defense);

      // Blitz counters should keep this from being extremely negative
      // Might still be slightly negative due to base rush threat, but not terrible
      expect(comfort).toBeGreaterThan(-0.3);
      expect(comfort).toBeLessThanOrEqual(1);
    });

    it("Blitz-heavy defense vs poor blitz counters should be very uncomfortable", () => {
      const blitzHeavy = createPassRush(0.6, 0.6, 0.9, 0.85, 0.7, 0.5);
      const poorCounters = createPassPro(0.5, 0.5, 0.3, 0.2, 0.1, 0.3); // low quick game, poor QB handling

      const offense = createTeam(blitzHeavy, poorCounters);
      const defense = createTeam(blitzHeavy, poorCounters);

      const comfort = computePassProComfortForSide(offense, defense);

      // Should be significantly negative
      expect(comfort).toBeLessThan(-0.2);
      expect(comfort).toBeGreaterThanOrEqual(-1);
    });
  });

  describe("computePassProComfortForSide - Component Sensitivity", () => {
    it("Edge vs tackle matchup should affect comfort", () => {
      const strongEdge = createPassRush(0.9, 0.5, 0.3, 0.3, 0.4, 0.6);
      const weakTackles = createPassPro(0.4, 0.6, 0.5, 0.5, 0.5, 0.6);
      const strongTackles = createPassPro(0.85, 0.6, 0.5, 0.5, 0.5, 0.6);

      const defenseTeam = createTeam(strongEdge, weakTackles);
      const offenseWeak = createTeam(strongEdge, weakTackles);
      const offenseStrong = createTeam(strongEdge, strongTackles);

      const comfortWeak = computePassProComfortForSide(offenseWeak, defenseTeam);
      const comfortStrong = computePassProComfortForSide(offenseStrong, defenseTeam);

      // Strong tackles should produce higher comfort
      expect(comfortStrong).toBeGreaterThan(comfortWeak);
    });

    it("Interior vs interior matchup should affect comfort", () => {
      const strongInterior = createPassRush(0.5, 0.9, 0.3, 0.3, 0.4, 0.6);
      const weakInterior = createPassPro(0.6, 0.4, 0.5, 0.5, 0.5, 0.6);
      const strongInteriorPro = createPassPro(0.6, 0.85, 0.5, 0.5, 0.5, 0.6);

      const defenseTeam = createTeam(strongInterior, weakInterior);
      const offenseWeak = createTeam(strongInterior, weakInterior);
      const offenseStrong = createTeam(strongInterior, strongInteriorPro);

      const comfortWeak = computePassProComfortForSide(offenseWeak, defenseTeam);
      const comfortStrong = computePassProComfortForSide(offenseStrong, defenseTeam);

      // Strong interior protection should produce higher comfort
      expect(comfortStrong).toBeGreaterThan(comfortWeak);
    });

    it("Rush discipline vs QB handling - low discipline with good QB should boost comfort slightly", () => {
      const lowDiscipline = createPassRush(0.6, 0.6, 0.4, 0.4, 0.5, 0.2); // low rushDiscipline
      const goodQb = createPassPro(0.6, 0.6, 0.5, 0.5, 0.5, 0.9); // high qbPressureHandling
      const poorQb = createPassPro(0.6, 0.6, 0.5, 0.5, 0.5, 0.2); // low qbPressureHandling

      const defenseTeam = createTeam(lowDiscipline, goodQb);
      const offenseGoodQb = createTeam(lowDiscipline, goodQb);
      const offensePoorQb = createTeam(lowDiscipline, poorQb);

      const comfortGoodQb = computePassProComfortForSide(offenseGoodQb, defenseTeam);
      const comfortPoorQb = computePassProComfortForSide(offensePoorQb, defenseTeam);

      // Good QB handling with low discipline should be better than poor QB
      expect(comfortGoodQb).toBeGreaterThan(comfortPoorQb);
    });
  });

  describe("computePassRushMatchups - Edge Calculation", () => {
    it("Edge sign orientation - favorite is home with better pass pro", () => {
      const goodRush = createPassRush(0.7, 0.7, 0.5, 0.5, 0.6, 0.7);
      const goodPro = createPassPro(0.75, 0.75, 0.7, 0.6, 0.6, 0.75);
      const poorPro = createPassPro(0.5, 0.5, 0.4, 0.4, 0.3, 0.5);

      const homeTeam = createTeam(goodRush, goodPro); // favorite with good pro
      const awayTeam = createTeam(goodRush, poorPro); // dog with poor pro

      const favoriteIsHome = true;

      const result = computePassRushMatchups(homeTeam, awayTeam, favoriteIsHome);

      // Home (favorite) more comfortable, away (dog) less comfortable
      // Edge should be negative (favors favorite)
      expect(result.passRushEdgeForDog).toBeLessThan(0);
      expect(result.passRushEdgeForDog).toBeGreaterThanOrEqual(-1);
      expect(result.homePassProComfort).toBeGreaterThan(result.awayPassProComfort);
    });

    it("Edge orientation flipped - favorite is away with better pass pro", () => {
      const goodRush = createPassRush(0.7, 0.7, 0.5, 0.5, 0.6, 0.7);
      const goodPro = createPassPro(0.75, 0.75, 0.7, 0.6, 0.6, 0.75);
      const poorPro = createPassPro(0.5, 0.5, 0.4, 0.4, 0.3, 0.5);

      const homeTeam = createTeam(goodRush, poorPro); // dog with poor pro
      const awayTeam = createTeam(goodRush, goodPro); // favorite with good pro

      const favoriteIsHome = false;

      const result = computePassRushMatchups(homeTeam, awayTeam, favoriteIsHome);

      // Away (favorite) more comfortable, home (dog) less comfortable
      // Edge should be negative (favors favorite)
      expect(result.passRushEdgeForDog).toBeLessThan(0);
      expect(result.passRushEdgeForDog).toBeGreaterThanOrEqual(-1);
      expect(result.awayPassProComfort).toBeGreaterThan(result.homePassProComfort);
    });

    it("Equal pass pro comfort should produce zero edge", () => {
      const rush = createPassRush(0.6, 0.6, 0.5, 0.5, 0.5, 0.6);
      const pro = createPassPro(0.6, 0.6, 0.5, 0.5, 0.5, 0.6);

      const homeTeam = createTeam(rush, pro);
      const awayTeam = createTeam(rush, pro);

      const result = computePassRushMatchups(homeTeam, awayTeam, true);

      // Both teams have identical comfort, edge should be ~0
      expect(result.passRushEdgeForDog).toBeCloseTo(0, 1);
      expect(result.homePassProComfort).toBeCloseTo(result.awayPassProComfort, 2);
    });
  });

  describe("computePassRushMatchups - Clamping", () => {
    it("Extreme values should clamp to [-1, 1]", () => {
      const eliteRush = createPassRush(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
      const terribleRush = createPassRush(0.0, 0.0, 0.0, 0.0, 0.0, 0.0);

      const elitePro = createPassPro(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
      const terriblePro = createPassPro(0.0, 0.0, 0.0, 0.0, 0.0, 0.0);

      const homeTeam = createTeam(eliteRush, elitePro);
      const awayTeam = createTeam(terribleRush, terriblePro);

      const result = computePassRushMatchups(homeTeam, awayTeam, false);

      // Extreme mismatch, but should clamp
      expect(result.passRushEdgeForDog).toBeGreaterThanOrEqual(-1);
      expect(result.passRushEdgeForDog).toBeLessThanOrEqual(1);
      expect(result.homePassProComfort).toBeGreaterThanOrEqual(-1);
      expect(result.homePassProComfort).toBeLessThanOrEqual(1);
      expect(result.awayPassProComfort).toBeGreaterThanOrEqual(-1);
      expect(result.awayPassProComfort).toBeLessThanOrEqual(1);
    });
  });

  describe("computePassRushMatchups - Realistic Scenarios", () => {
    it("Hawks (favorite) vs Bulls (underdog) - realistic values", () => {
      // Hawks: better pass rush and pass pro (as favorite)
      const hawksRush = createPassRush(0.7, 0.6, 0.45, 0.6, 0.6, 0.7);
      const hawksPro = createPassPro(0.65, 0.7, 0.6, 0.55, 0.5, 0.65);

      // Bulls: weaker pass rush and pass pro (as underdog)
      const bullsRush = createPassRush(0.6, 0.55, 0.5, 0.5, 0.5, 0.6);
      const bullsPro = createPassPro(0.55, 0.6, 0.55, 0.5, 0.45, 0.6);

      const homeTeam = createTeam(hawksRush, hawksPro); // Hawks are home/favorite
      const awayTeam = createTeam(bullsRush, bullsPro); // Bulls are away/dog

      const result = computePassRushMatchups(homeTeam, awayTeam, true);

      // Hawks should be more comfortable vs Bulls rush than Bulls vs Hawks rush
      expect(result.homePassProComfort).toBeGreaterThan(result.awayPassProComfort);

      // Edge should be negative (favors favorite Hawks)
      expect(result.passRushEdgeForDog).toBeLessThan(0);

      // All values should be in valid range
      expect(result.passRushEdgeForDog).toBeGreaterThanOrEqual(-1);
      expect(result.passRushEdgeForDog).toBeLessThanOrEqual(1);
    });
  });
});
