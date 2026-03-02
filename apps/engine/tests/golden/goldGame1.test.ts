import { describe, it, expect } from "vitest";
import { runMetricsForGame } from "../../src/pipeline/runMetricsForGame";
import { buildGoldenGame } from "../helpers/gameBuilder";

/**
 * GOLD GAME 1: IRON FAVORITE (STRUCTURAL SMASH)
 *
 * Scenario:
 * - Favorite: Dominant trenches, strong scheme, great red zone, strong clock control
 * - Dog: Poor OL, weak pass rush, low explosives, no WR/CB mismatch, low volatility
 *
 * This represents a clear mismatch where the favorite should easily cover the spread
 * and the dog has minimal upset potential.
 */
describe("Gold Game 1: Iron Favorite (Structural Smash)", () => {
  it("should produce high spreadEdge and low upsetRisk for dominant favorite", () => {
    const game = buildGoldenGame({
      gameId: "GOLD1-IRON-FAV",
      favoriteIsHome: true,
      homeTeam: {
        teamId: "IRON-FAV",
        // Dominant trenches
        olPassStrength: 0.85,
        olRunStrength: 0.90,
        dlPassRushStrength: 0.80,
        dlRunStopStrength: 0.85,

        // Strong scheme and script control
        runLean: 0.6,
        schemeVerticality: 0.7,
        pace: 0.4,                    // Slow, methodical
        protectLeadTendency: 0.85,    // Excellent at protecting leads
        comebackTendency: 0.6,

        // Solid explosives
        wrExplosiveness: 0.70,
        rbExplosiveness: 0.75,
        qbAggressiveness: 0.60,

        // Low volatility (disciplined)
        aggression: 0.5,
        mistakeProneness: 0.25,       // Very disciplined
        ballSecurity: 0.85,
        sackSensitivity: 0.35,

        // Excellent red zone
        rzRunPush: 0.85,
        rzCondensedWrValue: 0.75,
        rzTeUtility: 0.80,
        rzDiscipline: 0.90,
        rzGapIntegrity: 0.80,
        rzPassContest: 0.75,
        rzCompressionSkill: 0.75,
        rzStopRate: 0.80,

        // Balanced special teams
        stReturnThreat: 0.5,
        stReturnLiability: 0.4,
        stKickerStability: 0.85,
        stPunterStability: 0.80,
        stBlockMuffRisk: 0.20,
        stCoverageDiscipline: 0.75,

        wrArchetypes: ["contested", "technician", "bully"],
        cbArchetypes: ["press-man", "physical-zone", "match-zone"],

        passRushDeception: 0.75,
        passProtectionAnticipation: 0.80,
      },
      awayTeam: {
        teamId: "WEAK-DOG",
        // Weak trenches
        olPassStrength: 0.30,
        olRunStrength: 0.35,
        dlPassRushStrength: 0.35,
        dlRunStopStrength: 0.40,

        // Weak scheme
        runLean: 0.5,
        schemeVerticality: 0.4,
        pace: 0.6,                    // Faster (forced to play from behind)
        protectLeadTendency: 0.4,
        comebackTendency: 0.45,

        // Low explosives
        wrExplosiveness: 0.35,
        rbExplosiveness: 0.40,
        qbAggressiveness: 0.45,

        // Higher volatility
        aggression: 0.6,
        mistakeProneness: 0.65,
        ballSecurity: 0.40,
        sackSensitivity: 0.70,

        // Poor red zone
        rzRunPush: 0.35,
        rzCondensedWrValue: 0.40,
        rzTeUtility: 0.35,
        rzDiscipline: 0.60,
        rzGapIntegrity: 0.40,
        rzPassContest: 0.45,
        rzCompressionSkill: 0.40,
        rzStopRate: 0.45,

        // Weak special teams
        stReturnThreat: 0.4,
        stReturnLiability: 0.6,
        stKickerStability: 0.65,
        stPunterStability: 0.65,
        stBlockMuffRisk: 0.35,
        stCoverageDiscipline: 0.50,

        wrArchetypes: ["speedster", "technician"],
        cbArchetypes: ["off-man", "bail-deep"],

        passRushDeception: 0.40,
        passProtectionAnticipation: 0.35,
      },
      // Neutral contextual factors
      temperatureF: 65,
      windMph: 5,
      precipitation: 'none',
      fieldType: 'turf',
      flagHappyIndex: 0.5,
      homeCookIndex: 0.5,
    });

    const result = runMetricsForGame(game, "IRON-FAV");

    // Assertions
    // Favorite should have high spread edge (likely to cover)
    expect(result.spreadEdge.score).toBeGreaterThanOrEqual(0.40);
    expect(result.spreadEdge.score).toBeLessThanOrEqual(0.80);

    // Dog should have low upset risk (dominant favorite)
    expect(result.upset.riskScore).toBeGreaterThanOrEqual(0.05);
    expect(result.upset.riskScore).toBeLessThanOrEqual(0.40);

    // Spread edge reasons should be present
    expect(result.spreadEdge.reasons.length).toBeGreaterThan(0);
  });
});
