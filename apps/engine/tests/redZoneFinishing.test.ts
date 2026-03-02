import { describe, it, expect } from "vitest";
import { computeRedZoneFinishingEdgeForSide } from "../src/metrics/redZoneFinishing";
import type {
  RedZoneFinishingInputForSide,
  RedZoneOffenseProfile,
  RedZoneDefenseProfile,
  RedZoneContextForSide,
} from "../src/types/game";

// Helper to create red zone offense profile
function createOffenseRz(
  redZoneTripsPerGame: number,
  redZoneTdRate: number,
  redZoneScoringRate: number,
  powerRunSuccessRate: number,
  redZoneRunRate: number,
  qbDesignedRunThreatRz: number,
  qbScrambleThreatRz: number,
  redZonePassRate: number,
  playActionRzRate: number,
  contestedCatchThreatRz: number,
  tightWindowAccuracyRz: number,
  redZoneTurnoverRate: number,
  redZonePenaltyRate: number,
  redZonePlayCallingAggressiveness: number
): RedZoneOffenseProfile {
  return {
    redZoneTripsPerGame,
    redZoneTdRate,
    redZoneScoringRate,
    powerRunSuccessRate,
    redZoneRunRate,
    qbDesignedRunThreatRz,
    qbScrambleThreatRz,
    redZonePassRate,
    playActionRzRate,
    contestedCatchThreatRz,
    tightWindowAccuracyRz,
    redZoneTurnoverRate,
    redZonePenaltyRate,
    redZonePlayCallingAggressiveness,
  };
}

// Helper to create red zone defense profile
function createDefenseRz(
  redZoneTdRateAllowed: number,
  redZoneScoringRateAllowed: number,
  redZoneRunStuffRate: number,
  shortYardageSuccessAllowed: number,
  coverageTightnessRz: number,
  redZonePressureRate: number,
  redZoneBlitzRate: number,
  disruptivePlayRateRz: number,
  redZoneExplosivesAllowedRate: number,
  redZonePenaltyRateDefense: number,
  assignmentBustRateRz: number,
  goalLineFrontQuality: number
): RedZoneDefenseProfile {
  return {
    redZoneTdRateAllowed,
    redZoneScoringRateAllowed,
    redZoneRunStuffRate,
    shortYardageSuccessAllowed,
    coverageTightnessRz,
    redZonePressureRate,
    redZoneBlitzRate,
    disruptivePlayRateRz,
    redZoneExplosivesAllowedRate,
    redZonePenaltyRateDefense,
    assignmentBustRateRz,
    goalLineFrontQuality,
  };
}

// Helper to create context
function createContext(
  kickerReliability: number,
  fourthDownAggressiveness: number,
  crowdNoiseAgainstOffense: number,
  weatherKickingImpact: number
): RedZoneContextForSide {
  return {
    kickerReliability,
    fourthDownAggressiveness,
    crowdNoiseAgainstOffense,
    weatherKickingImpact,
  };
}

