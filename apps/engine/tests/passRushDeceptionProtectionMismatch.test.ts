import { describe, it, expect } from "vitest";
import { computePassRushDeceptionProtectionEdgeForSide } from "../src/metrics/passRushDeceptionProtectionMismatch";
import type {
  PassRushDeceptionProtectionInputForSide,
  DefensivePassRushDeceptionProfile,
  OffensiveLineProtectionProfile,
  PassProContextForSide,
} from "../src/types/game";

// Helper to create defense deception profile
function createDefenseDeception(
  deceptionComplexity: number,
  stuntTwistRate: number,
  simulatedPressureRate: number,
  mugLookRate: number,
  disguiseFrequency: number,
  frontMultiplicity: number,
  blitzRate: number,
  deceptionExecutionQuality: number
): DefensivePassRushDeceptionProfile {
  return {
    deceptionComplexity,
    stuntTwistRate,
    simulatedPressureRate,
    mugLookRate,
    disguiseFrequency,
    frontMultiplicity,
    blitzRate,
    deceptionExecutionQuality,
  };
}

// Helper to create offense protection profile
function createOffenseProtection(
  basePassProtectionGrade: number,
  stuntPickupGrade: number,
  simulatedPressureHandling: number,
  blitzPickupGrade: number,
  mugLookHandling: number,
  frontMultiplicityComfort: number,
  communicationGrade: number,
  protectionRuleFlexibility: number
): OffensiveLineProtectionProfile {
  return {
    basePassProtectionGrade,
    stuntPickupGrade,
    simulatedPressureHandling,
    blitzPickupGrade,
    mugLookHandling,
    frontMultiplicityComfort,
    communicationGrade,
    protectionRuleFlexibility,
  };
}

// Helper to create context
function createContext(
  qbVsPressureExperience: number,
  qbHotRouteMastery: number,
  ocPressurePlanQuality: number,
  tempoOffense: number,
  crowdNoiseAgainstOffense: number
): PassProContextForSide {
  return {
    qbVsPressureExperience,
    qbHotRouteMastery,
    ocPressurePlanQuality,
    tempoOffense,
    crowdNoiseAgainstOffense,
  };
}

