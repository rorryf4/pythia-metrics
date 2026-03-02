import { describe, it, expect } from "vitest";
import { runMetricsForGame } from "../../src/pipeline/runMetricsForGame";
import { buildGoldenGame } from "../helpers/gameBuilder";

/**
 * GOLD GAME 2: FAVORITE WINS BUT DOESN'T COVER (SCRIPT FAILURE)
 *
 * Scenario:
 * - Favorite: Better overall talent, but:
 *   - Weak red zone finishing (settles for FGs)
 *   - Mediocre clock control
 *   - Bad game-state fit (struggles if game stays compressed)
 * - Dog: Grindy, run-heavy, keeps games close even when losing
 *
 * This represents a scenario where the favorite is likely to win but struggle
 * to cover the spread due to execution issues and script mismatch.
 */
describe("Gold Game 2: Favorite Wins But Doesn't Cover (Script Failure)", () => {
  it("should produce near-neutral spreadEdge and modest upsetRisk", () => {
    const game = buildGoldenGame({
      gameId: "GOLD2-SCRIPT-FAIL",
      favoriteIsHome: false,  // Away favorite
      homeTeam: {
        teamId: "GRINDY-DOG",
        // Decent trenches (run-focused)
        olPassStrength: 0.45,
        olRunStrength: 0.65,
        dlPassRushStrength: 0.50,
        dlRunStopStrength: 0.60,

        // Run-heavy, clock-chewing script
        runLean: 0.75,                // Heavy run lean
        schemeVerticality: 0.35,      // Not vertical
        pace: 0.30,                   // Very slow
        protectLeadTendency: 0.70,
        comebackTendency: 0.40,

        // Low explosives (grind it out)
        wrExplosiveness: 0.35,
        rbExplosiveness: 0.55,
        qbAggressiveness: 0.35,

        // Disciplined, low volatility
        aggression: 0.40,
        mistakeProneness: 0.35,
        ballSecurity: 0.75,
        sackSensitivity: 0.45,

        // Decent red zone defense (keeps it close)
        rzRunPush: 0.50,
        rzCondensedWrValue: 0.40,
        rzTeUtility: 0.45,
        rzDiscipline: 0.80,
        rzGapIntegrity: 0.65,
        rzPassContest: 0.60,
        rzCompressionSkill: 0.60,
        rzStopRate: 0.70,             // Forces FGs

        stReturnThreat: 0.45,
        stReturnLiability: 0.50,
        stKickerStability: 0.75,
        stPunterStability: 0.75,
        stBlockMuffRisk: 0.25,
        stCoverageDiscipline: 0.65,

        wrArchetypes: ["contested", "technician"],
        cbArchetypes: ["physical-zone", "match-zone"],

        passRushDeception: 0.50,
        passProtectionAnticipation: 0.55,
      },
      awayTeam: {
        teamId: "FLAWED-FAV",
        // Good trenches
        olPassStrength: 0.70,
        olRunStrength: 0.60,
        dlPassRushStrength: 0.65,
        dlRunStopStrength: 0.60,

        // Pass-heavy scheme but poor red zone execution
        runLean: 0.35,
        schemeVerticality: 0.70,
        pace: 0.65,                   // Fast tempo
        protectLeadTendency: 0.50,    // Mediocre at protecting leads
        comebackTendency: 0.65,

        // Good explosives between 20s
        wrExplosiveness: 0.70,
        rbExplosiveness: 0.55,
        qbAggressiveness: 0.70,

        // Moderate volatility
        aggression: 0.65,
        mistakeProneness: 0.55,
        ballSecurity: 0.60,
        sackSensitivity: 0.50,

        // WEAK red zone finishing (key flaw)
        rzRunPush: 0.35,              // Can't push it in
        rzCondensedWrValue: 0.40,
        rzTeUtility: 0.35,
        rzDiscipline: 0.65,
        rzGapIntegrity: 0.55,
        rzPassContest: 0.50,
        rzCompressionSkill: 0.50,
        rzStopRate: 0.50,

        stReturnThreat: 0.55,
        stReturnLiability: 0.45,
        stKickerStability: 0.80,
        stPunterStability: 0.75,
        stBlockMuffRisk: 0.25,
        stCoverageDiscipline: 0.65,

        wrArchetypes: ["speedster", "slot-burner", "technician"],
        cbArchetypes: ["off-man", "press-man"],

        passRushDeception: 0.60,
        passProtectionAnticipation: 0.65,
      },
      // Neutral conditions
      temperatureF: 60,
      windMph: 8,
      precipitation: 'none',
      fieldType: 'grass',
      flagHappyIndex: 0.5,
      homeCookIndex: 0.5,
    });

    const result = runMetricsForGame(game, "SCRIPT-FAIL-FAV");

    // Assertions
    // Spread edge should be near-neutral or slightly negative
    // (favorite likely wins but doesn't cover due to script issues)
    expect(result.spreadEdge.score).toBeGreaterThanOrEqual(-0.20);
    expect(result.spreadEdge.score).toBeLessThanOrEqual(0.10);

    // Upset risk should be modest to moderate (dog has real chance)
    expect(result.upset.riskScore).toBeGreaterThanOrEqual(0.15);
    expect(result.upset.riskScore).toBeLessThanOrEqual(0.50);

    // Reasons should be present
    expect(result.spreadEdge.reasons.length).toBeGreaterThan(0);
  });
});
