import type { GameInput } from "../types/game";
import type { PythiaGameSheet, UpsetRiskFactors } from "../types/sheet";
import { computeWrCbMatchups } from "../metrics/wrCbMatchups";
import { computeTrenches } from "../metrics/trenchesAdvantage";
import { computeSchemeMatchups } from "../metrics/schemeMatchup";
import { computePaceEdge } from "../metrics/paceIndex";
import { computeUpsetRisk } from "../metrics/upsetRisk";
import { computeVolatilityMatchups, computeVolatilityEdgeForDog } from "../metrics/volatilityMatchups";
import { computeExplosiveMatchups, computeExplosiveEdgeForDog } from "../metrics/explosivesMatchups";
import { computeGameStateMatchups, computeGameStateEdgeForDog } from "../metrics/gameStateMatchups";
import { computeWeatherMatchups, computeWeatherEdgeForDog } from "../metrics/weatherMatchups";
import { computeTeMatchups } from "../metrics/teMatchup";
import { computeRbOutlooks } from "../metrics/rbOutlook";
import { computeRefMatchups } from "../metrics/refsMatchups";
import { computeMomentumMatchups, computeMomentumEdgeForDog } from "../metrics/momentumMatchups";
import { computePassRushMatchups } from "../metrics/passRushMatchups";
import { buildFactorCommentary } from "../metrics/factorCommentary";
import { computeWrCbArchetypeEdgeForSide } from "../metrics/wrCbArchetypeMatchups";
import { computePassRushDeceptionProtectionEdgeForSide } from "../metrics/passRushDeceptionProtectionMismatch";
import { computeSchemeStressorsEdgeForSide } from "../metrics/schemeStressors";
import { computeRedZoneFinishingEdgeForSide } from "../metrics/redZoneFinishing";
import { computeClockControlPaceEdgeForSide } from "../metrics/clockControlPaceDistortion";
import { computeWrCbArchetypeMismatch, type WrCbMismatchInput } from "../metrics/wrCbArchetypeMismatch";
import { computeRedZoneEdgeForGame } from "../metrics/redZoneEdge";
import { computeSpecialTeamsVolatility } from "../metrics/specialTeamsVolatility";
import { computeSpreadEdge, type SpreadEdgeFactors } from "../metrics/spreadEdge";
import type { WRArchetype, CBArchetype } from "../types/players";
import type {
  WrCbArchetypeInputForSide,
  PassRushDeceptionProtectionInputForSide,
  DefensivePassRushDeceptionProfile,
  OffensiveLineProtectionProfile,
  PassProContextForSide,
  SchemeStressorsInputForSide,
  OffensiveSchemeProfile,
  DefensiveSchemeStressorVulnerabilityProfile,
  RedZoneFinishingInputForSide,
  RedZoneOffenseProfile,
  RedZoneDefenseProfile,
  RedZoneContextForSide,
  ClockControlPaceInputForSide,
  OffensivePaceProfile,
  DefensivePaceProfile,
  ClockControlContextForSide,
  SpecialTeamsProfile,
} from "../types/game";

