// apps/engine/src/demo/runSample.ts
import { runMetricsForGame } from "../pipeline/runMetricsForGame";
import type { GameInput } from "../types/game";

const sampleGame: GameInput = {
  gameId: "skycity-riverdale-001",
  homeTeam: {
    teamId: "SKY",
    name: "Sky City Hawks",
    offense: {
      qb: {
        name: "Jake Maverick",
        archetype: "gunslinger",
        aggression: 0.75,
        scrambleAbility: 0.5,
        turnoverRisk: 0.55,
        sackAvoidance: 0.6,
        deepAccuracy: 0.72,
      },
      wr1: {
        name: "Dex Hunter",
        archetype: "alpha-big",
        winRate: 0.72,
        separation: 0.65,
        explosive: 0.7,
      },
      wr2: {
        name: "Jet Miles",
        archetype: "burner",
        winRate: 0.64,
        separation: 0.7,
        explosive: 0.78,
      },
      slot: {
        name: "Milo Quick",
        archetype: "slot-specialist",
        winRate: 0.62,
        separation: 0.75,
        explosive: 0.6,
      },
      te1: {
        name: "Gabe Stone",
        archetype: "possession",
        winRate: 0.58,
        separation: 0.55,
        explosive: 0.4,
      },
      rb1: {
        name: "Tyrone Blaze",
        visionGrade: 0.68,
        powerGrade: 0.6,
        explosiveness: 0.7,
      },
      ol: {
        passBlockGrade: 0.68,
        runBlockGrade: 0.62,
      },
      wrRoomGrade: 0.75,
      wrArchetypes: ["speedster", "big-body"],
      scheme: "spread-air",
      pace: {
        playsPerGame: 70,
        secondsPerSnap: 24,
      },
      explosives: {
        wrExplosiveness: 0.78,
        rbExplosiveness: 0.62,
        qbAggressiveness: 0.70,
        schemeVerticality: 0.68,
      },
      volatility: {
        aggression: 0.65,
        mistakeProneness: 0.40,
        sackSensitivity: 0.45,
        ballSecurity: 0.75,
      },
      script: {
        runLean: 0.55,
        pace: 0.55,
        protectLeadTendency: 0.75,
        comebackTendency: 0.45,
      },
    },
    defense: {
      cb1: {
        name: "Marcus Lock",
        archetype: "shadow",
        manCoverageGrade: 0.78,
        zoneCoverageGrade: 0.7,
        penaltyRate: 0.12,
      },
      cb2: {
        name: "Eli Cross",
        archetype: "off-zone",
        manCoverageGrade: 0.65,
        zoneCoverageGrade: 0.7,
        penaltyRate: 0.1,
      },
      slotCb: {
        name: "Jalen Swift",
        archetype: "slot",
        manCoverageGrade: 0.68,
        zoneCoverageGrade: 0.7,
        penaltyRate: 0.08,
      },
      front: {
        passRushGrade: 0.7,
        runDefenseGrade: 0.6,
        runFitDiscipline: 0.65,
      },
      teCoverageGrade: 0.68,
      cbRoomGrade: 0.72,
      cbArchetypes: ["match-quarters", "off-zone"],
      coverageScheme: "match-quarters",
      frontStyle: "four-man-rush",
      explosives: {
        explosivePassAllowed: 0.35,
        explosiveRunAllowed: 0.40,
        bustRate: 0.25,
        tackleReliability: 0.72,
      },
      volatility: {
        pressureRate: 0.55,
        havocRate: 0.50,
        ballHawkRate: 0.48,
        tacklingVariance: 0.35,
      },
    },
    penalties: {
      discipline: 0.70,
      dbPhysicality: 0.65,
      olHoldingTendency: 0.50,
      passRushViolence: 0.55,
    },
    momentum: {
      momentumForm: 0.6,
      pressureHandling: 0.7,
      collapseRisk: 0.35,
      slowStartRisk: 0.25,
    },
    receivers: {
      wr1: {
        alphaLevel: 0.9,
        size: 0.8,
        speed: 0.75,
        separation: 0.7,
        contestedCatch: 0.8,
        slotRate: 0.1,
      },
      wr2: {
        alphaLevel: 0.6,
        size: 0.7,
        speed: 0.7,
        separation: 0.65,
        contestedCatch: 0.7,
        slotRate: 0.1,
      },
      slot: {
        alphaLevel: 0.5,
        size: 0.5,
        speed: 0.7,
        separation: 0.8,
        contestedCatch: 0.6,
        slotRate: 0.9,
      },
    },
    corners: {
      cb1: {
        coverageGrade: 0.7,
        size: 0.75,
        speed: 0.75,
        press: 0.7,
        zone: 0.65,
        ballSkills: 0.7,
        physicality: 0.7,
        slotRate: 0.0,
      },
      cb2: {
        coverageGrade: 0.6,
        size: 0.7,
        speed: 0.65,
        press: 0.6,
        zone: 0.6,
        ballSkills: 0.6,
        physicality: 0.65,
        slotRate: 0.0,
      },
      slot: {
        coverageGrade: 0.6,
        size: 0.6,
        speed: 0.65,
        press: 0.5,
        zone: 0.65,
        ballSkills: 0.55,
        physicality: 0.6,
        slotRate: 0.9,
      },
    },
    passRush: {
      edgeRushThreat: 0.7,
      interiorRushThreat: 0.6,
      blitzRate: 0.45,
      blitzEffectiveness: 0.6,
      stuntComplexity: 0.6,
      rushDiscipline: 0.7,
    },
    passProtection: {
      tacklePassBlock: 0.65,
      interiorPassBlock: 0.7,
      rbTePassPro: 0.6,
      quickGameUsage: 0.55,
      maxProtectUsage: 0.5,
      qbPressureHandling: 0.65,
    },
  },

  awayTeam: {
    teamId: "RIV",
    name: "Riverdale Bulls",
    offense: {
      qb: {
        name: "Ryan Steadman",
        archetype: "game-manager",
        aggression: 0.4,
        scrambleAbility: 0.35,
        turnoverRisk: 0.3,
        sackAvoidance: 0.7,
        deepAccuracy: 0.55,
      },
      wr1: {
        name: "Caleb Strong",
        archetype: "possession",
        winRate: 0.6,
        separation: 0.55,
        explosive: 0.5,
      },
      wr2: {
        name: "Rico Lane",
        archetype: "shifty-yac",
        winRate: 0.58,
        separation: 0.62,
        explosive: 0.55,
      },
      slot: null,
      te1: {
        name: "Logan Pike",
        archetype: "possession",
        winRate: 0.56,
        separation: 0.5,
        explosive: 0.35,
      },
      rb1: {
        name: "Derrick Ford",
        visionGrade: 0.7,
        powerGrade: 0.78,
        explosiveness: 0.62,
      },
      ol: {
        passBlockGrade: 0.58,
        runBlockGrade: 0.78,
      },
      wrRoomGrade: 0.58,
      wrArchetypes: ["route-technician"],
      scheme: "power-run",
      pace: {
        playsPerGame: 62,
        secondsPerSnap: 29,
      },
      explosives: {
        wrExplosiveness: 0.60,
        rbExplosiveness: 0.55,
        qbAggressiveness: 0.55,
        schemeVerticality: 0.50,
      },
      volatility: {
        aggression: 0.70,
        mistakeProneness: 0.65,
        sackSensitivity: 0.60,
        ballSecurity: 0.55,
      },
      script: {
        runLean: 0.40,
        pace: 0.65,
        protectLeadTendency: 0.45,
        comebackTendency: 0.75,
      },
    },
    defense: {
      cb1: {
        name: "Victor Shields",
        archetype: "press-physical",
        manCoverageGrade: 0.66,
        zoneCoverageGrade: 0.6,
        penaltyRate: 0.2,
      },
      cb2: {
        name: "Andre Rivers",
        archetype: "off-zone",
        manCoverageGrade: 0.6,
        zoneCoverageGrade: 0.62,
        penaltyRate: 0.16,
      },
      slotCb: null,
      front: {
        passRushGrade: 0.6,
        runDefenseGrade: 0.76,
        runFitDiscipline: 0.7,
      },
      teCoverageGrade: 0.58,
      cbRoomGrade: 0.63,
      cbArchetypes: ["press-man", "off-zone"],
      coverageScheme: "cover-3",
      frontStyle: "gap-control-run-first",
      explosives: {
        explosivePassAllowed: 0.55,
        explosiveRunAllowed: 0.52,
        bustRate: 0.45,
        tackleReliability: 0.60,
      },
      volatility: {
        pressureRate: 0.60,
        havocRate: 0.58,
        ballHawkRate: 0.55,
        tacklingVariance: 0.50,
      },
    },
    penalties: {
      discipline: 0.55,
      dbPhysicality: 0.75,
      olHoldingTendency: 0.60,
      passRushViolence: 0.70,
    },
    momentum: {
      momentumForm: 0.0,
      pressureHandling: 0.4,
      collapseRisk: 0.65,
      slowStartRisk: 0.6,
    },
    receivers: {
      wr1: {
        alphaLevel: 0.85,
        size: 0.7,
        speed: 0.8,
        separation: 0.75,
        contestedCatch: 0.65,
        slotRate: 0.1,
      },
      wr2: {
        alphaLevel: 0.5,
        size: 0.6,
        speed: 0.65,
        separation: 0.6,
        contestedCatch: 0.6,
        slotRate: 0.1,
      },
      slot: {
        alphaLevel: 0.4,
        size: 0.5,
        speed: 0.6,
        separation: 0.6,
        contestedCatch: 0.55,
        slotRate: 0.9,
      },
    },
    corners: {
      cb1: {
        coverageGrade: 0.55,
        size: 0.6,
        speed: 0.6,
        press: 0.55,
        zone: 0.55,
        ballSkills: 0.55,
        physicality: 0.55,
        slotRate: 0.0,
      },
      cb2: {
        coverageGrade: 0.5,
        size: 0.55,
        speed: 0.55,
        press: 0.5,
        zone: 0.5,
        ballSkills: 0.5,
        physicality: 0.5,
        slotRate: 0.0,
      },
      slot: {
        coverageGrade: 0.5,
        size: 0.5,
        speed: 0.55,
        press: 0.45,
        zone: 0.55,
        ballSkills: 0.5,
        physicality: 0.5,
        slotRate: 0.9,
      },
    },
    passRush: {
      edgeRushThreat: 0.6,
      interiorRushThreat: 0.55,
      blitzRate: 0.5,
      blitzEffectiveness: 0.5,
      stuntComplexity: 0.5,
      rushDiscipline: 0.6,
    },
    passProtection: {
      tacklePassBlock: 0.55,
      interiorPassBlock: 0.6,
      rbTePassPro: 0.55,
      quickGameUsage: 0.5,
      maxProtectUsage: 0.45,
      qbPressureHandling: 0.6,
    },
  },

  venue: {
    name: "Sky City Field",
    surface: "turf",
  },
  refs: {
    crew: {
      overallFlagRate: 0.65,
      dpiBias: 0.60,
      defHoldBias: 0.55,
      offHoldBias: 0.50,
      roughnessStrictness: 0.45,
      homeBias: 0.10,
    },
  },
  conditions: {
    temperature: 55,
    windSpeed: 8,
    precipitation: false,
  },
  context: {
    spread: -6.5,
    totalPoints: 47.5,
  },
  weather: {
    temperatureF: 38,
    windMph: 14,
    windGustMph: 22,
    precipitationType: 'rain',
    precipitationIntensity: 0.6, // steady, fairly wet
    fieldType: 'grass',
  },
};

function main() {
  console.log("runSample starting...");

  try {
    const favoriteTeamId = "SKY";
    const sheet = runMetricsForGame(sampleGame, favoriteTeamId);

    console.log("PythiaGameSheet:");
    console.log(JSON.stringify(sheet, null, 2));
  } catch (err) {
    console.error("Error in runSample:", err);
  }
}

main();
