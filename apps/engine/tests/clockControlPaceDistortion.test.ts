import { describe, it, expect } from "vitest";
import { computeClockControlPaceEdgeForSide } from "../src/metrics/clockControlPaceDistortion";
import type {
  ClockControlPaceInputForSide,
  OffensivePaceProfile,
  DefensivePaceProfile,
  ClockControlContextForSide,
} from "../src/types/game";

// Helper to create offensive pace profile
function createOffensivePace(
  baselineTempo: number,
  tempoFlexibility: number,
  runRateNeutral: number,
  earlyDownSuccessRate: number,
  runRateWhenLeading: number,
  fourMinuteOffenseEffectiveness: number,
  explosiveRateWhenLeading: number,
  passRateWhenTrailing: number,
  twoMinuteOffenseEffectiveness: number,
  comebackExplosivePassRate: number,
  thirdDownConversionRate: number,
  averageDriveLengthPlays: number,
  penaltyRatePaceSituations: number
): OffensivePaceProfile {
  return {
    baselineTempo,
    tempoFlexibility,
    runRateNeutral,
    earlyDownSuccessRate,
    runRateWhenLeading,
    fourMinuteOffenseEffectiveness,
    explosiveRateWhenLeading,
    passRateWhenTrailing,
    twoMinuteOffenseEffectiveness,
    comebackExplosivePassRate,
    thirdDownConversionRate,
    averageDriveLengthPlays,
    penaltyRatePaceSituations,
  };
}

// Helper to create defensive pace profile
function createDefensivePace(
  conditioningIndex: number,
  depthQualityFrontSeven: number,
  depthQualitySecondary: number,
  substitutionReliability: number,
  longDriveSuccessRateAllowed: number,
  fourMinuteDefenseQuality: number,
  vsTempoVulnerability: number,
  bustRateVsTempo: number,
  explosiveAllowedVsTempo: number,
  preventDefenseQuality: number,
  twoMinuteDefenseQuality: number
): DefensivePaceProfile {
  return {
    conditioningIndex,
    depthQualityFrontSeven,
    depthQualitySecondary,
    substitutionReliability,
    longDriveSuccessRateAllowed,
    fourMinuteDefenseQuality,
    vsTempoVulnerability,
    bustRateVsTempo,
    explosiveAllowedVsTempo,
    preventDefenseQuality,
    twoMinuteDefenseQuality,
  };
}

// Helper to create context
function createContext(
  spreadFavorite: boolean,
  spreadMagnitude: number,
  totalPointsExpectation: number,
  homeOffense: boolean,
  crowdNoiseAgainstOffense: number
): ClockControlContextForSide {
  return {
    spreadFavorite,
    spreadMagnitude,
    totalPointsExpectation,
    homeOffense,
    crowdNoiseAgainstOffense,
  };
}