describe("passRushDeceptionProtectionMismatch", () => {
  describe("computePassRushDeceptionProtectionEdgeForSide - Neutral matchups", () => {
    it("returns near 0 for neutral profiles", () => {
      const defenseDeception = createDefenseDeception(0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5);
      const offenseProtection = createOffenseProtection(0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5);
      const context = createContext(0.5, 0.5, 0.5, 0.5, 0.5);

      const input: PassRushDeceptionProtectionInputForSide = {
        defenseDeception,
        offenseProtection,
        context,
      };

      const result = computePassRushDeceptionProtectionEdgeForSide(input);
      expect(Math.abs(result.edgeScore)).toBeLessThan(0.15); // should be close to neutral
    });
  });

  describe("computePassRushDeceptionProtectionEdgeForSide - Defense advantage", () => {
    it("gives negative edge when defense deception greatly exceeds protection handling", () => {
      const eliteDeception = createDefenseDeception(0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.8, 0.9);
      const weakProtection = createOffenseProtection(0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3);
      const context = createContext(0.5, 0.5, 0.5, 0.5, 0.5);

      const input: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: eliteDeception,
        offenseProtection: weakProtection,
        context,
      };

      const result = computePassRushDeceptionProtectionEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(-0.3);
      expect(result.edgeScore).toBeGreaterThanOrEqual(-1);
    });

    it("gives negative edge when simulated pressures exceed handling", () => {
      const simulatedPressureHeavy = createDefenseDeception(0.7, 0.5, 0.9, 0.5, 0.5, 0.5, 0.5, 0.7);
      const poorSimHandling = createOffenseProtection(0.5, 0.5, 0.3, 0.5, 0.5, 0.5, 0.5, 0.5);
      const context = createContext(0.5, 0.5, 0.5, 0.5, 0.5);

      const input: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: simulatedPressureHeavy,
        offenseProtection: poorSimHandling,
        context,
      };

      const result = computePassRushDeceptionProtectionEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(0);
    });
  });

  describe("computePassRushDeceptionProtectionEdgeForSide - Offense advantage", () => {
    it("gives positive edge when protection handling greatly exceeds deception", () => {
      const weakDeception = createDefenseDeception(0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3);
      const eliteProtection = createOffenseProtection(0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9);
      const context = createContext(0.5, 0.5, 0.5, 0.5, 0.5);

      const input: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: weakDeception,
        offenseProtection: eliteProtection,
        context,
      };

      const result = computePassRushDeceptionProtectionEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0.3);
      expect(result.edgeScore).toBeLessThanOrEqual(1);
    });

    it("gives positive edge when stunt pickup exceeds stunt rate", () => {
      const lowStunts = createDefenseDeception(0.5, 0.3, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5);
      const greatStuntPickup = createOffenseProtection(0.6, 0.9, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6);
      const context = createContext(0.5, 0.5, 0.5, 0.5, 0.5);

      const input: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: lowStunts,
        offenseProtection: greatStuntPickup,
        context,
      };

      const result = computePassRushDeceptionProtectionEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0);
    });
  });

  describe("computePassRushDeceptionProtectionEdgeForSide - Context effects", () => {
    it("applies negative context when crowd noise is high vs weak communication", () => {
      const deception = createDefenseDeception(0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6);
      const protection = createOffenseProtection(0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.4, 0.6); // weak communication
      const highNoiseContext = createContext(0.5, 0.5, 0.5, 0.5, 0.9); // high noise
      const lowNoiseContext = createContext(0.5, 0.5, 0.5, 0.5, 0.1); // low noise

      const highNoiseInput: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: deception,
        offenseProtection: protection,
        context: highNoiseContext,
      };

      const lowNoiseInput: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: deception,
        offenseProtection: protection,
        context: lowNoiseContext,
      };

      const highNoiseResult = computePassRushDeceptionProtectionEdgeForSide(highNoiseInput);
      const lowNoiseResult = computePassRushDeceptionProtectionEdgeForSide(lowNoiseInput);

      // High noise should make edge more negative (worse for offense)
      expect(highNoiseResult.edgeScore).toBeLessThan(lowNoiseResult.edgeScore);
    });

    it("applies positive context when QB/OC are strong vs pressure", () => {
      const deception = createDefenseDeception(0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6);
      const protection = createOffenseProtection(0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6);
      const weakContext = createContext(0.3, 0.3, 0.3, 0.3, 0.5); // weak QB/OC
      const strongContext = createContext(0.9, 0.9, 0.9, 0.7, 0.5); // strong QB/OC

      const weakInput: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: deception,
        offenseProtection: protection,
        context: weakContext,
      };

      const strongInput: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: deception,
        offenseProtection: protection,
        context: strongContext,
      };

      const weakResult = computePassRushDeceptionProtectionEdgeForSide(weakInput);
      const strongResult = computePassRushDeceptionProtectionEdgeForSide(strongInput);

      // Strong QB/OC should make edge more positive (better for offense)
      expect(strongResult.edgeScore).toBeGreaterThan(weakResult.edgeScore);
    });
  });

  describe("computePassRushDeceptionProtectionEdgeForSide - Output constraints", () => {
    it("clamps edgeScore to [-1, 1]", () => {
      // Extreme mismatch in favor of defense
      const extremeDeception = createDefenseDeception(1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
      const terribleProtection = createOffenseProtection(0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
      const worstContext = createContext(0.0, 0.0, 0.0, 0.0, 1.0);

      const defenseInput: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: extremeDeception,
        offenseProtection: terribleProtection,
        context: worstContext,
      };

      const defenseResult = computePassRushDeceptionProtectionEdgeForSide(defenseInput);
      expect(defenseResult.edgeScore).toBeGreaterThanOrEqual(-1);
      expect(defenseResult.edgeScore).toBeLessThanOrEqual(1);

      // Extreme mismatch in favor of offense
      const noDeception = createDefenseDeception(0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
      const perfectProtection = createOffenseProtection(1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
      const bestContext = createContext(1.0, 1.0, 1.0, 1.0, 0.0);

      const offenseInput: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: noDeception,
        offenseProtection: perfectProtection,
        context: bestContext,
      };

      const offenseResult = computePassRushDeceptionProtectionEdgeForSide(offenseInput);
      expect(offenseResult.edgeScore).toBeGreaterThanOrEqual(-1);
      expect(offenseResult.edgeScore).toBeLessThanOrEqual(1);
    });
  });

  describe("computePassRushDeceptionProtectionEdgeForSide - Reason strings", () => {
    it("includes explanatory advantages when edge is strongly positive", () => {
      const weakDeception = createDefenseDeception(0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3);
      const eliteProtection = createOffenseProtection(0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9);
      const strongContext = createContext(0.9, 0.9, 0.9, 0.7, 0.2);

      const input: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: weakDeception,
        offenseProtection: eliteProtection,
        context: strongContext,
      };

      const result = computePassRushDeceptionProtectionEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0.3);
      expect(result.primaryAdvantages.length).toBeGreaterThan(0);
      expect(result.primaryRisks.length).toBe(0);
    });

    it("includes explanatory risks when edge is strongly negative", () => {
      const eliteDeception = createDefenseDeception(0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.8, 0.9);
      const weakProtection = createOffenseProtection(0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3);
      const weakContext = createContext(0.2, 0.2, 0.2, 0.3, 0.8);

      const input: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: eliteDeception,
        offenseProtection: weakProtection,
        context: weakContext,
      };

      const result = computePassRushDeceptionProtectionEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(-0.3);
      expect(result.primaryAdvantages.length).toBe(0);
      expect(result.primaryRisks.length).toBeGreaterThan(0);
    });

    it("returns empty reason arrays when edge is near neutral", () => {
      const deception = createDefenseDeception(0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5);
      const protection = createOffenseProtection(0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5);
      const context = createContext(0.5, 0.5, 0.5, 0.5, 0.5);

      const input: PassRushDeceptionProtectionInputForSide = {
        defenseDeception: deception,
        offenseProtection: protection,
        context,
      };

      const result = computePassRushDeceptionProtectionEdgeForSide(input);
      expect(Math.abs(result.edgeScore)).toBeLessThan(0.15);
      expect(result.primaryAdvantages.length).toBe(0);
      expect(result.primaryRisks.length).toBe(0);
    });
  });
});
