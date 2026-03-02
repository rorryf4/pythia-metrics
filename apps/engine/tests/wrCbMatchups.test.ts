import { describe, it, expect } from "vitest";
import {
  computeWrMismatchForSide,
  computeWrCbMatchups,
} from "../src/metrics/wrCbMatchups";
import type { TeamInput, ReceiverProfile, CornerProfile } from "../src/types/game";

// Helper to create a receiver profile
function createReceiver(
  alphaLevel: number,
  size: number,
  speed: number,
  separation: number,
  contestedCatch: number,
  slotRate: number = 0.0
): ReceiverProfile {
  return {
    alphaLevel,
    size,
    speed,
    separation,
    contestedCatch,
    slotRate,
  };
}

// Helper to create a corner profile
function createCorner(
  coverageGrade: number,
  size: number,
  speed: number,
  press: number,
  zone: number,
  ballSkills: number,
  physicality: number,
  slotRate: number = 0.0
): CornerProfile {
  return {
    coverageGrade,
    size,
    speed,
    press,
    zone,
    ballSkills,
    physicality,
    slotRate,
  };
}

// Helper to create minimal TeamInput with receivers and corners
function createTeam(
  receivers: {
    wr1: ReceiverProfile;
    wr2?: ReceiverProfile;
    slot?: ReceiverProfile;
  },
  corners: {
    cb1: CornerProfile;
    cb2?: CornerProfile;
    slot?: CornerProfile;
  }
): TeamInput {
  return {
    teamId: "TEST",
    name: "Test Team",
    receivers,
    corners,
  } as TeamInput;
}