describe("clockControlPaceDistortion", () => {
  describe("computeClockControlPaceEdgeForSide - Neutral matchups", () => {
    it("returns near zero for neutral offense and defense profiles", () => {
      const offense = createOffensivePace(
        0.5, 0.5, 0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5,
        0.15
      );
      const defense = createDefensivePace(
        0.5, 0.5, 0.5, 0.5,
        0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5
      );
      const context = createContext(false, 0.3, 0.5, true, 0.3);

      const input: ClockControlPaceInputForSide = {
        offensePace: offense,
        defensePace: defense,
        context,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(Math.abs(result.edgeScore)).toBeLessThan(0.2);
    });
  });

  describe("computeClockControlPaceEdgeForSide - Offense advantage", () => {
    it("returns positive edge for elite 4-minute offense (favorite) vs weak late-game defense", () => {
      const eliteFourMinuteOffense = createOffensivePace(
        0.5, 0.8, 0.6, 0.7,  // good baseline, high flexibility
        0.8, 0.85, 0.7,  // elite 4-minute, high run rate when leading
        0.5, 0.5, 0.5,  // neutral 2-minute
        0.7, 0.8,  // good 3rd down, long drives
        0.1  // low penalty rate
      );
      const weakLateDefense = createDefensivePace(
        0.4, 0.4, 0.4, 0.4,  // poor conditioning/depth
        0.7, 0.3,  // allows long drives, weak 4-minute defense
        0.5, 0.5, 0.5,  // neutral tempo resistance
        0.4, 0.4  // weak prevent & 2-minute defense
      );
      const favoriteContext = createContext(
        true,   // is favorite
        0.6,    // decent spread
        0.3,    // low total (good for grind)
        true,
        0.3
      );

      const input: ClockControlPaceInputForSide = {
        offensePace: eliteFourMinuteOffense,
        defensePace: weakLateDefense,
        context: favoriteContext,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0.2);
      expect(result.edgeScore).toBeLessThanOrEqual(1);
      expect(result.primaryAdvantages.length).toBeGreaterThan(0);
    });

    it("returns positive edge for elite 2-minute/tempo offense (underdog) vs tempo-vulnerable defense", () => {
      const eliteTwoMinuteOffense = createOffensivePace(
        0.8, 0.8, 0.4, 0.7,  // fast baseline, flexible
        0.4, 0.5, 0.5,  // neutral 4-minute
        0.8, 0.85, 0.8,  // elite 2-minute & comeback passing
        0.7, 0.5,  // good 3rd down
        0.1  // low penalty rate
      );
      const tempoVulnerableDefense = createDefensivePace(
        0.4, 0.5, 0.5, 0.4,  // mediocre conditioning/subs
        0.5, 0.5,  // neutral 4-minute
        0.7, 0.6, 0.6,  // very vulnerable to tempo
        0.4, 0.4  // weak prevent & 2-minute
      );
      const underdogContext = createContext(
        false,  // is underdog
        0.6,    // decent spread
        0.8,    // high total (shootout)
        true,
        0.3
      );

      const input: ClockControlPaceInputForSide = {
        offensePace: eliteTwoMinuteOffense,
        defensePace: tempoVulnerableDefense,
        context: underdogContext,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0.15);
      expect(result.edgeScore).toBeLessThanOrEqual(1);
      expect(result.primaryAdvantages.length).toBeGreaterThan(0);
    });

    it("gives positive edge when high tempo flexibility exploits rigid defense", () => {
      const flexibleOffense = createOffensivePace(
        0.6, 0.9, 0.5, 0.7,  // high flexibility is key
        0.7, 0.7, 0.6,  // good at both 4-minute
        0.7, 0.7, 0.7,  // and 2-minute
        0.7, 0.7,
        0.1
      );
      const rigidDefense = createDefensivePace(
        0.5, 0.5, 0.5, 0.4,  // poor substitution reliability
        0.5, 0.5,
        0.6, 0.5, 0.5,  // vulnerable to pace changes
        0.5, 0.5
      );
      const context = createContext(false, 0.4, 0.5, true, 0.3);

      const input: ClockControlPaceInputForSide = {
        offensePace: flexibleOffense,
        defensePace: rigidDefense,
        context,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0.1);
      // Edge exists but may not be strong enough to populate advantages
    });
  });

  describe("computeClockControlPaceEdgeForSide - Defense advantage", () => {
    it("returns negative edge for weak 4-minute offense (favorite) vs elite late-game defense", () => {
      const weak4MinOffense = createOffensivePace(
        0.5, 0.4, 0.5, 0.4,  // low flexibility
        0.5, 0.3, 0.4,  // weak 4-minute offense
        0.5, 0.5, 0.5,
        0.4, 0.4,  // poor 3rd down
        0.3  // high penalty rate
      );
      const elite4MinDefense = createDefensivePace(
        0.8, 0.8, 0.8, 0.8,  // elite conditioning/depth
        0.3, 0.85,  // stops long drives, elite 4-minute D
        0.4, 0.3, 0.3,  // resists tempo well
        0.7, 0.7
      );
      const favoriteContext = createContext(
        true,   // is favorite
        0.6,
        0.3,    // low total - should help bleed clock but offense is weak
        true,
        0.3
      );

      const input: ClockControlPaceInputForSide = {
        offensePace: weak4MinOffense,
        defensePace: elite4MinDefense,
        context: favoriteContext,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(-0.15);
      expect(result.edgeScore).toBeGreaterThanOrEqual(-1);
      expect(result.primaryRisks.length).toBeGreaterThan(0);
    });

    it("returns negative edge when well-conditioned deep defense resists pace offense", () => {
      const tempoOffense = createOffensivePace(
        0.8, 0.6, 0.4, 0.6,
        0.4, 0.5, 0.5,
        0.7, 0.7, 0.7,
        0.6, 0.5,
        0.15
      );
      const deepConditionedDefense = createDefensivePace(
        0.9, 0.85, 0.85, 0.9,  // elite depth & conditioning
        0.4, 0.7,
        0.3, 0.2, 0.3,  // resists tempo very well
        0.7, 0.8
      );
      const context = createContext(false, 0.5, 0.7, true, 0.3);

      const input: ClockControlPaceInputForSide = {
        offensePace: tempoOffense,
        defensePace: deepConditionedDefense,
        context,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(0);
      expect(result.primaryRisks.length).toBeGreaterThan(0);
    });

    it("gives negative edge when weak 2-minute offense (underdog) faces elite 2-minute defense", () => {
      const weak2MinOffense = createOffensivePace(
        0.4, 0.4, 0.6, 0.5,
        0.6, 0.6, 0.5,
        0.6, 0.3, 0.4,  // weak 2-minute effectiveness
        0.4, 0.5,
        0.2
      );
      const elite2MinDefense = createDefensivePace(
        0.7, 0.7, 0.7, 0.7,
        0.5, 0.6,
        0.4, 0.3, 0.3,
        0.8, 0.85  // elite prevent & 2-minute defense
      );
      const underdogContext = createContext(
        false,  // underdog
        0.6,
        0.7,
        true,
        0.3
      );

      const input: ClockControlPaceInputForSide = {
        offensePace: weak2MinOffense,
        defensePace: elite2MinDefense,
        context: underdogContext,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(-0.1);
      expect(result.primaryRisks.length).toBeGreaterThan(0);
    });
  });

  describe("computeClockControlPaceEdgeForSide - Context adjustments", () => {
    it("gives small boost to favorite with 4-minute strength in low total game", () => {
      const good4MinOffense = createOffensivePace(
        0.5, 0.7, 0.6, 0.7,
        0.7, 0.75, 0.7,
        0.5, 0.5, 0.5,
        0.7, 0.7,
        0.1
      );
      const neutralDefense = createDefensivePace(
        0.5, 0.5, 0.5, 0.5,
        0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5
      );
      const favoriteInLowTotal = createContext(
        true,   // favorite
        0.7,    // big favorite
        0.2,    // low total
        true,
        0.3
      );

      const input: ClockControlPaceInputForSide = {
        offensePace: good4MinOffense,
        defensePace: neutralDefense,
        context: favoriteInLowTotal,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0);
    });

    it("gives small boost to underdog with 2-minute strength in high total game", () => {
      const good2MinOffense = createOffensivePace(
        0.7, 0.7, 0.4, 0.7,
        0.5, 0.5, 0.5,
        0.7, 0.75, 0.75,
        0.7, 0.5,
        0.1
      );
      const neutralDefense = createDefensivePace(
        0.5, 0.5, 0.5, 0.5,
        0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5
      );
      const underdogInHighTotal = createContext(
        false,  // underdog
        0.7,    // big underdog
        0.85,   // high total (shootout)
        true,
        0.3
      );

      const input: ClockControlPaceInputForSide = {
        offensePace: good2MinOffense,
        defensePace: neutralDefense,
        context: underdogInHighTotal,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0);
    });

    it("penalizes offense for high crowd noise", () => {
      const goodOffense = createOffensivePace(
        0.7, 0.7, 0.5, 0.7,
        0.6, 0.7, 0.6,
        0.7, 0.7, 0.7,
        0.7, 0.7,
        0.1
      );
      const weakDefense = createDefensivePace(
        0.4, 0.4, 0.4, 0.4,
        0.6, 0.4,
        0.6, 0.6, 0.6,
        0.4, 0.4
      );
      const highNoiseContext = createContext(
        false,
        0.5,
        0.5,
        false,  // away offense
        0.9     // very high noise
      );

      const input: ClockControlPaceInputForSide = {
        offensePace: goodOffense,
        defensePace: weakDefense,
        context: highNoiseContext,
      };

      const result = computeClockControlPaceEdgeForSide(input);

      // Even with good offense vs weak defense, high noise should hurt
      // Compare to low noise scenario
      const lowNoiseContext = createContext(false, 0.5, 0.5, true, 0.2);
      const lowNoiseInput: ClockControlPaceInputForSide = {
        offensePace: goodOffense,
        defensePace: weakDefense,
        context: lowNoiseContext,
      };
      const lowNoiseResult = computeClockControlPaceEdgeForSide(lowNoiseInput);

      expect(result.edgeScore).toBeLessThan(lowNoiseResult.edgeScore);
    });

    it("gives small home field comfort bonus", () => {
      const neutralOffense = createOffensivePace(
        0.5, 0.5, 0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5,
        0.15
      );
      const neutralDefense = createDefensivePace(
        0.5, 0.5, 0.5, 0.5,
        0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5
      );
      const homeContext = createContext(false, 0.4, 0.5, true, 0.3);
      const awayContext = createContext(false, 0.4, 0.5, false, 0.7);

      const homeInput: ClockControlPaceInputForSide = {
        offensePace: neutralOffense,
        defensePace: neutralDefense,
        context: homeContext,
      };

      const awayInput: ClockControlPaceInputForSide = {
        offensePace: neutralOffense,
        defensePace: neutralDefense,
        context: awayContext,
      };

      const homeResult = computeClockControlPaceEdgeForSide(homeInput);
      const awayResult = computeClockControlPaceEdgeForSide(awayInput);

      // Home should be slightly better
      expect(homeResult.edgeScore).toBeGreaterThan(awayResult.edgeScore);
    });
  });

  describe("computeClockControlPaceEdgeForSide - Sloppiness penalty", () => {
    it("penalizes offense for high penalty rate in pace situations", () => {
      const sloppyOffense = createOffensivePace(
        0.7, 0.7, 0.5, 0.7,
        0.6, 0.7, 0.6,
        0.7, 0.7, 0.7,
        0.7, 0.7,
        0.4  // high penalty rate
      );
      const cleanOffense = createOffensivePace(
        0.7, 0.7, 0.5, 0.7,
        0.6, 0.7, 0.6,
        0.7, 0.7, 0.7,
        0.7, 0.7,
        0.05  // low penalty rate
      );
      const defense = createDefensivePace(
        0.5, 0.5, 0.5, 0.5,
        0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5
      );
      const context = createContext(false, 0.4, 0.5, true, 0.3);

      const sloppyInput: ClockControlPaceInputForSide = {
        offensePace: sloppyOffense,
        defensePace: defense,
        context,
      };

      const cleanInput: ClockControlPaceInputForSide = {
        offensePace: cleanOffense,
        defensePace: defense,
        context,
      };

      const sloppyResult = computeClockControlPaceEdgeForSide(sloppyInput);
      const cleanResult = computeClockControlPaceEdgeForSide(cleanInput);

      expect(sloppyResult.edgeScore).toBeLessThan(cleanResult.edgeScore);
    });
  });

  describe("computeClockControlPaceEdgeForSide - Output structure", () => {
    it("clamps edge score to [-1, 1]", () => {
      const eliteOffense = createOffensivePace(
        0.95, 0.95, 0.7, 0.95,
        0.9, 0.95, 0.9,
        0.9, 0.95, 0.95,
        0.95, 0.9,
        0.05
      );
      const terribleDefense = createDefensivePace(
        0.1, 0.1, 0.1, 0.1,
        0.9, 0.1,
        0.9, 0.9, 0.9,
        0.1, 0.1
      );
      const context = createContext(false, 0.8, 0.8, true, 0.2);

      const input: ClockControlPaceInputForSide = {
        offensePace: eliteOffense,
        defensePace: terribleDefense,
        context,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThanOrEqual(-1);
      expect(result.edgeScore).toBeLessThanOrEqual(1);
    });

    it("includes advantages when edge is strongly positive", () => {
      const strongOffense = createOffensivePace(
        0.8, 0.85, 0.6, 0.8,
        0.8, 0.85, 0.75,
        0.8, 0.85, 0.8,
        0.8, 0.8,
        0.1
      );
      const weakDefense = createDefensivePace(
        0.3, 0.3, 0.3, 0.3,
        0.7, 0.3,
        0.7, 0.7, 0.7,
        0.3, 0.3
      );
      const context = createContext(true, 0.6, 0.3, true, 0.3);

      const input: ClockControlPaceInputForSide = {
        offensePace: strongOffense,
        defensePace: weakDefense,
        context,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(result.edgeScore).toBeGreaterThan(0.15);
      expect(result.primaryAdvantages.length).toBeGreaterThan(0);
      expect(result.primaryRisks.length).toBe(0);
    });

    it("includes risks when edge is strongly negative", () => {
      const weakOffense = createOffensivePace(
        0.3, 0.3, 0.5, 0.3,
        0.5, 0.3, 0.3,
        0.5, 0.3, 0.3,
        0.3, 0.3,
        0.35
      );
      const strongDefense = createDefensivePace(
        0.85, 0.85, 0.85, 0.85,
        0.3, 0.85,
        0.2, 0.2, 0.2,
        0.85, 0.85
      );
      const context = createContext(true, 0.6, 0.3, true, 0.3);

      const input: ClockControlPaceInputForSide = {
        offensePace: weakOffense,
        defensePace: strongDefense,
        context,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(result.edgeScore).toBeLessThan(-0.15);
      expect(result.primaryAdvantages.length).toBe(0);
      expect(result.primaryRisks.length).toBeGreaterThan(0);
    });

    it("returns empty reason arrays when edge is near neutral", () => {
      const offense = createOffensivePace(
        0.5, 0.5, 0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5,
        0.15
      );
      const defense = createDefensivePace(
        0.5, 0.5, 0.5, 0.5,
        0.5, 0.5,
        0.5, 0.5, 0.5,
        0.5, 0.5
      );
      const context = createContext(false, 0.3, 0.5, true, 0.3);

      const input: ClockControlPaceInputForSide = {
        offensePace: offense,
        defensePace: defense,
        context,
      };

      const result = computeClockControlPaceEdgeForSide(input);
      expect(Math.abs(result.edgeScore)).toBeLessThan(0.2);
      expect(result.primaryAdvantages.length).toBe(0);
      expect(result.primaryRisks.length).toBe(0);
    });
  });
});
