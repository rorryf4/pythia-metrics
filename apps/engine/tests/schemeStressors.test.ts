import { describe, it, expect } from "vitest";
import { computeSchemeStressorsEdgeForSide } from "../src/metrics/schemeStressors";
import type {
  SchemeStressorsInputForSide,
  OffensiveSchemeProfile,
  DefensiveSchemeStressorVulnerabilityProfile,
} from "../src/types/game";

// Helper to create offensive scheme profile
function createOffensiveScheme(
  baseRunConcept: any,
  basePassConcept: any,
  tempoFrequency: number,
  huddleVsNoHuddleRatio: number,
  rpoUsage: number,
  playActionRate: number,
  motionUsage: number,
  formationVariety: number,
  formationWidth: number,
  schemeCreativity: number,
  executionDiscipline: number,
  heavyPersonnelRate: number,
  lightPersonnelRate: number
): OffensiveSchemeProfile {
  return {
    baseRunConcept,
    basePassConcept,
    tempoFrequency,
    huddleVsNoHuddleRatio,
    rpoUsage,
    playActionRate,
    motionUsage,
    formationVariety,
    formationWidth,
    schemeCreativity,
    executionDiscipline,
    heavyPersonnelRate,
    lightPersonnelRate,
  };
}

// Helper to create defensive vulnerability profile
function createDefensiveVulnerability(
  vsTempoVulnerability: number,
  vsRpoVulnerability: number,
  vsPlayActionVulnerability: number,
  vsMotionVulnerability: number,
  vsFormationVarietyVulnerability: number,
  vsWideFormationsVulnerability: number,
  vsHeavyPersonnelVulnerability: number,
  vsLightPersonnelVulnerability: number,
  vsCreativeSchemeVulnerability: number,
  structuralAdaptability: number,
  gameplanQuality: number,
  communicationGrade: number,
  disciplineGrade: number
): DefensiveSchemeStressorVulnerabilityProfile {
  return {
    vsTempoVulnerability,
    vsRpoVulnerability,
    vsPlayActionVulnerability,
    vsMotionVulnerability,
    vsFormationVarietyVulnerability,
    vsWideFormationsVulnerability,
    vsHeavyPersonnelVulnerability,
    vsLightPersonnelVulnerability,
    vsCreativeSchemeVulnerability,
    structuralAdaptability,
    gameplanQuality,
    communicationGrade,
    disciplineGrade,
  };
}

