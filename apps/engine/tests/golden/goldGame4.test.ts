import { describe, it, expect } from "vitest";
import { runMetricsForGame } from "../../src/pipeline/runMetricsForGame";
import { buildGoldenGame } from "../helpers/gameBuilder";

/**
 * GOLD GAME 4: PURE CHAOS GAME (WEATHER + REFS + ST VOLATILITY)
 *
 * Scenario:
 * - Favorite: Structurally better (trenches, scheme, red zone)
 * - Dog: Weaker structurally
 * - BUT: High chaos factors favoring dog:
 *   - Bad weather conditions
 *   - Refs favor underdog style
 *   - Special teams volatility strongly favors dog
 *
 * CRITICAL TEST: This validates the separation between spreadEdge and upsetRisk.
 * - spreadEdge should stay moderately positive (structural edge persists)
 * - upsetRisk should spike significantly (chaos creates upset potential)
 */
describe("Gold Game 4: Pure Chaos Game (Weather + Refs + ST Volatility)", () => {
  it("should show spreadEdge stays stable while upsetRisk elevates from chaos", () => {
    const game = buildGoldenGame({
      gameId: "GOLD4-CHAOS",
      favoriteIsHome: false,  // Away favorite
      homeTeam: {
        teamId: "CHAOTIC-DOG",
        // Weak trenches
        olPassStrength: 0.40,
        olRunStrength: 0.45,
        dlPassRushStrength: 0.45,
        dlRunStopStrength: 0.50,

        // Run-heavy (weather-friendly)
        runLean: 0.70,
        schemeVerticality: 0.35,
        pace: 0.45,
        protectLeadTendency: 0.55,
        comebackTendency: 0.50,

        // Low explosives
        wrExplosiveness: 0.40,
        rbExplosiveness: 0.50,
        qbAggressiveness: 0.40,

        // High volatility + ball security issues
        aggression: 0.65,
        mistakeProneness: 0.65,
        ballSecurity: 0.50,
        sackSensitivity: 0.60,

        // Poor red zone
        rzRunPush: 0.45,
        rzCondensedWrValue: 0.40,
        rzTeUtility: 0.40,
        rzDiscipline: 0.65,
        rzGapIntegrity: 0.50,
        rzPassContest: 0.45,
        rzCompressionSkill: 0.45,
        rzStopRate: 0.50,

        // CHAOS SPECIAL TEAMS (key advantage)
        stReturnThreat: 0.85,         // Elite return game
        stReturnLiability: 0.60,      // But also gives up returns
        stKickerStability: 0.60,
        stPunterStability: 0.60,
        stBlockMuffRisk: 0.70,        // High chaos potential
        stCoverageDiscipline: 0.40,

        wrArchetypes: ["contested", "technician"],
        cbArchetypes: ["physical-zone", "match-zone"],

        passRushDeception: 0.45,
        passProtectionAnticipation: 0.50,
      },
      awayTeam: {
        teamId: "CLEAN-FAV",
        // Strong trenches
        olPassStrength: 0.75,
        olRunStrength: 0.70,
        dlPassRushStrength: 0.70,
        dlRunStopStrength: 0.70,

        // Balanced, pass-oriented (weather-vulnerable)
        runLean: 0.40,
        schemeVerticality: 0.70,
        pace: 0.60,
        protectLeadTendency: 0.70,
        comebackTendency: 0.60,

        // Good explosives
        wrExplosiveness: 0.70,
        rbExplosiveness: 0.60,
        qbAggressiveness: 0.65,

        // Low volatility (disciplined)
        aggression: 0.50,
        mistakeProneness: 0.35,
        ballSecurity: 0.80,
        sackSensitivity: 0.40,

        // Strong red zone
        rzRunPush: 0.70,
        rzCondensedWrValue: 0.70,
        rzTeUtility: 0.70,
        rzDiscipline: 0.85,
        rzGapIntegrity: 0.70,
        rzPassContest: 0.70,
        rzCompressionSkill: 0.70,
        rzStopRate: 0.75,

        // Stable special teams
        stReturnThreat: 0.40,
        stReturnLiability: 0.35,
        stKickerStability: 0.85,
        stPunterStability: 0.85,
        stBlockMuffRisk: 0.20,
        stCoverageDiscipline: 0.80,

        wrArchetypes: ["speedster", "technician", "slot-burner"],
        cbArchetypes: ["press-man", "off-man"],

        passRushDeception: 0.65,
        passProtectionAnticipation: 0.70,
      },
      // CHAOS WEATHER
      temperatureF: 28,               // Cold
      windMph: 22,                    // High winds
      precipitation: 'snow',          // Snow
      precipitationIntensity: 0.7,
      fieldType: 'grass',

      // Refs favor dog (flag-happy, home cook)
      flagHappyIndex: 0.75,           // Lots of flags
      homeCookIndex: 0.70,            // Home cooking
    });

    const result = runMetricsForGame(game, "STURDY-FAV");

    // Assertions
    // CRITICAL: spreadEdge should stay moderately positive
    // (structural edge persists despite chaos)
    expect(result.spreadEdge.score).toBeGreaterThanOrEqual(0.05);
    expect(result.spreadEdge.score).toBeLessThanOrEqual(0.35);

    // CRITICAL: upsetRisk should be clearly elevated by chaos factors
    expect(result.upset.riskScore).toBeGreaterThanOrEqual(0.40);
    expect(result.upset.riskScore).toBeLessThanOrEqual(0.65);

    // Verify separation: upsetRisk elevated but spreadEdge stable
    // This is the key validation that chaos affects upsetRisk but not spreadEdge
    expect(result.upset.riskScore).toBeGreaterThan(0.35);
    expect(result.spreadEdge.score).toBeLessThan(0.40);

    // Reasons should be present
    expect(result.spreadEdge.reasons.length).toBeGreaterThan(0);
  });
});