describe("redZoneFinishing", () => {
  describe("computeRedZoneFinishingEdgeForSide - Neutral matchups", () => {
    it("returns near zero for neutral offense and defense profiles", () => {
      const offense = createOffenseRz(
        0.5, 0.5, 0.8,
        0.5, 0.5, 0.5, 0.5,
        0.5, 0.5, 0.5, 0.5,
        0.15, 0.15, 0.5
      );
      const defense = createDefenseRz(
        0.5, 0.8,
        0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.1, 0.15, 0.15,
        0.5
      );
      const context = createContext(0.6, 0.5, 0.5, 0.2);

      const input: RedZoneFinishingInputForSide = {
        offenseRz: offense,
        defenseRz: defense,
        context,
      };

      const result = computeRedZoneFinishingEdgeForSide(input);
      expect(Math.abs(result.edgeScore)).toBeLessThan(0.15);
    });
  });

  describe("computeRedZoneFinishingEdgeForSide - Offense advantage", () => {
    it("returns positive edge for strong RZ offense vs weak RZ defense", () => {
      const strongOffense = createOffenseRz(
        0.8, 0.75, 0.9,  // high TD rate, high scoring
        0.8, 0.6, 0.7, 0.7,  // strong power run & QB threat
        0.5, 0.6, 0.8, 0.8,  // strong contested catch & accuracy
        0.1, 0.1, 0.7  // low turnovers/penalties, good aggression
      );
      const weakDefense = createDefenseRz(
        0.65, 0.85,  // allows lots of TDs
        0.3, 0.7,  // weak run stuff, allows short yardage
        0.4, 0.4, 0.4,  // weak coverage & pressure
        0.3, 0.2, 0.2, 0.2,  // low disruption, allows explosives
        0.4  // mediocre goal line
      );
      const context = createContext(0.8, 0.5, 0.5, 0.2);

      const input: RedZoneFinishingInputForSide = {
        offenseRz: strongOffense,
        defenseRz: weakDefense,
        context,
      };

      const result = computeRedZoneFinishingEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0.2);
      expect(result.edgeScore).toBeLessThanOrEqual(1);
    });

    it("gives positive edge when power run dominates weak goal line defense", () => {
      const powerRunOffense = createOffenseRz(
        0.6, 0.6, 0.85,
        0.9, 0.7, 0.7, 0.6,  // elite power run
        0.5, 0.5, 0.6, 0.6,
        0.15, 0.15, 0.6
      );
      const weakGoalLineDefense = createDefenseRz(
        0.6, 0.85,
        0.3, 0.8,  // weak run stuff, allows short yardage
        0.5, 0.5, 0.5,
        0.4, 0.15, 0.15, 0.15,
        0.3  // weak goal line front
      );
      const context = createContext(0.6, 0.5, 0.5, 0.2);

      const input: RedZoneFinishingInputForSide = {
        offenseRz: powerRunOffense,
        defenseRz: weakGoalLineDefense,
        context,
      };

      const result = computeRedZoneFinishingEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0);
    });
  });

  describe("computeRedZoneFinishingEdgeForSide - Defense advantage", () => {
    it("returns negative edge for weak RZ offense vs strong RZ defense", () => {
      const weakOffense = createOffenseRz(
        0.4, 0.35, 0.65,  // low TD rate
        0.3, 0.5, 0.3, 0.3,  // weak power run
        0.5, 0.4, 0.4, 0.4,  // weak contested catch & accuracy
        0.3, 0.3, 0.4  // high turnovers/penalties
      );
      const strongDefense = createDefenseRz(
        0.35, 0.65,  // prevents TDs well
        0.8, 0.3,  // strong run stuff, low short yardage allowed
        0.8, 0.7, 0.6,  // tight coverage & pressure
        0.7, 0.05, 0.1, 0.1,  // high disruption, low explosives
        0.8  // strong goal line
      );
      const context = createContext(0.5, 0.5, 0.5, 0.2);

      const input: RedZoneFinishingInputForSide = {
        offenseRz: weakOffense,
        defenseRz: strongDefense,
        context,
      };

      const result = computeRedZoneFinishingEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(-0.2);
      expect(result.edgeScore).toBeGreaterThanOrEqual(-1);
    });

    it("gives negative edge when elite RZ coverage shuts down passing", () => {
      const passHeavyOffense = createOffenseRz(
        0.5, 0.5, 0.75,
        0.4, 0.3, 0.4, 0.4,
        0.7, 0.6, 0.5, 0.4,  // pass heavy but limited accuracy
        0.2, 0.2, 0.5
      );
      const eliteCoverageDefense = createDefenseRz(
        0.4, 0.7,
        0.6, 0.5,
        0.9, 0.8, 0.7,  // elite coverage & pressure
        0.7, 0.08, 0.12, 0.12,
        0.7
      );
      const context = createContext(0.6, 0.5, 0.5, 0.2);

      const input: RedZoneFinishingInputForSide = {
        offenseRz: passHeavyOffense,
        defenseRz: eliteCoverageDefense,
        context,
      };

      const result = computeRedZoneFinishingEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(0);
    });
  });

  describe("computeRedZoneFinishingEdgeForSide - Context effects", () => {
    it("applies negative adjustment when crowd noise is high", () => {
      const offense = createOffenseRz(
        0.6, 0.6, 0.8,
        0.6, 0.5, 0.5, 0.5,
        0.5, 0.5, 0.6, 0.6,
        0.15, 0.15, 0.5
      );
      const defense = createDefenseRz(
        0.5, 0.8,
        0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.1, 0.15, 0.15,
        0.5
      );
      const lowNoiseContext = createContext(0.6, 0.5, 0.2, 0.2);
      const highNoiseContext = createContext(0.6, 0.5, 0.9, 0.2);

      const lowNoiseInput: RedZoneFinishingInputForSide = {
        offenseRz: offense,
        defenseRz: defense,
        context: lowNoiseContext,
      };

      const highNoiseInput: RedZoneFinishingInputForSide = {
        offenseRz: offense,
        defenseRz: defense,
        context: highNoiseContext,
      };

      const lowNoiseResult = computeRedZoneFinishingEdgeForSide(lowNoiseInput);
      const highNoiseResult = computeRedZoneFinishingEdgeForSide(highNoiseInput);

      // High noise should make edge more negative (worse for offense)
      expect(highNoiseResult.edgeScore).toBeLessThan(lowNoiseResult.edgeScore);
    });

    it("applies positive adjustment for reliable kicker in neutral weather", () => {
      const offense = createOffenseRz(
        0.6, 0.55, 0.8,
        0.6, 0.5, 0.5, 0.5,
        0.5, 0.5, 0.6, 0.6,
        0.15, 0.15, 0.5
      );
      const defense = createDefenseRz(
        0.5, 0.8,
        0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.1, 0.15, 0.15,
        0.5
      );
      const weakKickerContext = createContext(0.3, 0.5, 0.5, 0.2);
      const strongKickerContext = createContext(0.9, 0.5, 0.5, 0.1);

      const weakKickerInput: RedZoneFinishingInputForSide = {
        offenseRz: offense,
        defenseRz: defense,
        context: weakKickerContext,
      };

      const strongKickerInput: RedZoneFinishingInputForSide = {
        offenseRz: offense,
        defenseRz: defense,
        context: strongKickerContext,
      };

      const weakKickerResult = computeRedZoneFinishingEdgeForSide(weakKickerInput);
      const strongKickerResult = computeRedZoneFinishingEdgeForSide(strongKickerInput);

      // Strong kicker should make edge more positive
      expect(strongKickerResult.edgeScore).toBeGreaterThan(weakKickerResult.edgeScore);
    });

    it("fourth-down aggression helps when offense has edge", () => {
      const strongOffense = createOffenseRz(
        0.7, 0.7, 0.85,
        0.7, 0.6, 0.6, 0.6,
        0.5, 0.5, 0.7, 0.7,
        0.12, 0.12, 0.5
      );
      const weakDefense = createDefenseRz(
        0.6, 0.85,
        0.4, 0.6,
        0.4, 0.4, 0.4,
        0.4, 0.15, 0.18, 0.18,
        0.4
      );
      const conservativeContext = createContext(0.6, 0.2, 0.5, 0.2);
      const aggressiveContext = createContext(0.6, 0.9, 0.5, 0.2);

      const conservativeInput: RedZoneFinishingInputForSide = {
        offenseRz: strongOffense,
        defenseRz: weakDefense,
        context: conservativeContext,
      };

      const aggressiveInput: RedZoneFinishingInputForSide = {
        offenseRz: strongOffense,
        defenseRz: weakDefense,
        context: aggressiveContext,
      };

      const conservativeResult = computeRedZoneFinishingEdgeForSide(conservativeInput);
      const aggressiveResult = computeRedZoneFinishingEdgeForSide(aggressiveInput);

      // Aggression should help when O has edge
      expect(aggressiveResult.edgeScore).toBeGreaterThanOrEqual(conservativeResult.edgeScore);
    });
  });

  describe("computeRedZoneFinishingEdgeForSide - Output constraints", () => {
    it("clamps edgeScore to [-1, 1]", () => {
      // Extreme offense advantage
      const eliteOffense = createOffenseRz(
        1.0, 1.0, 1.0,
        1.0, 1.0, 1.0, 1.0,
        1.0, 1.0, 1.0, 1.0,
        0.0, 0.0, 1.0
      );
      const terribleDefense = createDefenseRz(
        1.0, 1.0,
        0.0, 1.0,
        0.0, 0.0, 0.0,
        0.0, 1.0, 1.0, 1.0,
        0.0
      );
      const bestContext = createContext(1.0, 1.0, 0.0, 0.0);

      const offenseInput: RedZoneFinishingInputForSide = {
        offenseRz: eliteOffense,
        defenseRz: terribleDefense,
        context: bestContext,
      };

      const offenseResult = computeRedZoneFinishingEdgeForSide(offenseInput);
      expect(offenseResult.edgeScore).toBeGreaterThanOrEqual(-1);
      expect(offenseResult.edgeScore).toBeLessThanOrEqual(1);

      // Extreme defense advantage
      const terribleOffense = createOffenseRz(
        0.0, 0.0, 0.0,
        0.0, 0.0, 0.0, 0.0,
        0.0, 0.0, 0.0, 0.0,
        1.0, 1.0, 0.0
      );
      const eliteDefense = createDefenseRz(
        0.0, 0.0,
        1.0, 0.0,
        1.0, 1.0, 1.0,
        1.0, 0.0, 0.0, 0.0,
        1.0
      );
      const worstContext = createContext(0.0, 0.0, 1.0, 1.0);

      const defenseInput: RedZoneFinishingInputForSide = {
        offenseRz: terribleOffense,
        defenseRz: eliteDefense,
        context: worstContext,
      };

      const defenseResult = computeRedZoneFinishingEdgeForSide(defenseInput);
      expect(defenseResult.edgeScore).toBeGreaterThanOrEqual(-1);
      expect(defenseResult.edgeScore).toBeLessThanOrEqual(1);
    });
  });

  describe("computeRedZoneFinishingEdgeForSide - Reason strings", () => {
    it("populates primaryAdvantages when edge is strongly positive", () => {
      const strongOffense = createOffenseRz(
        0.8, 0.75, 0.9,
        0.8, 0.6, 0.7, 0.7,
        0.5, 0.6, 0.8, 0.8,
        0.1, 0.1, 0.7
      );
      const weakDefense = createDefenseRz(
        0.65, 0.85,
        0.3, 0.7,
        0.4, 0.4, 0.4,
        0.3, 0.2, 0.2, 0.2,
        0.4
      );
      const context = createContext(0.8, 0.6, 0.3, 0.2);

      const input: RedZoneFinishingInputForSide = {
        offenseRz: strongOffense,
        defenseRz: weakDefense,
        context,
      };

      const result = computeRedZoneFinishingEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0.15);
      expect(result.primaryAdvantages.length).toBeGreaterThan(0);
      expect(result.primaryRisks.length).toBe(0);
    });

    it("populates primaryRisks when edge is strongly negative", () => {
      const weakOffense = createOffenseRz(
        0.4, 0.35, 0.65,
        0.3, 0.5, 0.3, 0.3,
        0.5, 0.4, 0.4, 0.4,
        0.3, 0.3, 0.4
      );
      const strongDefense = createDefenseRz(
        0.35, 0.65,
        0.8, 0.3,
        0.8, 0.7, 0.6,
        0.7, 0.05, 0.1, 0.1,
        0.8
      );
      const context = createContext(0.5, 0.5, 0.8, 0.2);

      const input: RedZoneFinishingInputForSide = {
        offenseRz: weakOffense,
        defenseRz: strongDefense,
        context,
      };

      const result = computeRedZoneFinishingEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(-0.15);
      expect(result.primaryAdvantages.length).toBe(0);
      expect(result.primaryRisks.length).toBeGreaterThan(0);
    });

    it("returns empty reason arrays when edge is near neutral", () => {
      const offense = createOffenseRz(
        0.5, 0.5, 0.8,
        0.5, 0.5, 0.5, 0.5,
        0.5, 0.5, 0.5, 0.5,
        0.15, 0.15, 0.5
      );
      const defense = createDefenseRz(
        0.5, 0.8,
        0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.1, 0.15, 0.15,
        0.5
      );
      const context = createContext(0.6, 0.5, 0.5, 0.2);

      const input: RedZoneFinishingInputForSide = {
        offenseRz: offense,
        defenseRz: defense,
        context,
      };

      const result = computeRedZoneFinishingEdgeForSide(input);
      expect(Math.abs(result.edgeScore)).toBeLessThan(0.15);
      expect(result.primaryAdvantages.length).toBe(0);
      expect(result.primaryRisks.length).toBe(0);
    });
  });
});