export function runMetricsForGame(game: GameInput, favoriteTeamId: string): PythiaGameSheet {
  const trenches = computeTrenches(game);
  const te = computeTeMatchups(game);
  const scheme = computeSchemeMatchups(game);
  const refs = computeRefMatchups(game);
  const paceEdge = computePaceEdge(game);

  // Compute volatility matchups
  const volatility = computeVolatilityMatchups(game);

  // Compute explosive matchups
  const explosives = computeExplosiveMatchups(game);

  // Compute RB outlooks
  const rb = computeRbOutlooks(game, trenches, favoriteTeamId);

  const weatherImpact = game.conditions.precipitation ? -0.2 : 0;
  const refImpact = game.refs.crew.homeBias;

  const schemeEdgeHome = scheme.home.advantage;

  const homeId = game.homeTeam.teamId;
  const awayId = game.awayTeam.teamId;

  const underdogTeamId = favoriteTeamId === homeId ? awayId : homeId;
  const favoriteIsHome = favoriteTeamId === homeId;

  const isDogHome = underdogTeamId === homeId;

  // Compute WR/CB matchups (needs favoriteIsHome)
  const wrCbMatchups = computeWrCbMatchups(
    game.homeTeam,
    game.awayTeam,
    favoriteIsHome
  );

  // ============================================================================
  // WR/CB Archetype Mismatch: Specific archetype-based matchup analysis
  // ============================================================================
  // TODO: Replace with real scouting data when available

  // Stub WR/CB rooms with neutral mix of archetypes
  const neutralWrRoom: WRArchetype[] = ["speedster", "technician", "bully"];
  const neutralCbRoom: CBArchetype[] = ["press-man", "off-man", "match-zone"];

  const favoriteWrRoom = favoriteIsHome ? neutralWrRoom : neutralWrRoom; // TODO: real data
  const favoriteCbRoom = favoriteIsHome ? neutralCbRoom : neutralCbRoom; // TODO
  const dogWrRoom = favoriteIsHome ? neutralWrRoom : neutralWrRoom; // TODO
  const dogCbRoom = favoriteIsHome ? neutralCbRoom : neutralCbRoom; // TODO

  const wrCbArchetypeMismatch = computeWrCbArchetypeMismatch({
    favoriteWrRoom,
    favoriteCbRoom,
    dogWrRoom,
    dogCbRoom,
  });

  // ============================================================================
  // Red Zone Edge: Simplified RZ Finishing vs RZ Resistance
  // ============================================================================
  // TODO: Replace with real scouting data when available

  // Stub red zone profiles with neutral values
  const neutralRzOffense: RedZoneOffenseProfile = {
    runPush: 0.5,
    condensedWrValue: 0.5,
    teUtility: 0.5,
    discipline: 0.75,
  };

  const neutralRzDefense: RedZoneDefenseProfile = {
    gapIntegrity: 0.5,
    rzPassContest: 0.5,
    compressionSkill: 0.5,
    stopRate: 0.5,
  };

  const favoriteRzOffense = favoriteIsHome ? neutralRzOffense : neutralRzOffense; // TODO: real data
  const favoriteRzDefense = favoriteIsHome ? neutralRzDefense : neutralRzDefense; // TODO
  const dogRzOffense = favoriteIsHome ? neutralRzOffense : neutralRzOffense; // TODO
  const dogRzDefense = favoriteIsHome ? neutralRzDefense : neutralRzDefense; // TODO

  const redZoneEdge = computeRedZoneEdgeForGame({
    favoriteOffense: favoriteRzOffense,
    favoriteDefense: favoriteRzDefense,
    dogOffense: dogRzOffense,
    dogDefense: dogRzDefense,
  });

  // ============================================================================
  // Special Teams Volatility: Chaos potential that widens outcome distribution
  // ============================================================================
  // TODO: Replace with real scouting data when available

  // Stub special teams profiles with neutral values
  const neutralSpecialTeams: SpecialTeamsProfile = {
    returnThreat: 0.5,
    returnLiability: 0.5,
    kickerStability: 0.75,
    punterStability: 0.75,
    blockAndMuffRisk: 0.25,
    coverageDiscipline: 0.6,
  };

  const favoriteSpecialTeams = favoriteIsHome ? neutralSpecialTeams : neutralSpecialTeams; // TODO: real data
  const dogSpecialTeams = favoriteIsHome ? neutralSpecialTeams : neutralSpecialTeams; // TODO

  const specialTeamsVolatility = computeSpecialTeamsVolatility({
    favorite: favoriteSpecialTeams,
    dog: dogSpecialTeams,
  });

  // Compute game state matchups (needs favoriteIsHome)
  const trenchScores = {
    homeTrenchScore: (trenches.home.olRun.advantage + trenches.home.olPass.advantage) / 2,
    awayTrenchScore: (trenches.away.olRun.advantage + trenches.away.olPass.advantage) / 2,
  };
  const gameState = computeGameStateMatchups(game, trenchScores, explosives, volatility, favoriteIsHome);

  // Compute weather matchups (needs trench scores)
  const weatherMatchups = computeWeatherMatchups(game, trenchScores);

  // Compute momentum matchups (needs context and favoriteIsHome)
  const homeScript = game.homeTeam.offense.script;
  const awayScript = game.awayTeam.offense.script;
  const momentumMatchups = computeMomentumMatchups(
    game.homeTeam,
    game.awayTeam,
    homeScript,
    awayScript,
    game.context,
    favoriteIsHome
  );

  const trenchesEdgeForDog = isDogHome
    ? trenches.home.olRun.advantage + trenches.home.olPass.advantage
      - (trenches.away.olRun.advantage + trenches.away.olPass.advantage)
    : trenches.away.olRun.advantage + trenches.away.olPass.advantage
      - (trenches.home.olRun.advantage + trenches.home.olPass.advantage);

  // Explosive edge for dog: positive = dog has more explosive upside
  // (includes WR mismatch contribution)
  const explosiveEdgeForDog = computeExplosiveEdgeForDog(
    explosives,
    isDogHome,
    wrCbMatchups.wrMismatchEdgeForDog
  );

  // Scheme edge for dog: positive = dog has scheme advantage
  const dogSchemeAdvantage = isDogHome ? scheme.home.advantage : scheme.away.advantage;
  const favoriteSchemeAdvantage = isDogHome ? scheme.away.advantage : scheme.home.advantage;
  const schemeEdgeForDog = dogSchemeAdvantage - favoriteSchemeAdvantage;

  // Volatility edge for dog: positive = dog has more chaos/variance
  const volatilityEdgeForDog = computeVolatilityEdgeForDog(volatility, isDogHome);

  // Compute RB edge for dog
  const favoriteRb = favoriteIsHome ? rb.home : rb.away;
  const dogRb = favoriteIsHome ? rb.away : rb.home;

  // RB path score: high environment, low suppression = strong path
  const favoriteRbPathScore = favoriteRb.environmentScore - favoriteRb.suppressionRisk;
  const dogRbPathScore = dogRb.environmentScore - dogRb.suppressionRisk;

  // Edge for dog: positive = dog has better RB path
  let rbEdgeForDog = dogRbPathScore - favoriteRbPathScore;
  rbEdgeForDog = Math.max(-1, Math.min(1, rbEdgeForDog)); // clamp to [-1, 1]

  // WR/CB edge for dog is computed in wrCbMatchups.wrMismatchEdgeForDog

  // Ref edge for dog: positive = refs favor dog
  const dogRefsScore = isDogHome ? refs.homeRefsScore : refs.awayRefsScore;
  const favoriteRefsScore = isDogHome ? refs.awayRefsScore : refs.homeRefsScore;
  const refEdgeForDog = dogRefsScore - favoriteRefsScore;

  // Game state edge for dog: positive = script favors dog
  const gameStateEdgeForDog = computeGameStateEdgeForDog(gameState, isDogHome);

  // Weather edge for dog: positive = weather helps dog
  const weatherEdgeForDog = computeWeatherEdgeForDog(weatherMatchups, isDogHome);

  // Momentum edge for dog: positive = dog has momentum/pressure advantage
  const momentumEdgeForDog = computeMomentumEdgeForDog(momentumMatchups, favoriteIsHome);

  // Compute pass rush matchups (needs favoriteIsHome)
  const passRushMatchups = computePassRushMatchups(
    game.homeTeam,
    game.awayTeam,
    favoriteIsHome
  );

  // Compute WR/CB archetype matchups
  // TODO: Replace stub data with actual scouting layer when available
  const homeWrCbArchetypeInput: WrCbArchetypeInputForSide = {
    receivers: [], // Stub: populate from scouting data
    corners: [],   // Stub: populate from scouting data
    coverage: {
      manRate: 0.5,
      zoneRate: 0.5,
      pressRate: 0.3,
    },
    passProtectionReliability: (game.homeTeam.passProtection.tacklePassBlock + game.homeTeam.passProtection.interiorPassBlock) / 2,
  };

  const awayWrCbArchetypeInput: WrCbArchetypeInputForSide = {
    receivers: [], // Stub: populate from scouting data
    corners: [],   // Stub: populate from scouting data
    coverage: {
      manRate: 0.5,
      zoneRate: 0.5,
      pressRate: 0.3,
    },
    passProtectionReliability: (game.awayTeam.passProtection.tacklePassBlock + game.awayTeam.passProtection.interiorPassBlock) / 2,
  };

  const wrCbArchetypeMatchups = {
    home: computeWrCbArchetypeEdgeForSide(homeWrCbArchetypeInput),
    away: computeWrCbArchetypeEdgeForSide(awayWrCbArchetypeInput),
  };

  // Compute pass rush deception vs protection mismatch
  // TODO: Replace stub data with actual scouting layer when available
  const homeDefenseDeception: DefensivePassRushDeceptionProfile = {
    deceptionComplexity: 0.5,
    stuntTwistRate: 0.5,
    simulatedPressureRate: 0.5,
    mugLookRate: 0.5,
    disguiseFrequency: 0.5,
    frontMultiplicity: 0.5,
    blitzRate: 0.5,
    deceptionExecutionQuality: 0.5,
  };

  const awayDefenseDeception: DefensivePassRushDeceptionProfile = {
    deceptionComplexity: 0.5,
    stuntTwistRate: 0.5,
    simulatedPressureRate: 0.5,
    mugLookRate: 0.5,
    disguiseFrequency: 0.5,
    frontMultiplicity: 0.5,
    blitzRate: 0.5,
    deceptionExecutionQuality: 0.5,
  };

  const homeOffenseProtection: OffensiveLineProtectionProfile = {
    basePassProtectionGrade: (game.homeTeam.passProtection.tacklePassBlock + game.homeTeam.passProtection.interiorPassBlock) / 2,
    stuntPickupGrade: 0.5,
    simulatedPressureHandling: 0.5,
    blitzPickupGrade: 0.5,
    mugLookHandling: 0.5,
    frontMultiplicityComfort: 0.5,
    communicationGrade: 0.5,
    protectionRuleFlexibility: 0.5,
  };

  const awayOffenseProtection: OffensiveLineProtectionProfile = {
    basePassProtectionGrade: (game.awayTeam.passProtection.tacklePassBlock + game.awayTeam.passProtection.interiorPassBlock) / 2,
    stuntPickupGrade: 0.5,
    simulatedPressureHandling: 0.5,
    blitzPickupGrade: 0.5,
    mugLookHandling: 0.5,
    frontMultiplicityComfort: 0.5,
    communicationGrade: 0.5,
    protectionRuleFlexibility: 0.5,
  };

  const homeContext: PassProContextForSide = {
    qbVsPressureExperience: 0.5,
    qbHotRouteMastery: 0.5,
    ocPressurePlanQuality: 0.5,
    tempoOffense: 0.5,
    crowdNoiseAgainstOffense: 0.3, // Home offense, lower noise
  };

  const awayContext: PassProContextForSide = {
    qbVsPressureExperience: 0.5,
    qbHotRouteMastery: 0.5,
    ocPressurePlanQuality: 0.5,
    tempoOffense: 0.5,
    crowdNoiseAgainstOffense: 0.7, // Away offense, higher noise
  };

  const passRushDeceptionProtectionMismatch = {
    home: computePassRushDeceptionProtectionEdgeForSide({
      defenseDeception: awayDefenseDeception,      // away defense vs home offense
      offenseProtection: homeOffenseProtection,
      context: homeContext,
    }),
    away: computePassRushDeceptionProtectionEdgeForSide({
      defenseDeception: homeDefenseDeception,      // home defense vs away offense
      offenseProtection: awayOffenseProtection,
      context: awayContext,
    }),
  };

  // ============================================================================
  // Scheme Stressors: Offensive Scheme vs Defensive Vulnerability
  // ============================================================================
  // TODO: Replace with real scouting data when available

  const homeOffensiveScheme: OffensiveSchemeProfile = {
    baseRunConcept: "zone",
    basePassConcept: "spreadQuick",
    tempoFrequency: 0.5,
    huddleVsNoHuddleRatio: 0.5,
    rpoUsage: 0.5,
    playActionRate: 0.5,
    motionUsage: 0.5,
    formationVariety: 0.5,
    formationWidth: 0.5,
    schemeCreativity: 0.5,
    executionDiscipline: 0.5,
    heavyPersonnelRate: 0.5,
    lightPersonnelRate: 0.5,
  };

  const awayOffensiveScheme: OffensiveSchemeProfile = {
    baseRunConcept: "zone",
    basePassConcept: "spreadQuick",
    tempoFrequency: 0.5,
    huddleVsNoHuddleRatio: 0.5,
    rpoUsage: 0.5,
    playActionRate: 0.5,
    motionUsage: 0.5,
    formationVariety: 0.5,
    formationWidth: 0.5,
    schemeCreativity: 0.5,
    executionDiscipline: 0.5,
    heavyPersonnelRate: 0.5,
    lightPersonnelRate: 0.5,
  };

  const homeDefensiveVulnerability: DefensiveSchemeStressorVulnerabilityProfile = {
    vsTempoVulnerability: 0.5,
    vsRpoVulnerability: 0.5,
    vsPlayActionVulnerability: 0.5,
    vsMotionVulnerability: 0.5,
    vsFormationVarietyVulnerability: 0.5,
    vsWideFormationsVulnerability: 0.5,
    vsHeavyPersonnelVulnerability: 0.5,
    vsLightPersonnelVulnerability: 0.5,
    vsCreativeSchemeVulnerability: 0.5,
    structuralAdaptability: 0.5,
    gameplanQuality: 0.5,
    communicationGrade: 0.5,
    disciplineGrade: 0.5,
  };

  const awayDefensiveVulnerability: DefensiveSchemeStressorVulnerabilityProfile = {
    vsTempoVulnerability: 0.5,
    vsRpoVulnerability: 0.5,
    vsPlayActionVulnerability: 0.5,
    vsMotionVulnerability: 0.5,
    vsFormationVarietyVulnerability: 0.5,
    vsWideFormationsVulnerability: 0.5,
    vsHeavyPersonnelVulnerability: 0.5,
    vsLightPersonnelVulnerability: 0.5,
    vsCreativeSchemeVulnerability: 0.5,
    structuralAdaptability: 0.5,
    gameplanQuality: 0.5,
    communicationGrade: 0.5,
    disciplineGrade: 0.5,
  };

  const schemeStressors = {
    home: computeSchemeStressorsEdgeForSide({
      offensiveScheme: homeOffensiveScheme,       // home offense
      defensiveVulnerability: awayDefensiveVulnerability, // vs away defense
    }),
    away: computeSchemeStressorsEdgeForSide({
      offensiveScheme: awayOffensiveScheme,       // away offense
      defensiveVulnerability: homeDefensiveVulnerability, // vs home defense
    }),
  };

  // ============================================================================
  // Red Zone Finishing: Offensive RZ Ability vs Defensive RZ Resistance
  // ============================================================================
  // TODO: Replace with real scouting data when available

  const neutralOffenseRz: RedZoneOffenseProfile = {
    redZoneTripsPerGame: 0.5,
    redZoneTdRate: 0.5,
    redZoneScoringRate: 0.8,

    powerRunSuccessRate: 0.5,
    redZoneRunRate: 0.5,
    qbDesignedRunThreatRz: 0.5,
    qbScrambleThreatRz: 0.5,

    redZonePassRate: 0.5,
    playActionRzRate: 0.5,
    contestedCatchThreatRz: 0.5,
    tightWindowAccuracyRz: 0.5,

    redZoneTurnoverRate: 0.15,
    redZonePenaltyRate: 0.15,
    redZonePlayCallingAggressiveness: 0.5,
  };

  const neutralDefenseRz: RedZoneDefenseProfile = {
    redZoneTdRateAllowed: 0.5,
    redZoneScoringRateAllowed: 0.8,

    redZoneRunStuffRate: 0.5,
    shortYardageSuccessAllowed: 0.5,

    coverageTightnessRz: 0.5,
    redZonePressureRate: 0.5,
    redZoneBlitzRate: 0.5,

    disruptivePlayRateRz: 0.5,
    redZoneExplosivesAllowedRate: 0.1,
    redZonePenaltyRateDefense: 0.15,
    assignmentBustRateRz: 0.15,
    goalLineFrontQuality: 0.5,
  };

  const homeOffenseRz: RedZoneOffenseProfile = neutralOffenseRz; // TODO: real data
  const awayOffenseRz: RedZoneOffenseProfile = neutralOffenseRz; // TODO

  const homeDefenseRz: RedZoneDefenseProfile = neutralDefenseRz; // TODO
  const awayDefenseRz: RedZoneDefenseProfile = neutralDefenseRz; // TODO

  const homeRzContext: RedZoneContextForSide = {
    kickerReliability: 0.6,        // TODO
    fourthDownAggressiveness: 0.5, // TODO
    crowdNoiseAgainstOffense: 0.3, // home offense, less noise
    weatherKickingImpact: 0.2,     // TODO
  };

  const awayRzContext: RedZoneContextForSide = {
    kickerReliability: 0.6,
    fourthDownAggressiveness: 0.5,
    crowdNoiseAgainstOffense: 0.7, // away offense, more noise
    weatherKickingImpact: 0.2,
  };

  const redZoneFinishing = {
    home: computeRedZoneFinishingEdgeForSide({
      offenseRz: homeOffenseRz,
      defenseRz: awayDefenseRz,
      context: homeRzContext,
    }),
    away: computeRedZoneFinishingEdgeForSide({
      offenseRz: awayOffenseRz,
      defenseRz: homeDefenseRz,
      context: awayRzContext,
    }),
  };

  // ============================================================================
  // Clock Control & Pace Distortion: Tempo Control and Game Flow
  // ============================================================================
  // TODO: Replace with real scouting data when available

  const neutralOffensivePace: OffensivePaceProfile = {
    baselineTempo: 0.5,
    tempoFlexibility: 0.5,
    runRateNeutral: 0.5,
    earlyDownSuccessRate: 0.5,

    runRateWhenLeading: 0.5,
    fourMinuteOffenseEffectiveness: 0.5,
    explosiveRateWhenLeading: 0.5,

    passRateWhenTrailing: 0.5,
    twoMinuteOffenseEffectiveness: 0.5,
    comebackExplosivePassRate: 0.5,

    thirdDownConversionRate: 0.5,
    averageDriveLengthPlays: 0.5,

    penaltyRatePaceSituations: 0.15,
  };

  const neutralDefensivePace: DefensivePaceProfile = {
    conditioningIndex: 0.5,
    depthQualityFrontSeven: 0.5,
    depthQualitySecondary: 0.5,
    substitutionReliability: 0.5,

    longDriveSuccessRateAllowed: 0.5,
    fourMinuteDefenseQuality: 0.5,

    vsTempoVulnerability: 0.5,
    bustRateVsTempo: 0.5,
    explosiveAllowedVsTempo: 0.5,

    preventDefenseQuality: 0.5,
    twoMinuteDefenseQuality: 0.5,
  };

  const homeOffensivePace: OffensivePaceProfile = neutralOffensivePace; // TODO: real data
  const awayOffensivePace: OffensivePaceProfile = neutralOffensivePace; // TODO

  const homeDefensivePace: DefensivePaceProfile = neutralDefensivePace; // TODO
  const awayDefensivePace: DefensivePaceProfile = neutralDefensivePace; // TODO

  // Determine spread magnitude (normalized 0-1)
  const spreadMagnitude = Math.min(Math.abs(game.context.spread) / 14, 1); // 14 pt spread = 1.0

  // Determine total points expectation (normalized 0-1)
  const totalPointsExpectation = Math.min(game.context.totalPoints / 60, 1); // 60 pts = 1.0

  const homePaceContext: ClockControlContextForSide = {
    spreadFavorite: favoriteTeamId === homeId,
    spreadMagnitude,
    totalPointsExpectation,
    homeOffense: true,
    crowdNoiseAgainstOffense: 0.3, // home offense, less noise
  };

  const awayPaceContext: ClockControlContextForSide = {
    spreadFavorite: favoriteTeamId === awayId,
    spreadMagnitude,
    totalPointsExpectation,
    homeOffense: false,
    crowdNoiseAgainstOffense: 0.7, // away offense, more noise
  };

  const clockControlPace = {
    home: computeClockControlPaceEdgeForSide({
      offensePace: homeOffensivePace,
      defensePace: awayDefensivePace,
      context: homePaceContext,
    }),
    away: computeClockControlPaceEdgeForSide({
      offensePace: awayOffensivePace,
      defensePace: homeDefensivePace,
      context: awayPaceContext,
    }),
  };

  const upsetFactors: UpsetRiskFactors = {
    trenchesEdgeForDog,
    explosiveEdgeForDog,
    schemeEdgeForDog,
    volatilityEdgeForDog,
    refTiltForDog: refEdgeForDog,
    weatherEdgeForDog,
    rbEdgeForDog,
    wrCbEdgeForDog: wrCbMatchups.wrMismatchEdgeForDog,
    wrCbArchetypeEdgeForDog: wrCbArchetypeMismatch.advantageForDog,
    redZoneEdgeForDog: redZoneEdge.advantageForDog,
    specialTeamsVolatilityForDog: specialTeamsVolatility.volatilityForDog,
    gameStateEdgeForDog,
    momentumEdgeForDog,
    passRushEdgeForDog: passRushMatchups.passRushEdgeForDog,
  };

  const upset = computeUpsetRisk(favoriteTeamId, underdogTeamId, upsetFactors);

  // Compute spread edge (favorite-oriented, stability-focused)
  // Transform dog-relative factors to favorite-relative
  const spreadEdgeFactors: SpreadEdgeFactors = {
    // Macro Stability
    trenchesEdgeForFavorite: -trenchesEdgeForDog,
    passProtectionEdgeForFavorite: -passRushMatchups.passRushEdgeForDog,
    schemeStabilityForFavorite: -schemeEdgeForDog,
    disciplineForFavorite: -refEdgeForDog, // Inverted: positive refTiltForDog means refs favor dog

    // Drive Reliability
    redZoneEdgeForFavorite: -redZoneEdge.advantageForDog,
    rbConsistencyForFavorite: -rbEdgeForDog,
    wrCbMismatchForFavorite: -wrCbArchetypeMismatch.advantageForDog,
    gameStateFitForFavorite: -gameStateEdgeForDog,

    // Game Control
    clockControlAdvantageForFavorite: favoriteIsHome
      ? clockControlPace.home.edgeScore - clockControlPace.away.edgeScore
      : clockControlPace.away.edgeScore - clockControlPace.home.edgeScore,
    weatherStabilityForFavorite: -weatherEdgeForDog,
  };

  const spreadEdge = computeSpreadEdge(spreadEdgeFactors);

  const commentary = {
    factors: buildFactorCommentary(upsetFactors),
  };

  return {
    gameId: game.gameId,
    wrCbMatchups,
    wrCbArchetypeMismatch,
    redZoneEdge,
    specialTeamsVolatility,
    wrCbArchetypeMatchups,
    passRushDeceptionProtectionMismatch,
    schemeStressors,
    redZoneFinishing,
    clockControlPace,
    trenches,
    te,
    rb,
    scheme,
    refs,
    explosives,
    volatility,
    gameState,
    weatherMatchups,
    momentumMatchups,
    passRushMatchups,
    macro: {
      paceEdge,
      weatherImpact,
      refImpact,
      schemeEdgeHome,
    },
    upset,
    spreadEdge,
    commentary,
  };
}
