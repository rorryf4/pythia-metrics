/**
 * Test helper for building synthetic GameInput structures for golden game tests.
 * Provides a fluent API for constructing game scenarios without excessive boilerplate.
 */

import type { GameInput } from "../../src/types/game";
import type { WRArchetype, CBArchetype } from "../../src/types/players";

export interface TeamConfig {
  teamId: string;

  // Trenches
  olPassStrength?: number;      // 0-1
  olRunStrength?: number;       // 0-1
  dlPassRushStrength?: number;  // 0-1
  dlRunStopStrength?: number;   // 0-1

  // Scheme & Script
  runLean?: number;             // 0-1
  schemeVerticality?: number;   // 0-1
  protectLeadTendency?: number; // 0-1
  comebackTendency?: number;    // 0-1
  pace?: number;                // 0-1

  // Explosives
  wrExplosiveness?: number;     // 0-1
  rbExplosiveness?: number;     // 0-1
  qbAggressiveness?: number;    // 0-1

  // Volatility
  aggression?: number;          // 0-1
  mistakeProneness?: number;    // 0-1
  ballSecurity?: number;        // 0-1
  sackSensitivity?: number;     // 0-1

  // Red Zone
  rzRunPush?: number;           // 0-1
  rzCondensedWrValue?: number;  // 0-1
  rzTeUtility?: number;         // 0-1
  rzDiscipline?: number;        // 0-1
  rzGapIntegrity?: number;      // 0-1
  rzPassContest?: number;       // 0-1
  rzCompressionSkill?: number;  // 0-1
  rzStopRate?: number;          // 0-1

  // Special Teams
  stReturnThreat?: number;      // 0-1
  stReturnLiability?: number;   // 0-1
  stKickerStability?: number;   // 0-1
  stPunterStability?: number;   // 0-1
  stBlockMuffRisk?: number;     // 0-1
  stCoverageDiscipline?: number; // 0-1

  // WR/CB Archetypes
  wrArchetypes?: WRArchetype[];
  cbArchetypes?: CBArchetype[];

  // Pass Rush & Protection
  passRushDeception?: number;   // 0-1
  passProtectionAnticipation?: number; // 0-1
}

export interface GameConfig {
  gameId?: string;
  favoriteIsHome?: boolean;
  homeTeam: TeamConfig;
  awayTeam: TeamConfig;

  // Weather
  temperatureF?: number;
  windMph?: number;
  precipitation?: 'none' | 'rain' | 'snow';
  precipitationIntensity?: number;
  fieldType?: 'grass' | 'turf' | 'dome';

  // Refs
  flagHappyIndex?: number;      // 0-1
  homeCookIndex?: number;       // 0-1
}

