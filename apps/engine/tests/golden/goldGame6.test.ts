import { describe, it, expect } from "vitest";
import { runMetricsForGame } from "../../src/pipeline/runMetricsForGame";
import { buildGoldenGame } from "../helpers/gameBuilder";

/**
 * GOLD GAME 6: FRAUDULENT FAVORITE
 *
 * Scenario:
 * - Favorite: Paper tiger with poor structural fundamentals
 *   - Weak pass protection (vulnerable to pressure)
 *   - Poor red zone finishing (can't convert opportunities)
 *   - Scheme disadvantage (dog's defense creates problems)
 *   - Bad game state management (can't handle adversity)
 * - Dog: Solid fundamentals that exploit favorite's weaknesses
 *   - Strong pass rush and RB consistency
 *   - Decent WR/CB matchup advantages
 *   - Some volatility in their favor
 *
 * This represents a "line is wrong" scenario where the favorite
 * has fatal flaws that make them unlikely to cover.
 */
describe("Gold Game 6: Fraudulent Favorite", () => {
  it("should show negative spreadEdge and elevated upsetRisk", () => {
    const game = buildGoldenGame({
      gameId: "GOLD6-FRAUDULENT-FAVORITE",
      favoriteIsHome: true,
      homeTeam: {
        teamId: "FRAUDULENT-FAV",
        // Mediocre trenches (not terrible, but not elite)
        olPassStrength: 0.50,
        olRunStrength: 0.55,
        dlPassRushStrength: 0.50,
        dlRunStopStrength: 0.55,

        // Vulnerable pass protection (key weakness)
        passProtectionAnticipation: 0.35,  // Poor at handling stunts/blitzes

        // POOR red zone finishing (critical weakness)
        rzRunPush: 0.35,
        rzCondensedWrValue: 0.40,
        rzTeUtility: 0.40,
        rzDiscipline: 0.55,

        // Decent yardage-gaining offense between 20s
        runLean: 0.50,
        schemeVerticality: 0.60,
        pace: 0.55,

        // BAD game state management (can't handle adversity)
        protectLeadTendency: 0.40,    // Struggles to close games
        comebackTendency: 0.30,       // Panics when trailing

        // Moderate explosives
        wrExplosiveness: 0.55,
        rbExplosiveness: 0.50,
        qbAggressiveness: 0.60,

        // Some volatility (mistake-prone under pressure)
        aggression: 0.60,
        mistakeProneness: 0.60,       // Higher turnover risk
        ballSecurity: 0.50,
        sackSensitivity: 0.65,        // QB gets rattled

        // Mediocre red zone defense
        rzGapIntegrity: 0.50,
        rzPassContest: 0.50,
        rzCompressionSkill: 0.45,
        rzStopRate: 0.50,

        stReturnThreat: 0.45,
        stReturnLiability: 0.55,      // Vulnerable on coverage
        stKickerStability: 0.70,
        stPunterStability: 0.70,
        stBlockMuffRisk: 0.35,
        stCoverageDiscipline: 0.55,

        // Vulnerable WR/CB room
        wrArchetypes: ["contested", "technician"],
        cbArchetypes: ["off-man", "match-zone"],  // Vulnerable to scheme

        passRushDeception: 0.45,      // Predictable rush
      },
      awayTeam: {
        teamId: "SOLID-DOG",
        // Slightly better trenches (edge to dog)
        olPassStrength: 0.60,
        olRunStrength: 0.60,
        dlPassRushStrength: 0.70,     // Strong pass rush (exploits fav weakness)
        dlRunStopStrength: 0.60,

        // Good pass rush deception
        passRushDeception: 0.70,      // Creates pressure with variety

        // Solid red zone offense and defense
        rzRunPush: 0.65,
        rzCondensedWrValue: 0.60,
        rzTeUtility: 0.60,
        rzDiscipline: 0.75,

        rzGapIntegrity: 0.65,
        rzPassContest: 0.65,
        rzCompressionSkill: 0.60,
        rzStopRate: 0.65,

        // Balanced, methodical offense
        runLean: 0.55,
        schemeVerticality: 0.50,
        pace: 0.50,

        // Good game state management
        protectLeadTendency: 0.65,
        comebackTendency: 0.65,

        // Solid explosives (not elite, but enough)
        wrExplosiveness: 0.65,
        rbExplosiveness: 0.65,
        qbAggressiveness: 0.60,

        // Lower volatility (disciplined)
        aggression: 0.50,
        mistakeProneness: 0.40,       // Doesn't beat themselves
        ballSecurity: 0.70,
        sackSensitivity: 0.45,

        stReturnThreat: 0.60,         // Some big play potential
        stReturnLiability: 0.45,
        stKickerStability: 0.75,
        stPunterStability: 0.75,
        stBlockMuffRisk: 0.25,
        stCoverageDiscipline: 0.70,

        // Scheme creates problems for favorite
        wrArchetypes: ["speedster", "technician", "contested"],
        cbArchetypes: ["press-man", "physical-zone"],  // Matches up well

        passProtectionAnticipation: 0.65,
      },
      // Neutral conditions
      temperatureF: 65,
      windMph: 8,
      precipitation: 'none',
      fieldType: 'turf',
      flagHappyIndex: 0.5,
      homeCookIndex: 0.5,
    });

    const result = runMetricsForGame(game, "FRAUDULENT-FAV");

    // Assertions
    // Spread edge should be near-neutral to mildly negative (dog has edge)
    expect(result.spreadEdge.score).toBeGreaterThanOrEqual(-0.15);
    expect(result.spreadEdge.score).toBeLessThanOrEqual(0.10);

    // Upset risk should be elevated (dog has real win probability)
    expect(result.upset.riskScore).toBeGreaterThanOrEqual(0.45);
    expect(result.upset.riskScore).toBeLessThanOrEqual(0.65);

    // Reasons should be present
    expect(result.spreadEdge.reasons.length).toBeGreaterThan(0);
  });
});