describe("schemeStressors", () => {
  describe("computeSchemeStressorsEdgeForSide - Neutral matchups", () => {
    it("returns near 0 for neutral offense vs neutral defense", () => {
      const offense = createOffensiveScheme(
        "zone", "spreadQuick",
        0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5
      );
      const defense = createDefensiveVulnerability(
        0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5
      );

      const input: SchemeStressorsInputForSide = {
        offensiveScheme: offense,
        defensiveVulnerability: defense,
      };

      const result = computeSchemeStressorsEdgeForSide(input);
      expect(Math.abs(result.edgeScore)).toBeLessThan(0.15);
    });
  });

  describe("computeSchemeStressorsEdgeForSide - Offense advantage", () => {
    it("gives positive edge when high-tempo offense vs tempo-vulnerable defense", () => {
      const tempoOffense = createOffensiveScheme(
        "zone", "spreadQuick",
        0.9, 0.1, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5
      );
      const tempoVulnDefense = createDefensiveVulnerability(
        0.9, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.3, 0.5, 0.5, 0.5
      );

      const input: SchemeStressorsInputForSide = {
        offensiveScheme: tempoOffense,
        defensiveVulnerability: tempoVulnDefense,
      };

      const result = computeSchemeStressorsEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0);
    });

    it("gives positive edge when RPO-heavy offense vs RPO-vulnerable defense", () => {
      const rpoOffense = createOffensiveScheme(
        "zone", "spreadQuick",
        0.5, 0.5, 0.9, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5
      );
      const rpoVulnDefense = createDefensiveVulnerability(
        0.5, 0.9, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.3, 0.5, 0.5, 0.5
      );

      const input: SchemeStressorsInputForSide = {
        offensiveScheme: rpoOffense,
        defensiveVulnerability: rpoVulnDefense,
      };

      const result = computeSchemeStressorsEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0);
    });

    it("gives positive edge when motion-heavy offense vs motion-vulnerable defense", () => {
      const motionOffense = createOffensiveScheme(
        "zone", "spreadQuick",
        0.5, 0.5, 0.5, 0.5, 0.9, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5
      );
      const motionVulnDefense = createDefensiveVulnerability(
        0.5, 0.5, 0.5, 0.9, 0.5, 0.5, 0.5, 0.5, 0.5, 0.3, 0.5, 0.4, 0.5
      );

      const input: SchemeStressorsInputForSide = {
        offensiveScheme: motionOffense,
        defensiveVulnerability: motionVulnDefense,
      };

      const result = computeSchemeStressorsEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0);
    });

    it("gives positive edge for multiple stressors", () => {
      const stressorOffense = createOffensiveScheme(
        "zone", "spreadQuick",
        0.9, 0.1, 0.9, 0.8, 0.9, 0.8, 0.8, 0.8, 0.7, 0.5, 0.8
      );
      const vulnerableDefense = createDefensiveVulnerability(
        0.9, 0.9, 0.8, 0.9, 0.8, 0.8, 0.5, 0.7, 0.8, 0.3, 0.4, 0.4, 0.5
      );

      const input: SchemeStressorsInputForSide = {
        offensiveScheme: stressorOffense,
        defensiveVulnerability: vulnerableDefense,
      };

      const result = computeSchemeStressorsEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0.2);
      expect(result.edgeScore).toBeLessThanOrEqual(1);
    });
  });

  describe("computeSchemeStressorsEdgeForSide - Defense advantage", () => {
    it("gives negative edge when offense uses tempo but defense handles it well", () => {
      const tempoOffense = createOffensiveScheme(
        "zone", "spreadQuick",
        0.9, 0.1, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5
      );
      const tempoComfortDefense = createDefensiveVulnerability(
        0.2, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.7, 0.7, 0.8, 0.7
      );

      const input: SchemeStressorsInputForSide = {
        offensiveScheme: tempoOffense,
        defensiveVulnerability: tempoComfortDefense,
      };

      const result = computeSchemeStressorsEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(0);
    });

    it("gives negative edge when motion-heavy offense vs elite communication defense", () => {
      const motionOffense = createOffensiveScheme(
        "zone", "spreadQuick",
        0.5, 0.5, 0.5, 0.5, 0.9, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5
      );
      const eliteCommDefense = createDefensiveVulnerability(
        0.2, 0.2, 0.2, 0.1, 0.2, 0.2, 0.3, 0.3, 0.2, 0.8, 0.8, 0.9, 0.9
      );

      const input: SchemeStressorsInputForSide = {
        offensiveScheme: motionOffense,
        defensiveVulnerability: eliteCommDefense,
      };

      const result = computeSchemeStressorsEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(0);
    });

    it("gives negative edge when vanilla offense vs well-prepared defense", () => {
      const vanillaOffense = createOffensiveScheme(
        "gap", "proStyle",
        0.2, 0.8, 0.2, 0.3, 0.2, 0.3, 0.4, 0.3, 0.5, 0.4, 0.6
      );
      const wellPreparedDefense = createDefensiveVulnerability(
        0.2, 0.2, 0.2, 0.2, 0.2, 0.3, 0.3, 0.3, 0.2, 0.8, 0.9, 0.9, 0.9
      );

      const input: SchemeStressorsInputForSide = {
        offensiveScheme: vanillaOffense,
        defensiveVulnerability: wellPreparedDefense,
      };

      const result = computeSchemeStressorsEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(0);
    });
  });

  describe("computeSchemeStressorsEdgeForSide - Structural adaptability dampening", () => {
    it("dampens positive edge with high DC adaptability", () => {
      const stressorOffense = createOffensiveScheme(
        "zone", "spreadQuick",
        0.9, 0.1, 0.9, 0.8, 0.9, 0.8, 0.8, 0.8, 0.7, 0.5, 0.8
      );
      const vulnerableButAdaptable = createDefensiveVulnerability(
        0.9, 0.9, 0.8, 0.9, 0.8, 0.8, 0.5, 0.7, 0.8, 0.9, 0.4, 0.4, 0.5
      );
      const vulnerableNotAdaptable = createDefensiveVulnerability(
        0.9, 0.9, 0.8, 0.9, 0.8, 0.8, 0.5, 0.7, 0.8, 0.2, 0.4, 0.4, 0.5
      );

      const inputAdaptable: SchemeStressorsInputForSide = {
        offensiveScheme: stressorOffense,
        defensiveVulnerability: vulnerableButAdaptable,
      };

      const inputNotAdaptable: SchemeStressorsInputForSide = {
        offensiveScheme: stressorOffense,
        defensiveVulnerability: vulnerableNotAdaptable,
      };

      const resultAdaptable = computeSchemeStressorsEdgeForSide(inputAdaptable);
      const resultNotAdaptable = computeSchemeStressorsEdgeForSide(inputNotAdaptable);

      // High adaptability should dampen the advantage
      expect(resultAdaptable.edgeScore).toBeLessThan(resultNotAdaptable.edgeScore);
    });
  });

  describe("computeSchemeStressorsEdgeForSide - Output constraints", () => {
    it("clamps edgeScore to [-1, 1]", () => {
      // Extreme offensive advantage
      const extremeOffense = createOffensiveScheme(
        "zone", "spreadQuick",
        1.0, 0.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0
      );
      const extremelyVulnerable = createDefensiveVulnerability(
        1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0.0, 0.0, 0.0, 0.0
      );

      const offenseInput: SchemeStressorsInputForSide = {
        offensiveScheme: extremeOffense,
        defensiveVulnerability: extremelyVulnerable,
      };

      const offenseResult = computeSchemeStressorsEdgeForSide(offenseInput);
      expect(offenseResult.edgeScore).toBeGreaterThanOrEqual(-1);
      expect(offenseResult.edgeScore).toBeLessThanOrEqual(1);

      // Extreme defensive advantage
      const vanillaOffense = createOffensiveScheme(
        "gap", "proStyle",
        0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0
      );
      const invulnerableDefense = createDefensiveVulnerability(
        0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0, 1.0
      );

      const defenseInput: SchemeStressorsInputForSide = {
        offensiveScheme: vanillaOffense,
        defensiveVulnerability: invulnerableDefense,
      };

      const defenseResult = computeSchemeStressorsEdgeForSide(defenseInput);
      expect(defenseResult.edgeScore).toBeGreaterThanOrEqual(-1);
      expect(defenseResult.edgeScore).toBeLessThanOrEqual(1);
    });
  });

  describe("computeSchemeStressorsEdgeForSide - Reason strings", () => {
    it("includes stressors when edge is strongly positive", () => {
      const stressorOffense = createOffensiveScheme(
        "zone", "spreadQuick",
        0.9, 0.1, 0.9, 0.8, 0.9, 0.8, 0.8, 0.8, 0.7, 0.5, 0.8
      );
      const vulnerableDefense = createDefensiveVulnerability(
        0.9, 0.9, 0.8, 0.9, 0.8, 0.8, 0.5, 0.7, 0.8, 0.3, 0.4, 0.4, 0.5
      );

      const input: SchemeStressorsInputForSide = {
        offensiveScheme: stressorOffense,
        defensiveVulnerability: vulnerableDefense,
      };

      const result = computeSchemeStressorsEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0.15);
      expect(result.primaryStressors.length).toBeGreaterThan(0);
      expect(result.primaryComfortZones.length).toBe(0);
    });

    it("includes comfort zones when edge is negative", () => {
      const vanillaOffense = createOffensiveScheme(
        "gap", "proStyle",
        0.1, 0.9, 0.1, 0.2, 0.1, 0.2, 0.3, 0.2, 0.4, 0.3, 0.5
      );
      const eliteDefense = createDefensiveVulnerability(
        0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.2, 0.2, 0.1, 0.9, 0.9, 0.9, 0.9
      );

      const input: SchemeStressorsInputForSide = {
        offensiveScheme: vanillaOffense,
        defensiveVulnerability: eliteDefense,
      };

      const result = computeSchemeStressorsEdgeForSide(input);
      // Verify it's negative and comfort zones exist when strongly negative
      expect(result.edgeScore).toBeLessThan(0);
      expect(result.primaryStressors.length).toBe(0);
      // Only expect comfort zones if edge is strongly negative
      if (result.edgeScore < -0.15) {
        expect(result.primaryComfortZones.length).toBeGreaterThan(0);
      }
    });

    it("returns empty reason arrays when edge is near neutral", () => {
      const offense = createOffensiveScheme(
        "zone", "spreadQuick",
        0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5
      );
      const defense = createDefensiveVulnerability(
        0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5
      );

      const input: SchemeStressorsInputForSide = {
        offensiveScheme: offense,
        defensiveVulnerability: defense,
      };

      const result = computeSchemeStressorsEdgeForSide(input);
      expect(Math.abs(result.edgeScore)).toBeLessThan(0.15);
      expect(result.primaryStressors.length).toBe(0);
      expect(result.primaryComfortZones.length).toBe(0);
    });
  });
});