export function buildGoldenGame(config: GameConfig): GameInput {
  const buildTeam = (teamConfig: TeamConfig): any => {
    return {
      teamId: teamConfig.teamId,
      name: teamConfig.teamId,
      offense: {
        qb: {
          name: "QB1",
          archetype: "field-general" as const,
          aggression: teamConfig.qbAggressiveness ?? 0.5,
          scrambleAbility: 0.5,
          turnoverRisk: teamConfig.mistakeProneness ?? 0.5,
          sackAvoidance: 1 - (teamConfig.sackSensitivity ?? 0.5),
          deepAccuracy: 0.5,
        },
        wr1: {
          name: "WR1",
          archetype: "speedster" as const,
          winRate: 0.5,
          separation: 0.5,
          explosive: teamConfig.wrExplosiveness ?? 0.5,
        },
        wr2: {
          name: "WR2",
          archetype: "technician" as const,
          winRate: 0.5,
          separation: 0.5,
          explosive: (teamConfig.wrExplosiveness ?? 0.5) * 0.8,
        },
        slot: null,
        te1: null,
        rb1: {
          name: "RB1",
          visionGrade: 0.5,
          powerGrade: 0.5,
          explosiveness: teamConfig.rbExplosiveness ?? 0.5,
        },
        ol: {
          passBlockGrade: teamConfig.olPassStrength ?? 0.5,
          runBlockGrade: teamConfig.olRunStrength ?? 0.5,
        },
        wrRoomGrade: teamConfig.wrExplosiveness ?? 0.5,
        wrArchetypes: teamConfig.wrArchetypes ?? ["technician", "speedster"],
        scheme: "spread-air" as const,
        pace: {
          playsPerGame: 60 + (teamConfig.pace ?? 0.5) * 15,
          secondsPerSnap: 30 - (teamConfig.pace ?? 0.5) * 10,
        },
        explosives: {
          wrExplosiveness: teamConfig.wrExplosiveness ?? 0.5,
          rbExplosiveness: teamConfig.rbExplosiveness ?? 0.5,
          qbAggressiveness: teamConfig.qbAggressiveness ?? 0.5,
          schemeVerticality: teamConfig.schemeVerticality ?? 0.5,
        },
        volatility: {
          aggression: teamConfig.aggression ?? 0.5,
          mistakeProneness: teamConfig.mistakeProneness ?? 0.5,
          sackSensitivity: teamConfig.sackSensitivity ?? 0.5,
          ballSecurity: teamConfig.ballSecurity ?? 0.5,
        },
        script: {
          runLean: teamConfig.runLean ?? 0.5,
          pace: teamConfig.pace ?? 0.5,
          protectLeadTendency: teamConfig.protectLeadTendency ?? 0.5,
          comebackTendency: teamConfig.comebackTendency ?? 0.5,
        },
        redZone: {
          runPush: teamConfig.rzRunPush ?? 0.5,
          condensedWrValue: teamConfig.rzCondensedWrValue ?? 0.5,
          teUtility: teamConfig.rzTeUtility ?? 0.5,
          discipline: teamConfig.rzDiscipline ?? 0.75,
        },
        specialTeams: {
          returnThreat: teamConfig.stReturnThreat ?? 0.5,
          kickReturnTD: (teamConfig.stReturnThreat ?? 0.5) * 0.1,
          puntReturnTD: (teamConfig.stReturnThreat ?? 0.5) * 0.05,
          allowedReturnThreat: teamConfig.stReturnLiability ?? 0.5,
          kickCoverageLiability: teamConfig.stReturnLiability ?? 0.5,
          puntCoverageLiability: (teamConfig.stReturnLiability ?? 0.5) * 0.8,
          kickerAccuracy: teamConfig.stKickerStability ?? 0.75,
          kickerRange: (teamConfig.stKickerStability ?? 0.75) * 55,
          punterAverage: (teamConfig.stPunterStability ?? 0.75) * 45,
          punterHangTime: (teamConfig.stPunterStability ?? 0.75) * 4.5,
          blockRisk: teamConfig.stBlockMuffRisk ?? 0.25,
          muffRisk: teamConfig.stBlockMuffRisk ?? 0.25,
          fakeRate: 0.02,
          coverageGrade: teamConfig.stCoverageDiscipline ?? 0.6,
        },
      },
      defense: {
        cb1: {
          name: "CB1",
          archetype: "press-physical" as const,
          manCoverageGrade: 0.5,
          zoneCoverageGrade: 0.5,
          penaltyRate: 0.05,
        },
        cb2: {
          name: "CB2",
          archetype: "off-zone" as const,
          manCoverageGrade: 0.5,
          zoneCoverageGrade: 0.5,
          penaltyRate: 0.05,
        },
        slotCb: null,
        front: {
          passRushGrade: teamConfig.dlPassRushStrength ?? 0.5,
          runDefenseGrade: teamConfig.dlRunStopStrength ?? 0.5,
          runFitDiscipline: 0.7,
        },
        teCoverageGrade: 0.5,
        cbRoomGrade: 0.5,
        cbArchetypes: teamConfig.cbArchetypes ?? ["press-physical", "off-zone"],
        coverageScheme: "zone-heavy" as const,
        frontStyle: "four-man-rush" as const,
        explosives: {
          explosivePassAllowed: 1 - (teamConfig.dlPassRushStrength ?? 0.5),
          explosiveRunAllowed: 1 - (teamConfig.dlRunStopStrength ?? 0.5),
          bustRate: 0.1,
          tackleReliability: 0.7,
        },
        volatility: {
          pressureRate: teamConfig.dlPassRushStrength ?? 0.5,
          havocRate: 0.1,
          ballHawkRate: 0.05,
          tacklingVariance: 0.15,
        },
        redZone: {
          gapIntegrity: teamConfig.rzGapIntegrity ?? 0.5,
          passContest: teamConfig.rzPassContest ?? 0.5,
          compressionSkill: teamConfig.rzCompressionSkill ?? 0.5,
          stopRate: teamConfig.rzStopRate ?? 0.5,
          goalLineStuffRate: (teamConfig.rzGapIntegrity ?? 0.5) * 0.3,
        },
        passRush: {
          deception: teamConfig.passRushDeception ?? 0.5,
        },
      },
      penalties: {
        discipline: teamConfig.rzDiscipline ?? 0.75,
        dbPhysicality: 0.5,
        olHoldingTendency: 0.5,
        passRushViolence: 0.5,
      },
      momentum: {
        momentumForm: 0.5,
        pressureHandling: 1 - (teamConfig.sackSensitivity ?? 0.5),
        collapseRisk: teamConfig.mistakeProneness ?? 0.5,
        slowStartRisk: 0.3,
      },
      receivers: {
        wr1: {
          alphaLevel: 0.7,
          size: 72,
          speed: 4.4,
          separation: 0.6,
          contestedCatch: 0.5,
          slotRate: 0.2,
        },
        wr2: {
          alphaLevel: 0.5,
          size: 70,
          speed: 4.5,
          separation: 0.5,
          contestedCatch: 0.4,
          slotRate: 0.3,
        },
      },
      corners: {
        cb1: {
          coverageGrade: 0.6,
          size: 72,
          speed: 4.4,
          press: 0.6,
          zone: 0.5,
          ballSkills: 0.5,
          physicality: 0.6,
          slotRate: 0.1,
        },
        cb2: {
          coverageGrade: 0.5,
          size: 71,
          speed: 4.5,
          press: 0.4,
          zone: 0.6,
          ballSkills: 0.4,
          physicality: 0.5,
          slotRate: 0.2,
        },
      },
      passRush: {
        edgeRushThreat: teamConfig.dlPassRushStrength ?? 0.5,
        interiorRushThreat: (teamConfig.dlPassRushStrength ?? 0.5) * 0.8,
        blitzRate: 0.25,
        blitzEffectiveness: 0.5,
        stuntComplexity: teamConfig.passRushDeception ?? 0.5,
        rushDiscipline: 0.7,
      },
      passProtection: {
        tacklePassBlock: teamConfig.olPassStrength ?? 0.5,
        interiorPassBlock: (teamConfig.olPassStrength ?? 0.5) * 0.9,
        rbTePassPro: 0.5,
        quickGameUsage: 0.3,
        maxProtectUsage: 0.2,
        qbPressureHandling: teamConfig.passProtectionAnticipation ?? 0.5,
      },
    };
  };

  return {
    gameId: config.gameId ?? "GOLD-TEST",
    homeTeam: buildTeam(config.homeTeam),
    awayTeam: buildTeam(config.awayTeam),
    venue: {
      name: "Test Stadium",
      surface: config.fieldType === 'grass' ? 'grass' : 'turf',
    },
    refs: {
      crew: {
        overallFlagRate: config.flagHappyIndex ?? 0.5,
        dpiBias: 0.5,
        defHoldBias: 0.5,
        offHoldBias: 0.5,
        roughnessStrictness: 0.5,
        homeBias: config.homeCookIndex ?? 0.5,
      },
    },
    conditions: {
      temperature: config.temperatureF ?? 65,
      windSpeed: config.windMph ?? 5,
      precipitation: config.precipitation !== 'none',
    },
    context: {
      spread: config.favoriteIsHome ? -3.5 : 3.5,
      totalPoints: 45.5,
    },
    weather: {
      temperatureF: config.temperatureF ?? 65,
      windMph: config.windMph ?? 5,
      windGustMph: config.windMph ? config.windMph + 5 : null,
      precipitationType: config.precipitation ?? 'none',
      precipitationIntensity: config.precipitationIntensity ?? 0,
      fieldType: config.fieldType ?? 'turf',
    },
  };
}
