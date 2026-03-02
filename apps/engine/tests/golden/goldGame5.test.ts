import { describe, it, expect } from "vitest";
import { runMetricsForGame } from "../../src/pipeline/runMetricsForGame";
import { buildGoldenGame } from "../helpers/gameBuilder";

/**
 * GOLD GAME 5: STRUCTURAL FAVORITE vs EXPLOSIVE DOG
 *
 * Scenario:
 * - Favorite: Better trenches, game-state fit, clock control (grind it out)
 * - Dog: Strong explosive edge and WR/CB archetype advantage (big play potential)
 * - Weather/refs/volatility neutral
 *
 * This represents a classic "power vs finesse" matchup where the favorite
 * has structural advantages but the dog has explosive playmaking ability.
 */
describe("Gold Game 5: Structural Favorite vs Explosive Dog", () => {
  it("should show moderate spreadEdge and moderate upsetRisk", () => {
    const game = buildGoldenGame({
      gameId: "GOLD5-STRUCTURE-VS-EXPLOSIVES",
      favoriteIsHome: true,
      homeTeam: {
        teamId: "STRUCTURAL-FAV",
        // Strong trenches
        olPassStrength: 0.70,
        olRunStrength: 0.75,
        dlPassRushStrength: 0.65,
        dlRunStopStrength: 0.70,

        // Run-heavy, clock-control script
        runLean: 0.65,
        schemeVerticality: 0.45,
        pace: 0.35,                   // Slow, methodical
        protectLeadTendency: 0.80,    // Excellent at grinding leads
        comebackTendency: 0.50,

        // Moderate explosives (not the strength)
        wrExplosiveness: 0.50,
        rbExplosiveness: 0.60,
        qbAggressiveness: 0.45,

        // Low volatility (disciplined)
        aggression: 0.45,
        mistakeProneness: 0.35,
        ballSecurity: 0.80,
        sackSensitivity: 0.40,

        // Good red zone
        rzRunPush: 0.75,
        rzCondensedWrValue: 0.60,
        rzTeUtility: 0.70,
        rzDiscipline: 0.85,
        rzGapIntegrity: 0.70,
        rzPassContest: 0.60,
        rzCompressionSkill: 0.65,
        rzStopRate: 0.70,

        stReturnThreat: 0.50,
        stReturnLiability: 0.45,
        stKickerStability: 0.80,
        stPunterStability: 0.80,
        stBlockMuffRisk: 0.25,
        stCoverageDiscipline: 0.70,

        // Solid but not explosive WRs
        wrArchetypes: ["contested", "technician", "bully"],
        cbArchetypes: ["physical-zone", "match-zone"],  // Vulnerable to speed

        passRushDeception: 0.60,
        passProtectionAnticipation: 0.70,
      },
      awayTeam: {
        teamId: "EXPLOSIVE-DOG",
        // Weaker trenches
        olPassStrength: 0.50,
        olRunStrength: 0.45,
        dlPassRushStrength: 0.55,
        dlRunStopStrength: 0.50,

        // Pass-heavy, vertical attack
        runLean: 0.35,
        schemeVerticality: 0.80,      // Very vertical
        pace: 0.70,                   // Fast tempo
        protectLeadTendency: 0.45,
        comebackTendency: 0.75,

        // HIGH explosives (key strength)
        wrExplosiveness: 0.85,        // Elite explosive receivers
        rbExplosiveness: 0.70,
        qbAggressiveness: 0.80,

        // Moderate volatility
        aggression: 0.65,
        mistakeProneness: 0.55,
        ballSecurity: 0.60,
        sackSensitivity: 0.60,

        // Moderate red zone
        rzRunPush: 0.45,
        rzCondensedWrValue: 0.65,
        rzTeUtility: 0.50,
        rzDiscipline: 0.70,
        rzGapIntegrity: 0.50,
        rzPassContest: 0.55,
        rzCompressionSkill: 0.50,
        rzStopRate: 0.50,

        stReturnThreat: 0.65,
        stReturnLiability: 0.50,
        stKickerStability: 0.75,
        stPunterStability: 0.75,
        stBlockMuffRisk: 0.30,
        stCoverageDiscipline: 0.60,

        // Elite explosive WR room
        wrArchetypes: ["speedster", "slot-burner", "deep-specialist"],
        cbArchetypes: ["press-man", "off-man"],

        passRushDeception: 0.55,
        passProtectionAnticipation: 0.50,
      },
      // Neutral conditions
      temperatureF: 65,
      windMph: 7,
      precipitation: 'none',
      fieldType: 'turf',
      flagHappyIndex: 0.5,
      homeCookIndex: 0.5,
    });

    const result = runMetricsForGame(game, "STRUCTURAL-FAV");

    // Assertions
    // Spread edge should be moderate positive (structural advantages)
    expect(result.spreadEdge.score).toBeGreaterThanOrEqual(0.20);
    expect(result.spreadEdge.score).toBeLessThanOrEqual(0.45);

    // Upset risk should be moderate (dog has explosive potential)
    expect(result.upset.riskScore).toBeGreaterThanOrEqual(0.35);
    expect(result.upset.riskScore).toBeLessThanOrEqual(0.55);

    // Reasons should be present
    expect(result.spreadEdge.reasons.length).toBeGreaterThan(0);
  });
});
