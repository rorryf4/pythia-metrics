/**
 * Team Profile Builder
 * Maps raw team statistics to PythiaTeamProfile format required by the engine
 */

import type { TeamStats } from "./statsProvider";
import type {
  TeamInput,
  OffenseInput,
  DefenseInput,
  TeamPenaltyProfile,
  MomentumInput,
  ReceiverRoom,
  CornerRoom,
  PassRushUnit,
  PassProtectionUnit,
  OffenseExplosivesProfile,
  DefenseExplosivesProfile,
  OffenseVolatilityProfile,
  DefenseVolatilityProfile,
  TeamScriptProfile,
  PaceStats,
  ReceiverProfile,
  CornerProfile,
  WRArchetype,
  CBArchetype,
} from "@aetherlabs/pythia-engine/src/types/game";
import type { OffenseScheme, CoverageScheme, FrontStyle } from "@aetherlabs/pythia-engine/src/types/schemes";
import type {
  QuarterbackInput,
  ReceiverInput,
  RunnerInput,
  OffensiveLineInput,
  CornerInput,
  FrontSevenInput,
  ReceiverArchetype,
  CornerArchetype,
} from "@aetherlabs/pythia-engine/src/types/players";

/**
 * Normalize a value to 0-1 range
 */
function normalize(value: number, min: number, max: number): number {
  if (max === min) return 0.5;
  const normalized = (value - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}

/**
 * Infer offensive scheme archetype from stats
 */
function inferOffenseScheme(stats: TeamStats): OffenseScheme {
  const rushYPC = stats.rushingYardsPerCarry || 4.0;
  const passYPA = stats.passingYardsPerAttempt || 6.5;

  if (passYPA > 7.5) return "spread-air";
  if (rushYPC > 5.0) return "power-run";
  if (passYPA > 6.8 && rushYPC > 4.2) return "spread-rpo";
  return "spread-air";
}

/**
 * Infer defensive scheme archetype from stats
 */
function inferCoverageScheme(stats: TeamStats): CoverageScheme {
  const passYPA = stats.passingYardsAllowedPerAttempt || 6.5;

  if (passYPA < 5.5) return "man-heavy";
  if (passYPA < 6.5) return "zone-heavy";
  return "zone-heavy";
}

/**
 * Infer defensive front style from stats
 */
function inferFrontStyle(stats: TeamStats): FrontStyle {
  const sackRate = stats.sackRate || 0.05;

  if (sackRate > 0.08) return "blitz-heavy";
  if (sackRate > 0.06) return "stunt-heavy";
  return "four-man-rush";
}

/**
 * Build quarterback input from team stats
 */
function buildQuarterbackInput(stats: TeamStats): QuarterbackInput {
  return {
    name: "QB1",
    archetype: "field-general",
    aggression: normalize(stats.passingYardsPerAttempt || 6.5, 5.5, 8.5),
    scrambleAbility: 0.5,
    turnoverRisk: normalize((stats.turnoversLost || 12) / 17, 0.4, 1.0),
    sackAvoidance: normalize(1 - (stats.sacksAllowed || 30) / 100, 0.6, 0.9),
    deepAccuracy: normalize(stats.passingYardsPerAttempt || 6.5, 5.5, 8.5),
  };
}

/**
 * Build receiver input with default values
 */
function buildReceiverInput(name: string, grade: number, archetype: ReceiverArchetype): ReceiverInput {
  return {
    name,
    archetype,
    winRate: grade,
    separation: grade,
    explosive: grade,
  };
}

/**
 * Build running back input
 */
function buildRunnerInput(stats: TeamStats): RunnerInput {
  return {
    name: "RB1",
    visionGrade: normalize(stats.rushingYardsPerCarry || 4.0, 3.5, 5.5),
    powerGrade: normalize(stats.rushingYardsPerCarry || 4.0, 3.5, 5.5),
    explosiveness: normalize(stats.explosivePlayRate || 0.10, 0.08, 0.15),
  };
}

/**
 * Build offensive line input
 */
function buildOffensiveLineInput(stats: TeamStats): OffensiveLineInput {
  const rushingYPC = stats.rushingYardsPerCarry || 4.0;
  const sacksAllowed = stats.sacksAllowed || 30;

  return {
    passBlockGrade: normalize(50 - sacksAllowed, 20, 50),
    runBlockGrade: normalize(rushingYPC, 3.5, 5.5),
  };
}

/**
 * Build corner input
 */
function buildCornerInput(name: string, grade: number, archetype: CornerArchetype): CornerInput {
  return {
    name,
    archetype,
    manCoverageGrade: grade,
    zoneCoverageGrade: grade * 0.9,
    penaltyRate: 0.05,
  };
}

/**
 * Build front seven input
 */
function buildFrontSevenInput(stats: TeamStats): FrontSevenInput {
  const rushYPCAllowed = stats.rushingYardsAllowedPerCarry || 4.2;
  const sackRate = stats.sackRate || 0.05;

  return {
    passRushGrade: normalize(sackRate, 0.04, 0.10),
    runDefenseGrade: normalize(4.5 - rushYPCAllowed, 0.3, 1.2),
    runFitDiscipline: 0.65,
  };
}

/**
 * Build receiver room from team stats
 */
function buildReceiverRoom(stats: TeamStats): ReceiverRoom {
  const wrGrade = normalize(stats.passingYardsPerAttempt || 6.5, 5.5, 8.5);

  const wr1: ReceiverProfile = {
    alphaLevel: 0.85,
    size: 0.65,
    speed: wrGrade,
    separation: wrGrade,
    contestedCatch: 0.70,
    slotRate: 0.20,
  };

  const wr2: ReceiverProfile = {
    alphaLevel: 0.60,
    size: 0.60,
    speed: wrGrade * 0.85,
    separation: wrGrade * 0.80,
    contestedCatch: 0.60,
    slotRate: 0.15,
  };

  const slot: ReceiverProfile = {
    alphaLevel: 0.50,
    size: 0.45,
    speed: wrGrade * 0.75,
    separation: wrGrade * 0.85,
    contestedCatch: 0.50,
    slotRate: 0.95,
  };

  return { wr1, wr2, slot };
}

/**
 * Build corner room from team stats
 */
function buildCornerRoom(stats: TeamStats): CornerRoom {
  const cbGrade = normalize(7.0 - (stats.passingYardsAllowedPerAttempt || 6.5), 0, 2);

  const cb1: CornerProfile = {
    coverageGrade: cbGrade,
    size: 0.65,
    speed: cbGrade,
    press: cbGrade * 0.85,
    zone: cbGrade * 0.80,
    ballSkills: cbGrade * 0.75,
    physicality: 0.70,
    slotRate: 0.10,
  };

  const cb2: CornerProfile = {
    coverageGrade: cbGrade * 0.80,
    size: 0.60,
    speed: cbGrade * 0.85,
    press: cbGrade * 0.75,
    zone: cbGrade * 0.85,
    ballSkills: cbGrade * 0.70,
    physicality: 0.65,
    slotRate: 0.15,
  };

  const slot: CornerProfile = {
    coverageGrade: cbGrade * 0.75,
    size: 0.50,
    speed: cbGrade * 0.80,
    press: cbGrade * 0.60,
    zone: cbGrade * 0.90,
    ballSkills: cbGrade * 0.65,
    physicality: 0.60,
    slotRate: 0.90,
  };

  return { cb1, cb2, slot };
}

/**
 * Build pass rush unit from stats
 */
function buildPassRushUnit(stats: TeamStats): PassRushUnit {
  const sackRate = stats.sackRate || 0.05;

  return {
    edgeRushThreat: normalize(sackRate, 0.04, 0.10),
    interiorRushThreat: normalize(sackRate * 0.7, 0.03, 0.08),
    blitzRate: 0.25,
    blitzEffectiveness: normalize(sackRate, 0.04, 0.10),
    stuntComplexity: 0.50,
    rushDiscipline: 0.65,
  };
}

/**
 * Build pass protection unit from stats
 */
function buildPassProtectionUnit(stats: TeamStats): PassProtectionUnit {
  const sacksAllowed = stats.sacksAllowed || 30;

  return {
    tacklePassBlock: normalize(50 - sacksAllowed, 20, 50),
    interiorPassBlock: normalize(50 - sacksAllowed, 20, 50),
    rbTePassPro: 0.60,
    quickGameUsage: 0.50,
    maxProtectUsage: 0.30,
    qbPressureHandling: normalize(50 - sacksAllowed, 20, 50),
  };
}

/**
 * Build offense explosives profile
 */
function buildOffenseExplosivesProfile(stats: TeamStats): OffenseExplosivesProfile {
  return {
    wrExplosiveness: normalize(stats.explosivePlayRate || 0.10, 0.08, 0.15),
    rbExplosiveness: normalize(stats.rushingYardsPerCarry || 4.0, 3.5, 5.5) * 0.8,
    qbAggressiveness: normalize(stats.passingYardsPerAttempt || 6.5, 5.5, 8.5),
    schemeVerticality: normalize(stats.passingYardsPerAttempt || 6.5, 5.5, 8.5) * 0.9,
  };
}

/**
 * Build defense explosives profile
 */
function buildDefenseExplosivesProfile(stats: TeamStats): DefenseExplosivesProfile {
  return {
    explosivePassAllowed: normalize(stats.explosivePlaysAllowed || 0.12, 0.08, 0.18),
    explosiveRunAllowed: normalize(stats.rushingYardsAllowedPerCarry || 4.2, 3.5, 5.0),
    bustRate: 0.10,
    tackleReliability: 0.75,
  };
}

/**
 * Build offense volatility profile
 */
function buildOffenseVolatilityProfile(stats: TeamStats): OffenseVolatilityProfile {
  return {
    aggression: normalize(stats.passingYardsPerAttempt || 6.5, 5.5, 8.5),
    mistakeProneness: normalize((stats.turnoversLost || 12) / 17, 0.4, 1.0),
    sackSensitivity: normalize((stats.sacksAllowed || 30) / 60, 0.3, 0.8),
    ballSecurity: normalize(1 - (stats.turnoversLost || 12) / 25, 0.5, 0.9),
  };
}

/**
 * Build defense volatility profile
 */
function buildDefenseVolatilityProfile(stats: TeamStats): DefenseVolatilityProfile {
  return {
    pressureRate: normalize(stats.sackRate || 0.05, 0.04, 0.10),
    havocRate: normalize((stats.turnoversForced || 12) / 20, 0.4, 1.0),
    ballHawkRate: normalize((stats.turnoversForced || 12) / 20, 0.4, 1.0),
    tacklingVariance: 0.25,
  };
}

/**
 * Build team script profile
 */
function buildTeamScriptProfile(stats: TeamStats): TeamScriptProfile {
  const rushYPC = stats.rushingYardsPerCarry || 4.0;
  const passYPA = stats.passingYardsPerAttempt || 6.5;

  return {
    runLean: normalize(rushYPC / (rushYPC + passYPA), 0.35, 0.55),
    pace: 0.50,
    protectLeadTendency: 0.65,
    comebackTendency: 0.55,
  };
}

/**
 * Build pace stats
 */
function buildPaceStats(): PaceStats {
  return {
    playsPerGame: 65,
    secondsPerSnap: 28,
  };
}

/**
 * Build team penalty profile
 */
function buildTeamPenaltyProfile(): TeamPenaltyProfile {
  return {
    discipline: 0.65,
    dbPhysicality: 0.60,
    olHoldingTendency: 0.50,
    passRushViolence: 0.55,
  };
}

/**
 * Build momentum input
 */
function buildMomentumInput(wins: number = 8, losses: number = 8): MomentumInput {
  const winPct = wins / (wins + losses);

  return {
    momentumForm: normalize(winPct - 0.5, -0.3, 0.3),
    pressureHandling: 0.60,
    collapseRisk: 0.30,
    slowStartRisk: 0.25,
  };
}

/**
 * Build complete offense input from team stats
 */
export function buildOffenseInput(stats: TeamStats): OffenseInput {
  const wrGrade = normalize(stats.passingYardsPerAttempt || 6.5, 5.5, 8.5);

  return {
    qb: buildQuarterbackInput(stats),
    wr1: buildReceiverInput("WR1", wrGrade, "burner"),
    wr2: buildReceiverInput("WR2", wrGrade * 0.85, "possession"),
    slot: buildReceiverInput("Slot", wrGrade * 0.75, "slot-specialist"),
    te1: buildReceiverInput("TE1", wrGrade * 0.70, "possession"),
    rb1: buildRunnerInput(stats),
    ol: buildOffensiveLineInput(stats),
    wrRoomGrade: wrGrade,
    wrArchetypes: ["speedster", "big-body"] as WRArchetype[],
    scheme: inferOffenseScheme(stats),
    pace: buildPaceStats(),
    explosives: buildOffenseExplosivesProfile(stats),
    volatility: buildOffenseVolatilityProfile(stats),
    script: buildTeamScriptProfile(stats),
  };
}

/**
 * Build complete defense input from team stats
 */
export function buildDefenseInput(stats: TeamStats): DefenseInput {
  const cbGrade = normalize(7.0 - (stats.passingYardsAllowedPerAttempt || 6.5), 0, 2);

  return {
    cb1: buildCornerInput("CB1", cbGrade, "press-physical"),
    cb2: buildCornerInput("CB2", cbGrade * 0.80, "off-zone"),
    slotCb: buildCornerInput("Slot CB", cbGrade * 0.75, "slot"),
    front: buildFrontSevenInput(stats),
    teCoverageGrade: cbGrade * 0.70,
    cbRoomGrade: cbGrade,
    cbArchetypes: ["press-man", "off-zone"] as CBArchetype[],
    coverageScheme: inferCoverageScheme(stats),
    frontStyle: inferFrontStyle(stats),
    explosives: buildDefenseExplosivesProfile(stats),
    volatility: buildDefenseVolatilityProfile(stats),
  };
}

/**
 * Build complete team input from raw stats
 */
export function buildTeamInput(
  teamId: string,
  teamName: string,
  stats: TeamStats
): TeamInput {
  return {
    teamId,
    name: teamName,
    offense: buildOffenseInput(stats),
    defense: buildDefenseInput(stats),
    penalties: buildTeamPenaltyProfile(),
    momentum: buildMomentumInput(stats.wins, stats.losses),
    receivers: buildReceiverRoom(stats),
    corners: buildCornerRoom(stats),
    passRush: buildPassRushUnit(stats),
    passProtection: buildPassProtectionUnit(stats),
  };
}
