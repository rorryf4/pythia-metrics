import type { GameInput } from "@aetherlabs/pythia-engine/src/types/game";
import type { PythiaFootballGame } from "./schedule";
import type { PythiaTeamProfile } from "./teamProfiles";

export interface BuildPythiaGameInputResult {
  input: GameInput;
  favoriteTeamId: string;
}

function buildTeamInput(profile: PythiaTeamProfile): any {
  return {
    teamId: profile.id,
    name: profile.name,
    offense: {
      qb: {
        name: "QB1",
        archetype: "field-general" as const,
        aggression: profile.qbAggressiveness,
        scrambleAbility: 0.5,
        turnoverRisk: profile.mistakeProneness,
        sackAvoidance: 1 - profile.volatilityProfile,
        deepAccuracy: profile.schemeVerticality,
      },
      wr1: {
        name: "WR1",
        archetype: "speedster" as const,
        winRate: 0.5 + profile.wrExplosiveness * 0.3,
        separation: 0.5 + profile.wrExplosiveness * 0.2,
        explosive: profile.wrExplosiveness,
      },
      wr2: {
        name: "WR2",
        archetype: "technician" as const,
        winRate: 0.5,
        separation: 0.5,
        explosive: profile.wrExplosiveness * 0.8,
      },
      slot: null,
      te1: null,
      rb1: {
        name: "RB1",
        visionGrade: 0.5,
        powerGrade: 0.5,
        explosiveness: profile.rbExplosiveness,
      },
      ol: {
        passBlockGrade: profile.olPassStrength,
        runBlockGrade: profile.olRunStrength,
      },
      wrRoomGrade: profile.wrExplosiveness,
      wrArchetypes: profile.wrArchetypes,
      scheme: "spread-air" as const,
      pace: {
        playsPerGame: 60 + profile.pace * 15,
        secondsPerSnap: 30 - profile.pace * 10,
      },
      explosives: {
        wrExplosiveness: profile.wrExplosiveness,
        rbExplosiveness: profile.rbExplosiveness,
        qbAggressiveness: profile.qbAggressiveness,
        schemeVerticality: profile.schemeVerticality,
      },
      volatility: {
        aggression: profile.aggression,
        mistakeProneness: profile.mistakeProneness,
        sackSensitivity: profile.volatilityProfile,
        ballSecurity: profile.ballSecurity,
      },
      script: {
        runLean: profile.runLean,
        pace: profile.pace,
        protectLeadTendency: profile.protectLeadTendency,
        comebackTendency: profile.comebackTendency,
      },
      redZone: {
        runPush: profile.redZoneOffenseRating,
        condensedWrValue: profile.redZoneOffenseRating * 0.9,
        teUtility: profile.redZoneOffenseRating * 0.8,
        discipline: profile.rzDiscipline,
      },
      specialTeams: {
        returnThreat: profile.stReturnThreat,
        kickReturnTD: profile.stReturnThreat * 0.1,
        puntReturnTD: profile.stReturnThreat * 0.05,
        allowedReturnThreat: 1 - profile.specialTeamsProfileRating * 0.5,
        kickCoverageLiability: 1 - profile.specialTeamsProfileRating * 0.5,
        puntCoverageLiability: 1 - profile.specialTeamsProfileRating * 0.4,
        kickerAccuracy: profile.specialTeamsProfileRating,
        kickerRange: profile.specialTeamsProfileRating * 55,
        punterAverage: profile.specialTeamsProfileRating * 45,
        punterHangTime: profile.specialTeamsProfileRating * 4.5,
        blockRisk: (1 - profile.specialTeamsProfileRating) * 0.3,
        muffRisk: (1 - profile.specialTeamsProfileRating) * 0.3,
        fakeRate: 0.02,
        coverageGrade: profile.specialTeamsProfileRating,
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
        passRushGrade: profile.dlPassRushStrength,
        runDefenseGrade: profile.dlRunStopStrength,
        runFitDiscipline: 0.7,
      },
      teCoverageGrade: 0.5,
      cbRoomGrade: 0.5,
      cbArchetypes: profile.cbArchetypes,
      coverageScheme: "zone-heavy" as const,
      frontStyle: "four-man-rush" as const,
      explosives: {
        explosivePassAllowed: 1 - profile.dlPassRushStrength,
        explosiveRunAllowed: 1 - profile.dlRunStopStrength,
        bustRate: 0.1,
        tackleReliability: 0.7,
      },
      volatility: {
        pressureRate: profile.dlPassRushStrength,
        havocRate: 0.1,
        ballHawkRate: 0.05,
        tacklingVariance: 0.15,
      },
      redZone: {
        gapIntegrity: profile.redZoneDefenseRating,
        passContest: profile.redZoneDefenseRating * 0.9,
        compressionSkill: profile.redZoneDefenseRating * 0.85,
        stopRate: profile.redZoneDefenseRating,
        goalLineStuffRate: profile.redZoneDefenseRating * 0.3,
      },
      passRush: {
        deception: profile.passRushDeception,
      },
    },
    penalties: {
      discipline: profile.rzDiscipline,
      dbPhysicality: 0.5,
      olHoldingTendency: 0.5,
      passRushViolence: 0.5,
    },
    momentum: {
      momentumForm: 0.5,
      pressureHandling: 1 - profile.volatilityProfile,
      collapseRisk: profile.mistakeProneness,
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
      edgeRushThreat: profile.dlPassRushStrength,
      interiorRushThreat: profile.dlPassRushStrength * 0.8,
      blitzRate: 0.25,
      blitzEffectiveness: 0.5,
      stuntComplexity: profile.passRushDeception,
      rushDiscipline: 0.7,
    },
    passProtection: {
      tacklePassBlock: profile.olPassStrength,
      interiorPassBlock: profile.olPassStrength * 0.9,
      rbTePassPro: 0.5,
      quickGameUsage: 0.3,
      maxProtectUsage: 0.2,
      qbPressureHandling: profile.passProtectionAnticipation,
    },
  };
}

export function buildPythiaGameInput(
  game: PythiaFootballGame,
  homeProfile: PythiaTeamProfile,
  awayProfile: PythiaTeamProfile
): BuildPythiaGameInputResult {
  const input: GameInput = {
    gameId: game.id,
    homeTeam: buildTeamInput(homeProfile),
    awayTeam: buildTeamInput(awayProfile),
    venue: {
      name: "Stadium",
      surface: "turf",
    },
    refs: {
      crew: {
        overallFlagRate: 0.5,
        dpiBias: 0.5,
        defHoldBias: 0.5,
        offHoldBias: 0.5,
        roughnessStrictness: 0.5,
        homeBias: 0.5,
      },
    },
    conditions: {
      temperature: 65,
      windSpeed: 5,
      precipitation: false,
    },
    context: {
      spread: game.spread,
      totalPoints: game.total,
    },
    weather: {
      temperatureF: 65,
      windMph: 5,
      windGustMph: null,
      precipitationType: "none",
      precipitationIntensity: 0,
      fieldType: "turf",
    },
  };

  return {
    input,
    favoriteTeamId: game.favoriteTeamId,
  };
}
