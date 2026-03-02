import { describe, it, expect } from "vitest";
import { runMetricsForGame } from "../../src/pipeline/runMetricsForGame";
import { buildGoldenGame } from "../helpers/gameBuilder";

/**
 * GOLD GAME 3: LIVE DOG (NOISE + LEVERAGE)
 *
 * Scenario:
 * - Dog: Strong WR/CB leverage, positive explosive edge, meaningful pass rush pressure
 * - Trenches more or less neutral
 * - Volatility profile slightly favors dog
 *
 * This represents a classic "live dog" scenario where the underdog has legitimate
 * paths to victory through explosive plays and matchup advantages.
 */
describe("Gold Game 3: Live Dog (Noise + Leverage)", () => {
  it("should produce neutral spreadEdge and elevated upsetRisk", () => {
    const game = buildGoldenGame({
      gameId: "GOLD3-LIVE-DOG",
      favoriteIsHome: true,
      homeTeam: {
        teamId: "SOLID-FAV",
        // Decent but not dominant trenches
        olPassStrength: 0.60,
        olRunStrength: 0.60,
        dlPassRushStrength: 0.55,
        dlRunStopStrength: 0.60,

        // Balanced script
        runLean: 0.50,
        schemeVerticality: 0.55,
        pace: 0.50,
        protectLeadTendency: 0.60,
        comebackTendency: 0.55,

        // Moderate explosives
        wrExplosiveness: 0.55,
        rbExplosiveness: 0.55,
        qbAggressiveness: 0.50,

        // Moderate volatility
        aggression: 0.55,
        mistakeProneness: 0.50,
        ballSecurity: 0.65,
        sackSensitivity: 0.50,

        // Decent red zone
        rzRunPush: 0.60,
        rzCondensedWrValue: 0.55,
        rzTeUtility: 0.55,
        rzDiscipline: 0.75,
        rzGapIntegrity: 0.55,
        rzPassContest: 0.55,
        rzCompressionSkill: 0.55,
        rzStopRate: 0.60,

        stReturnThreat: 0.50,
        stReturnLiability: 0.50,
        stKickerStability: 0.75,
        stPunterStability: 0.75,
        stBlockMuffRisk: 0.25,
        stCoverageDiscipline: 0.60,

        // Vulnerable secondary
        wrArchetypes: ["technician", "contested"],
        cbArchetypes: ["off-man", "match-zone"],  // Vulnerable to speed

        passRushDeception: 0.55,
        passProtectionAnticipation: 0.60,
      },
      awayTeam: {
        teamId: "DANGEROUS-DOG",
        // Neutral trenches
        olPassStrength: 0.55,
        olRunStrength: 0.50,
        dlPassRushStrength: 0.70,     // Strong pass rush
        dlRunStopStrength: 0.50,

        // Aggressive, vertical script
        runLean: 0.40,
        schemeVerticality: 0.75,      // Vertical attack
        pace: 0.60,
        protectLeadTendency: 0.50,
        comebackTendency: 0.70,

        // HIGH explosives (key strength)
        wrExplosiveness: 0.80,        // Elite explosive receivers
        rbExplosiveness: 0.65,
        qbAggressiveness: 0.75,

        // Higher volatility (boom/bust)
        aggression: 0.70,
        mistakeProneness: 0.60,
        ballSecurity: 0.55,
        sackSensitivity: 0.55,

        // Moderate red zone
        rzRunPush: 0.50,
        rzCondensedWrValue: 0.60,
        rzTeUtility: 0.50,
        rzDiscipline: 0.70,
        rzGapIntegrity: 0.50,
        rzPassContest: 0.50,
        rzCompressionSkill: 0.50,
        rzStopRate: 0.50,

        // Special teams advantage
        stReturnThreat: 0.70,         // Dangerous returner
        stReturnLiability: 0.50,
        stKickerStability: 0.75,
        stPunterStability: 0.75,
        stBlockMuffRisk: 0.30,
        stCoverageDiscipline: 0.60,

        // Explosive WR room vs vulnerable CBs
        wrArchetypes: ["speedster", "slot-burner", "deep-specialist"],
        cbArchetypes: ["press-man", "off-man"],

        passRushDeception: 0.70,      // Strong pass rush
        passProtectionAnticipation: 0.50,
      },
      // Neutral conditions
      temperatureF: 68,
      windMph: 6,
      precipitation: 'none',
      fieldType: 'turf',
      flagHappyIndex: 0.5,
      homeCookIndex: 0.5,
    });

    const result = runMetricsForGame(game, "MODERATE-FAV");

    // Assertions
    // Spread edge should be near-neutral (market spread is roughly fair)
    expect(result.spreadEdge.score).toBeGreaterThanOrEqual(-0.20);
    expect(result.spreadEdge.score).toBeLessThanOrEqual(0.10);

    // Upset risk should be elevated (dog has legitimate paths to victory)
    expect(result.upset.riskScore).toBeGreaterThanOrEqual(0.50);
    expect(result.upset.riskScore).toBeLessThanOrEqual(0.70);

    // Reasons should be present
    expect(result.spreadEdge.reasons.length).toBeGreaterThan(0);
  });
});