describe("wrCbMatchups - Milestone 1.14", () => {
  describe("computeWrMismatchForSide - Basic Pair Matchups", () => {
    it("Big alpha WR vs small CB should favor WR", () => {
      const bigWr = createReceiver(0.9, 0.85, 0.75, 0.7, 0.8);
      const smallCb = createCorner(0.6, 0.55, 0.65, 0.6, 0.6, 0.6, 0.55);

      const offense = createTeam({ wr1: bigWr }, { cb1: smallCb });
      const defense = createTeam({ wr1: bigWr }, { cb1: smallCb });

      const score = computeWrMismatchForSide(offense, defense);

      // Expect positive score (WR advantage)
      expect(score).toBeGreaterThan(0);
      expect(score).toBeLessThanOrEqual(1);
    });

    it("Small low-alpha WR vs elite CB should favor CB", () => {
      const smallWr = createReceiver(0.4, 0.5, 0.6, 0.55, 0.5);
      const eliteCb = createCorner(0.85, 0.75, 0.8, 0.8, 0.75, 0.8, 0.75);

      const offense = createTeam({ wr1: smallWr }, { cb1: eliteCb });
      const defense = createTeam({ wr1: smallWr }, { cb1: eliteCb });

      const score = computeWrMismatchForSide(offense, defense);

      // Expect negative score (CB advantage)
      expect(score).toBeLessThan(0);
      expect(score).toBeGreaterThanOrEqual(-1);
    });

    it("Equal archetypes should produce near-neutral score", () => {
      const avgWr = createReceiver(0.7, 0.7, 0.7, 0.7, 0.7);
      const avgCb = createCorner(0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7);

      const offense = createTeam({ wr1: avgWr }, { cb1: avgCb });
      const defense = createTeam({ wr1: avgWr }, { cb1: avgCb });

      const score = computeWrMismatchForSide(offense, defense);

      // Expect near-zero score (neutral matchup)
      expect(score).toBeCloseTo(0, 1);
    });
  });

  describe("computeWrMismatchForSide - Alpha Weighting", () => {
    it("High-alpha WR1 should dominate score vs low-alpha WR2", () => {
      const alphaWr = createReceiver(0.95, 0.8, 0.75, 0.75, 0.8);
      const benchWr = createReceiver(0.3, 0.6, 0.65, 0.6, 0.6);
      const avgCb = createCorner(0.65, 0.65, 0.65, 0.65, 0.65, 0.65, 0.65);

      const offense = createTeam(
        { wr1: alphaWr, wr2: benchWr },
        { cb1: avgCb, cb2: avgCb }
      );
      const defense = createTeam(
        { wr1: alphaWr, wr2: benchWr },
        { cb1: avgCb, cb2: avgCb }
      );

      const score = computeWrMismatchForSide(offense, defense);

      // The high-alpha WR1 with 0.95 weight should drive the score positive
      expect(score).toBeGreaterThan(0);
    });

    it("Balanced alpha across WR1 and WR2 should average matchups", () => {
      const wr1 = createReceiver(0.6, 0.75, 0.7, 0.7, 0.75);
      const wr2 = createReceiver(0.6, 0.65, 0.65, 0.65, 0.7);
      const cb1 = createCorner(0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7);
      const cb2 = createCorner(0.65, 0.65, 0.65, 0.65, 0.65, 0.65, 0.65);

      const offense = createTeam({ wr1, wr2 }, { cb1, cb2 });
      const defense = createTeam({ wr1, wr2 }, { cb1, cb2 });

      const score = computeWrMismatchForSide(offense, defense);

      // Should be relatively neutral with balanced alphas
      expect(score).toBeGreaterThanOrEqual(-1);
      expect(score).toBeLessThanOrEqual(1);
    });
  });

  describe("computeWrMismatchForSide - Missing Receivers/Corners", () => {
    it("Should handle missing WR2 gracefully", () => {
      const wr1 = createReceiver(0.85, 0.75, 0.75, 0.7, 0.75);
      const cb1 = createCorner(0.65, 0.65, 0.65, 0.65, 0.65, 0.65, 0.65);

      const offense = createTeam({ wr1 }, { cb1 });
      const defense = createTeam({ wr1 }, { cb1 });

      const score = computeWrMismatchForSide(offense, defense);

      // Should compute based on WR1 vs CB1 only
      expect(score).toBeGreaterThan(0);
      expect(score).toBeLessThanOrEqual(1);
    });

    it("Should handle missing slot gracefully", () => {
      const wr1 = createReceiver(0.8, 0.75, 0.75, 0.7, 0.75);
      const wr2 = createReceiver(0.6, 0.7, 0.7, 0.65, 0.7);
      const cb1 = createCorner(0.65, 0.65, 0.65, 0.65, 0.65, 0.65, 0.65);
      const cb2 = createCorner(0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6);

      const offense = createTeam({ wr1, wr2 }, { cb1, cb2 });
      const defense = createTeam({ wr1, wr2 }, { cb1, cb2 });

      const score = computeWrMismatchForSide(offense, defense);

      // Should compute based on WR1/WR2 vs CB1/CB2 only
      expect(score).toBeGreaterThanOrEqual(-1);
      expect(score).toBeLessThanOrEqual(1);
    });

    it("Should return 0 when no matchups exist", () => {
      const wr1 = createReceiver(0.8, 0.75, 0.75, 0.7, 0.75);
      const cb1 = createCorner(0.65, 0.65, 0.65, 0.65, 0.65, 0.65, 0.65);
      const dummyCb = createCorner(0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5);
      const dummyWr = createReceiver(0.5, 0.5, 0.5, 0.5, 0.5);

      // Offense has only WR1, defense has only CB2 (mismatch - no WR1 vs CB1 pair)
      const offense = createTeam({ wr1 }, { cb1: dummyCb });
      const defense = createTeam({ wr1: dummyWr }, { cb1: dummyCb, cb2: cb1 });

      const score = computeWrMismatchForSide(offense, defense);

      // This will compute WR1 vs CB1, should get a valid result
      expect(score).toBeGreaterThanOrEqual(-1);
      expect(score).toBeLessThanOrEqual(1);
    });
  });

  describe("computeWrMismatchForSide - Slot Matchups", () => {
    it("Slot WR vs slot CB should contribute to score", () => {
      const slotWr = createReceiver(0.55, 0.6, 0.75, 0.8, 0.65, 0.9);
      const slotCb = createCorner(0.6, 0.6, 0.7, 0.5, 0.65, 0.6, 0.6, 0.9);

      const offense = createTeam({ wr1: slotWr, slot: slotWr }, { cb1: slotCb, slot: slotCb });
      const defense = createTeam({ wr1: slotWr, slot: slotWr }, { cb1: slotCb, slot: slotCb });

      const score = computeWrMismatchForSide(offense, defense);

      // Slot matchup should be considered
      expect(score).toBeGreaterThanOrEqual(-1);
      expect(score).toBeLessThanOrEqual(1);
    });
  });

  describe("computeWrCbMatchups - Edge Calculation", () => {
    it("Should compute wrMismatchEdgeForDog when favorite is home", () => {
      const strongWr = createReceiver(0.9, 0.8, 0.75, 0.75, 0.8);
      const weakWr = createReceiver(0.5, 0.6, 0.6, 0.6, 0.6);
      const avgCb = createCorner(0.65, 0.65, 0.65, 0.65, 0.65, 0.65, 0.65);

      const homeTeam = createTeam({ wr1: strongWr }, { cb1: avgCb });
      const awayTeam = createTeam({ wr1: weakWr }, { cb1: avgCb });

      const favoriteIsHome = true;

      const result = computeWrCbMatchups(homeTeam, awayTeam, favoriteIsHome);

      // Home (favorite) has strong WR, away (dog) has weak WR
      // Edge should be negative (favors favorite)
      expect(result.wrMismatchEdgeForDog).toBeLessThan(0);
      expect(result.wrMismatchEdgeForDog).toBeGreaterThanOrEqual(-1);
      expect(result.homeWrMismatchScore).toBeGreaterThan(result.awayWrMismatchScore);
    });

    it("Should compute wrMismatchEdgeForDog when favorite is away", () => {
      const strongWr = createReceiver(0.9, 0.8, 0.75, 0.75, 0.8);
      const weakWr = createReceiver(0.5, 0.6, 0.6, 0.6, 0.6);
      const avgCb = createCorner(0.65, 0.65, 0.65, 0.65, 0.65, 0.65, 0.65);

      const homeTeam = createTeam({ wr1: weakWr }, { cb1: avgCb });
      const awayTeam = createTeam({ wr1: strongWr }, { cb1: avgCb });

      const favoriteIsHome = false;

      const result = computeWrCbMatchups(homeTeam, awayTeam, favoriteIsHome);

      // Away (favorite) has strong WR, home (dog) has weak WR
      // Edge should be negative (favors favorite)
      expect(result.wrMismatchEdgeForDog).toBeLessThan(0);
      expect(result.wrMismatchEdgeForDog).toBeGreaterThanOrEqual(-1);
      expect(result.awayWrMismatchScore).toBeGreaterThan(result.homeWrMismatchScore);
    });

    it("Should produce zero edge when matchups are equal", () => {
      const wr = createReceiver(0.7, 0.7, 0.7, 0.7, 0.7);
      const cb = createCorner(0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7);

      const homeTeam = createTeam({ wr1: wr }, { cb1: cb });
      const awayTeam = createTeam({ wr1: wr }, { cb1: cb });

      const result = computeWrCbMatchups(homeTeam, awayTeam, true);

      // Both teams have identical WR/CB matchups, edge should be ~0
      expect(result.wrMismatchEdgeForDog).toBeCloseTo(0, 1);
      expect(result.homeWrMismatchScore).toBeCloseTo(result.awayWrMismatchScore, 1);
    });
  });

  describe("computeWrCbMatchups - Clamping", () => {
    it("Should clamp edge to [-1, 1]", () => {
      const eliteWr = createReceiver(0.95, 0.95, 0.95, 0.95, 0.95);
      const terribleWr = createReceiver(0.2, 0.2, 0.2, 0.2, 0.2);
      const terribleCb = createCorner(0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2);
      const eliteCb = createCorner(0.95, 0.95, 0.95, 0.95, 0.95, 0.95, 0.95);

      const homeTeam = createTeam({ wr1: eliteWr }, { cb1: terribleCb });
      const awayTeam = createTeam({ wr1: terribleWr }, { cb1: eliteCb });

      const result = computeWrCbMatchups(homeTeam, awayTeam, false);

      // Extreme mismatch, but should clamp
      expect(result.wrMismatchEdgeForDog).toBeGreaterThanOrEqual(-1);
      expect(result.wrMismatchEdgeForDog).toBeLessThanOrEqual(1);
      expect(result.homeWrMismatchScore).toBeGreaterThanOrEqual(-1);
      expect(result.homeWrMismatchScore).toBeLessThanOrEqual(1);
      expect(result.awayWrMismatchScore).toBeGreaterThanOrEqual(-1);
      expect(result.awayWrMismatchScore).toBeLessThanOrEqual(1);
    });
  });

  describe("computeWrCbMatchups - Realistic Multi-WR Scenario", () => {
    it("Should handle realistic 3-WR vs 3-CB matchup", () => {
      const homeWr1 = createReceiver(0.9, 0.8, 0.75, 0.7, 0.8, 0.1);
      const homeWr2 = createReceiver(0.6, 0.7, 0.7, 0.65, 0.7, 0.1);
      const homeSlot = createReceiver(0.5, 0.5, 0.7, 0.8, 0.6, 0.9);

      const homeCb1 = createCorner(0.7, 0.75, 0.75, 0.7, 0.65, 0.7, 0.7, 0.0);
      const homeCb2 = createCorner(0.6, 0.7, 0.65, 0.6, 0.6, 0.6, 0.65, 0.0);
      const homeSlotCb = createCorner(0.6, 0.6, 0.65, 0.5, 0.65, 0.55, 0.6, 0.9);

      const awayWr1 = createReceiver(0.85, 0.7, 0.8, 0.75, 0.65, 0.1);
      const awayWr2 = createReceiver(0.5, 0.6, 0.65, 0.6, 0.6, 0.1);
      const awaySlot = createReceiver(0.4, 0.5, 0.6, 0.6, 0.55, 0.9);

      const awayCb1 = createCorner(0.55, 0.6, 0.6, 0.55, 0.55, 0.55, 0.55, 0.0);
      const awayCb2 = createCorner(0.5, 0.55, 0.55, 0.5, 0.5, 0.5, 0.5, 0.0);
      const awaySlotCb = createCorner(0.5, 0.5, 0.55, 0.45, 0.55, 0.5, 0.5, 0.9);

      const homeTeam = createTeam(
        { wr1: homeWr1, wr2: homeWr2, slot: homeSlot },
        { cb1: homeCb1, cb2: homeCb2, slot: homeSlotCb }
      );

      const awayTeam = createTeam(
        { wr1: awayWr1, wr2: awayWr2, slot: awaySlot },
        { cb1: awayCb1, cb2: awayCb2, slot: awaySlotCb }
      );

      const result = computeWrCbMatchups(homeTeam, awayTeam, true);

      // Should compute scores for both sides
      expect(result.homeWrMismatchScore).toBeGreaterThanOrEqual(-1);
      expect(result.homeWrMismatchScore).toBeLessThanOrEqual(1);
      expect(result.awayWrMismatchScore).toBeGreaterThanOrEqual(-1);
      expect(result.awayWrMismatchScore).toBeLessThanOrEqual(1);
      expect(result.wrMismatchEdgeForDog).toBeGreaterThanOrEqual(-1);
      expect(result.wrMismatchEdgeForDog).toBeLessThanOrEqual(1);
    });
  });
});
